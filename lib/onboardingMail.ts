import { prisma } from "@/lib/prisma";
import { sendEmailWithResult } from "@/lib/email";
import {
  onboardingWelcomeTemplate,
  onboardingCompleteDetailsTemplate,
  onboardingPostProjectTemplate,
  onboardingCompleteProfileTemplate,
} from "@/lib/templates";


type MailType = "WELCOME" | "COMPLETE_DETAILS" | "POST_PROJECT" | "COMPLETE_PROFILE";

const MIN = 60 * 1000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

const TICK_MS = 60 * 1000;
const COMPLETE_DETAILS_DELAY_MS = 2 * MIN; // "right after welcome"
const POST_PROJECT_DELAY_MS = 1 * DAY;     // client "second mail" (assumption, tune here)
const COMPLETE_PROFILE_FIRST_DELAY_MS = 1 * DAY;
const COMPLETE_PROFILE_REPEAT_MS = 1 * DAY;
const STALE_LOCK_MS = 10 * MIN;
const MAX_ATTEMPTS = 5;
const RETRY_BACKOFF_MS = [5 * MIN, 15 * MIN, 1 * HOUR, 6 * HOUR]; // after failure #1..#4
const BATCH_SIZE = 50;

const baseUrl = () => (process.env.NEXTAUTH_URL || "").replace(/\/$/, "");
const log = (msg: string) => console.log(`[OnboardingMail] ${msg}`);

/** Enqueue the onboarding sequence for a brand-new user. Safe to call twice (unique per user+type). */
export async function enqueueOnboardingEmails(userId: string, role: string) {
  if (role !== "CLIENT" && role !== "ENGINEER") return;
  const now = Date.now();
  const plan: { type: MailType; sendAt: number }[] = [
    { type: "WELCOME", sendAt: now },
    { type: "COMPLETE_DETAILS", sendAt: now + COMPLETE_DETAILS_DELAY_MS },
    role === "CLIENT"
      ? { type: "POST_PROJECT", sendAt: now + POST_PROJECT_DELAY_MS }
      : { type: "COMPLETE_PROFILE", sendAt: now + COMPLETE_PROFILE_FIRST_DELAY_MS },
  ];
  try {
    await prisma.onboardingEmail.createMany({
      data: plan.map((p) => ({ userId, type: p.type, sendAt: new Date(p.sendAt) })),
      skipDuplicates: true,
    });
  } catch (err) {
    // Never block signup because of the mail queue.
    console.error("[OnboardingMail] enqueue failed", err);
  }
}

type UserCtx = {
  id: string; name: string | null; email: string; role: string; phone: string | null;
  whatsapp: string | null; isSuspended: boolean;
  clientProfile: { id: string } | null; engineerProfile: { id: string } | null;
};

/** Returns a reason string when the step is already done (=> cancel), otherwise null. */
async function completionReason(type: MailType, u: UserCtx): Promise<string | null> {
  if (u.isSuspended) return "user suspended";
  switch (type) {
    case "COMPLETE_DETAILS":
      return u.phone?.trim() && u.whatsapp?.trim() ? "details completed" : null;
    case "POST_PROJECT": {
      if (!u.clientProfile) return null;
      const n = await prisma.project.count({ where: { clientId: u.clientProfile.id } });
      return n > 0 ? "project posted" : null;
    }
    case "COMPLETE_PROFILE":
      return u.engineerProfile ? "profile completed" : null;
    default:
      return null;
  }
}

function build(type: MailType, u: UserCtx): { subject: string; html: string } {
  const isEng = u.role === "ENGINEER";
  const home = `${baseUrl()}/${isEng ? "engineer" : "client"}`;
  const profile = `${baseUrl()}/${isEng ? "engineer" : "client"}/profile`;
  const name = u.name || "";
  switch (type) {
    case "WELCOME":
      return { subject: "Welcome to Tech Engi 🎉", html: onboardingWelcomeTemplate(name, isEng, home) };
    case "COMPLETE_DETAILS":
      return { subject: "Complete your details on Tech Engi", html: onboardingCompleteDetailsTemplate(name, profile) };
    case "POST_PROJECT":
      return { subject: "Post your project on Tech Engi", html: onboardingPostProjectTemplate(name, `${baseUrl()}/client`) };
    case "COMPLETE_PROFILE":
      return { subject: "Complete your engineer profile", html: onboardingCompleteProfileTemplate(name, profile) };
  }
}

