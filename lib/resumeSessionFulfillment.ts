import { prisma } from "@/lib/prisma";
import { transporter } from "@/lib/email";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export interface SessionPaymentProof {
  payuPaymentId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
}

/**
 * Idempotently marks a ResumeSessionBooking as PAID, creates a corresponding Lead
 * tagged with ["From resume", "Paid"], and emails confirmation notifications.
 */
export async function fulfillResumeSessionBooking(
  bookingId: string,
  proof: SessionPaymentProof
) {
  const existing = await prisma.resumeSessionBooking.findUnique({
    where: { id: bookingId },
    include: { user: { select: { email: true } } },
  });

  if (!existing) {
    return { outcome: "not_found" as const, booking: null };
  }

  const paidBooking = await prisma.$transaction(async (tx) => {
    const claimed = await tx.resumeSessionBooking.updateMany({
      where: {
        id: existing.id,
        status: { not: "PAID" },
      },
      data: {
        status: "PAID",
        paidAt: new Date(),
        ...proof,
      },
    });

    if (claimed.count === 0) {
      return tx.resumeSessionBooking.findUnique({
        where: { id: existing.id },
      });
    }

    const planText =
      existing.plan === "FULL_SPRINT"
        ? `Full Sprint (All 4 Sessions · ₹${existing.amount.toLocaleString("en-IN")})`
        : `Session ${existing.selectedSession} Kickoff (₹${existing.amount.toLocaleString("en-IN")})`;

    const challengeSummary = [
      `Plan: ${planText}`,
      `Resume Score: ${existing.resumeScore}/100`,
      `Slot: ${existing.preferredDay}, ${existing.timeWindow} IST`,
      existing.targetProjectIdea
        ? `Project Idea: ${existing.targetProjectIdea}`
        : "Project Idea: Not specified (suggest during session)",
    ].join(" | ");

    let createdLeadId = existing.leadId;
    if (!createdLeadId) {
      const lead = await tx.lead.create({
        data: {
          name: existing.name,
          number: existing.whatsapp,
          email: existing.user.email,
          domain: `${existing.targetRoleLabel} (Score: ${existing.resumeScore}/100)`,
          challenge: challengeSummary,
          timeline: `${existing.preferredDay}, ${existing.timeWindow} IST`,
          hear: "From resume",
          tags: ["From resume", "Paid"],
        },
      });
      createdLeadId = lead.id;
    }

    return tx.resumeSessionBooking.update({
      where: { id: existing.id },
      data: { leadId: createdLeadId },
    });
  });

  if (existing.status !== "PAID") {
    const from = process.env.EMAIL_USER;
    const adminTo = process.env.SMTP_ADMIN_TO || from;
    if (from && adminTo) {
      const planLabel =
        existing.plan === "FULL_SPRINT"
          ? "Full Sprint · All 4 sessions (₹2,980)"
          : `Session ${existing.selectedSession} Kickoff (₹870)`;

      Promise.all([
        transporter.sendMail({
          from,
          to: adminTo,
          replyTo: existing.user.email,
          subject: `[Paid · From Resume] New Session Lead: ${existing.name}`,
          html: `
            <h2>Paid 1-on-1 Mentorship Session Booked</h2>
            <p><strong>Tags:</strong> From resume, Paid</p>
            <p><strong>Engineer:</strong> ${escapeHtml(existing.name)} (${escapeHtml(existing.user.email)})</p>
            <p><strong>WhatsApp:</strong> ${escapeHtml(existing.whatsapp)}</p>
            <p><strong>Plan:</strong> ${escapeHtml(planLabel)}</p>
            <p><strong>Preferred Slot:</strong> ${escapeHtml(existing.preferredDay)}, ${escapeHtml(existing.timeWindow)} IST</p>
            <p><strong>Track / Score:</strong> ${escapeHtml(existing.targetRoleLabel)} (${existing.resumeScore}/100)</p>
            <p><strong>Project Idea:</strong> ${escapeHtml(existing.targetProjectIdea || "Not specified")}</p>
          `,
        }),
        transporter.sendMail({
          from,
          to: existing.user.email,
          subject: `You're locked in! ${existing.preferredDay}, ${existing.timeWindow} IST · TechEngi`,
          html: `
            <h2>You're locked in, ${escapeHtml(existing.name.split(" ")[0] || existing.name)}.</h2>
            <p>Your payment of <strong>₹${existing.amount.toLocaleString("en-IN")}</strong> is confirmed for <strong>${escapeHtml(planLabel)}</strong>.</p>
            <p><strong>Slot:</strong> ${escapeHtml(existing.preferredDay)}, ${escapeHtml(existing.timeWindow)} IST</p>
            <p>Within 30 minutes we will WhatsApp you at <strong>${escapeHtml(existing.whatsapp)}</strong> with your matched senior engineer's profile and the Google Meet link.</p>
          `,
        }),
      ]).catch((mailErr) => {
        console.error("Failed to send paid session confirmation email:", mailErr);
      });
    }
  }

  return { outcome: "fulfilled" as const, booking: paidBooking };
}