async function processOne(id: string) {
  // Claim the row so two workers/instances never send the same mail.
  const claimed = await prisma.onboardingEmail.updateMany({
    where: { id, status: "PENDING" },
    data: { status: "PROCESSING", lockedAt: new Date() },
  });
  if (claimed.count === 0) return;

  const row = await prisma.onboardingEmail.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          id: true, name: true, email: true, role: true, phone: true, whatsapp: true, isSuspended: true,
          clientProfile: { select: { id: true } }, engineerProfile: { select: { id: true } },
        },
      },
    },
  });
  if (!row) return;
  const type = row.type as MailType;
  const u = row.user as UserCtx;

  // Stop as soon as the user completed the step.
  const done = await completionReason(type, u);
  if (done) {
    await prisma.onboardingEmail.update({
      where: { id }, data: { status: "CANCELLED", cancelReason: done, lockedAt: null },
    });
    log(`cancelled ${type} for ${u.email}: ${done}`);
    return;
  }

  // Ordering: details/post-project mails only go after the welcome mail has been sent.
  if (type !== "WELCOME" && type !== "COMPLETE_PROFILE") {
    const welcome = await prisma.onboardingEmail.findUnique({
      where: { userId_type: { userId: u.id, type: "WELCOME" } }, select: { status: true },
    });
    if (welcome && (welcome.status === "PENDING" || welcome.status === "PROCESSING")) {
      await prisma.onboardingEmail.update({
        where: { id }, data: { status: "PENDING", lockedAt: null, sendAt: new Date(Date.now() + TICK_MS) },
      });
      return;
    }
  }

  const { subject, html } = build(type, u);
  const result = await sendEmailWithResult(u.email, subject, html);

  if (result.ok) {
    const recurring = type === "COMPLETE_PROFILE";
    await prisma.onboardingEmail.update({
      where: { id },
      data: {
        status: recurring ? "PENDING" : "SENT",
        sendAt: recurring ? new Date(Date.now() + COMPLETE_PROFILE_REPEAT_MS) : row.sendAt,
        sentCount: { increment: 1 }, attempts: 0, lastError: null, lastSentAt: new Date(), lockedAt: null,
      },
    });
    log(`sent ${type} to ${u.email} (#${row.sentCount + 1})`);
    return;
  }

  const attempts = row.attempts + 1;
  if (attempts >= MAX_ATTEMPTS) {
    await prisma.onboardingEmail.update({
      where: { id }, data: { status: "FAILED", attempts, lastError: result.error, lockedAt: null },
    });
    console.error(`[OnboardingMail] FAILED ${type} to ${u.email} after ${attempts} attempts: ${result.error}`);
    return;
  }
  const backoff = RETRY_BACKOFF_MS[Math.min(attempts - 1, RETRY_BACKOFF_MS.length - 1)];
  await prisma.onboardingEmail.update({
    where: { id },
    data: { status: "PENDING", attempts, lastError: result.error, sendAt: new Date(Date.now() + backoff), lockedAt: null },
  });
  console.warn(`[OnboardingMail] retry ${attempts}/${MAX_ATTEMPTS} for ${type} to ${u.email} in ${backoff / MIN}m: ${result.error}`);
}

export async function processOnboardingQueue() {
  // Recover rows left PROCESSING by a crashed worker.
  await prisma.onboardingEmail.updateMany({
    where: { status: "PROCESSING", lockedAt: { lt: new Date(Date.now() - STALE_LOCK_MS) } },
    data: { status: "PENDING", lockedAt: null },
  });

  const due = await prisma.onboardingEmail.findMany({
    where: { status: "PENDING", sendAt: { lte: new Date() } },
    orderBy: { sendAt: "asc" },
    take: BATCH_SIZE,
    select: { id: true },
  });
  for (const { id } of due) {
    try { await processOne(id); } catch (err) { console.error("[OnboardingMail] processOne error", err); }
  }
}

let running = false;
export function startOnboardingMailJob() {
  const tick = async () => {
    if (running) return; // don't overlap slow ticks
    running = true;
    try { await processOnboardingQueue(); }
    catch (err) { console.error("[OnboardingMail]", err); }
    finally { running = false; }
  };
  tick();
  setInterval(tick, TICK_MS);
}
