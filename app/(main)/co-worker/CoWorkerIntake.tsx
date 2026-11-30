"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSession } from "next-auth/react";
import { saveCoWorkerDraft } from "@/lib/coworkerDraft";
import { useState, type FormEvent } from "react";
import styles from "./CoWorkerPage.module.css";

type BookingMode = "now" | "later";

const SHARE_ITEMS = [
  "A zipped folder, or a repository link with read access for your assigned engineer",
  'A short brief: what is broken, what you want done, and what "done" means',
  "Error messages, logs, screenshots, and instructions to run the project",
  "Deadlines and the best person to contact if the engineer gets stuck",
];

const KEEP_PRIVATE_ITEMS = [
  "Passwords, API keys, private keys, or .env files",
  "Production database access or customer personal data",
  "Anything you are not allowed to share outside your company",
];

const TOTAL_PRICE = 3480;
const ADVANCE_PRICE = 870;
const REMAINING_PRICE = TOTAL_PRICE - ADVANCE_PRICE;

function toInputDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(date: Date, count: number) {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  next.setDate(next.getDate() + count);
  return next;
}

function getNextWeekday(weekday: number) {
  const date = addDays(new Date(), 1);
  while (date.getDay() !== weekday) date.setDate(date.getDate() + 1);
  return date;
}

function formatBookingDate(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export default function CoWorkerIntake() {
  const [mode, setMode] = useState<BookingMode>("now");
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [bookingReady, setBookingReady] = useState(false);
  const [nextStep, setNextStep] = useState<"" | "redirect" | "login" | "register" | "mismatch">("");
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const today = new Date();
  const minDate = toInputDate(addDays(today, 1));
  const maxDate = toInputDate(addDays(today, 90));

  // Where the person goes once the booking request is sent, based on the email they entered:
  //  - signed in as that email: engineer -> projects, client -> dashboard
  //  - not signed in, email registered -> login
  //  - not signed in, email not registered -> registration
  const routeAfterBooking = async () => {
    const entered = email.trim().toLowerCase();
    // Read the session at submit time so a still-loading session is never mistaken for "logged out".
    const session = await getSession();
    const sessionUser = session?.user;

    if (sessionUser) {
      if (sessionUser.email?.trim().toLowerCase() === entered) {
        if (sessionUser.role === "ENGINEER") {
          setNextStep("redirect");
          router.push("/engineer/project");
          return;
        }
        if (sessionUser.role === "CLIENT") {
          setNextStep("redirect");
          router.push("/client/project");
          return;
        }
      }
      // Signed in as someone else: the login page would bounce them straight back to their dashboard.
      setNextStep("mismatch");
      return;
    }

    try {
      const res = await fetch("/api/auth/userexist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: entered }),
      });
      const result = await res.json();
      if (res.ok && result.success) {
        if (result.exists) {
          setNextStep("login");
          router.push("/login");
        } else {
          setNextStep("register");
          router.push("/register");
        }
        return;
      }
    } catch {
      /* fall through to the manual links below */
    }
    // Could not check the email: show both links instead of guessing.
    setNextStep("login");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    setBookingReady(false);
    try {
      const response = await fetch("/api/co-worker/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          mode,
          date,
          agreed,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        setSubmitError(result.message || "We could not send your request. Please try again.");
        return;
      }
      setBookingReady(true);

      // Hand the booking over to the normal project-creation + payment flow.
      saveCoWorkerDraft({
        title: "Co-worker for a day",
        description: [
          "Co-worker for a day booking.",
          mode === "later" && date
            ? `Requested date: ${date}.`
            : "Start: as soon as an engineer is available.",
          `Contact: ${name.trim()}, ${phone.trim()}`,
        ]
          .filter(Boolean)
          .join("\n\n"),
        budget: TOTAL_PRICE,
        email: email.trim(),
      });
      await routeAfterBooking();
    } catch {
      setSubmitError("We could not send your request. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectQuickDate = (weekday?: number) => {
    const selectedDate = weekday === undefined
      ? addDays(new Date(), 1)
      : getNextWeekday(weekday);
    setDate(toInputDate(selectedDate));
    setBookingReady(false);
  };

  const amountDue = mode === "later" ? ADVANCE_PRICE : TOTAL_PRICE;
  const when = mode === "later"
    ? date && (!minDate || date >= minDate) && (!maxDate || date <= maxDate)
      ? formatBookingDate(date)
      : "Choose a day"
    : "As soon as an engineer is available";

  return (
    <>
      <section
        className={styles.sharingSection}
        id="share"
        aria-labelledby="sharing-title"
      >
        <div className={styles.sharingIntro}>
          <p className={styles.eyebrow}>SHARE THE LEAST THAT HELPS</p>
          <h2 id="sharing-title">What to send, and what to keep</h2>
          <p>
            Send only what lets us do the job. We sign an NDA before opening
            anything.
          </p>
          <Link className={styles.textLink} href="/terms-and-conditions">
            Read our terms <span aria-hidden="true">↗</span>
          </Link>
          <div className={styles.privacyNote}>
            <span aria-hidden="true">⌑</span>
            <p>
              Files stay in this browser preview. Nothing is uploaded or shared
              from this page.
            </p>
          </div>
        </div>

        <div className={styles.intakeCards}>
          <div className={styles.shareChecklist}>
            <div className={styles.intakeCardHeading}>
              <span className={styles.headingIcon} aria-hidden="true">↗</span>
              <div>
                <h3>What helps us get started</h3>
                <p>A little context makes the day go further.</p>
              </div>
            </div>
            <ul className={styles.intakeList}>
              {SHARE_ITEMS.map((item) => (
                <li key={item}>
                  <span aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className={styles.folderTip}>
              <strong>Sending a folder?</strong>
              <span>
                Remove <code>node_modules</code>, <code>venv</code>, and build
                folders first. Under 100 MB is ideal; for larger projects, use
                a repository or drive link.
              </span>
            </div>
          </div>

          <div className={styles.privateCard}>
            <div className={styles.intakeCardHeading}>
              <span className={`${styles.headingIcon} ${styles.privateIcon}`} aria-hidden="true">!</span>
              <div>
                <h3>Keep these private</h3>
                <p>You stay in control of access and sensitive data.</p>
              </div>
            </div>
            <ul className={`${styles.intakeList} ${styles.privateList}`}>
              {KEEP_PRIVATE_ITEMS.map((item) => (
                <li key={item}>
                  <span aria-hidden="true">×</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className={styles.bookingSection}
        id="booking"
        aria-labelledby="booking-title"
      >
        <div className={styles.bookingIntro}>
          <p className={styles.eyebrow}>BOOK IN UNDER A MINUTE</p>
          <h2 id="booking-title">One engineer. 12 hours. ₹3,480.</h2>
          <p>
            Pay ₹870 today to book. Pay the remaining ₹2,610 only after you approve the work.
          </p>
          <div className={styles.bookingAssurance}>
            <span aria-hidden="true">✓</span>
            <p>
              An NDA is signed before work begins. You review the task list
              together before your engineer starts.
            </p>
          </div>
        </div>

        <form className={styles.bookingForm} onSubmit={handleSubmit}>
          <fieldset className={styles.bookingChoices}>
            <legend>Choose your timing</legend>
            <label
              className={`${styles.bookingChoice} ${mode === "now" ? styles.bookingChoiceActive : ""}`}
            >
              <input
                className={styles.radioInput}
                type="radio"
                name="booking-mode"
                value="now"
                checked={mode === "now"}
                onChange={() => {
                  setMode("now");
                  setBookingReady(false);
                }}
              />
              <span className={styles.radioDot} aria-hidden="true" />
              <span className={styles.choiceTag}>12 HOURS</span>
              <span className={styles.choiceTitle}>Start now</span>
              <span className={styles.choicePrice}>
                ₹870 <small>today to book</small>
              </span>
              <ul>
                <li>Your 12 hours run from booking</li>
                <li>Most engineers matched within 2 hours</li>
                <li>Pay ₹2,610 only after you approve</li>
              </ul>
            </label>
            <label
              className={`${styles.bookingChoice} ${styles.bookingChoiceLater} ${mode === "later" ? styles.bookingChoiceActive : ""}`}
            >
              <input
                className={styles.radioInput}
                type="radio"
                name="booking-mode"
                value="later"
                checked={mode === "later"}
                onChange={() => {
                  setMode("later");
                  setBookingReady(false);
                }}
              />
              <span className={styles.radioDot} aria-hidden="true" />
              <span className={styles.choiceTag}>OPTION 2</span>
              <span className={styles.choiceTitle}>Reserve ahead</span>
              <span className={styles.choicePrice}>
                ₹870 <small>25% upfront</small>
              </span>
              <ul>
                <li>Reserve a date that works for you</li>
                <li>
                  Pay ₹{REMAINING_PRICE.toLocaleString("en-IN")} when you
                  confirm your slot
                </li>
                <li>Unused? Reschedule or get your advance back</li>
              </ul>
            </label>
          </fieldset>

          <div className={styles.checkoutGrid}>
            <div className={styles.bookingFields}>
              {mode === "later" && (
                <div className={styles.dateField}>
                  <label className={styles.fieldLabel} htmlFor="co-worker-date">
                    Which day?
                  </label>
                  <input
                    className={styles.textInput}
                    id="co-worker-date"
                    type="date"
                    value={date}
                    min={minDate}
                    max={maxDate}
                    required
                    onChange={(event) => {
                      setDate(event.target.value);
                      setBookingReady(false);
                    }}
                  />
                  <div
                    className={styles.dateChips}
                    role="group"
                    aria-label="Suggested dates"
                  >
                    <button type="button" onClick={() => selectQuickDate()}>
                      Tomorrow
                    </button>
                    <button type="button" onClick={() => selectQuickDate(6)}>
                      Saturday
                    </button>
                    <button type="button" onClick={() => selectQuickDate(1)}>
                      Monday
                    </button>
                  </div>
                </div>
              )}
              <label className={styles.fieldLabel} htmlFor="co-worker-name">
                Your name
              </label>
              <input
                className={styles.textInput}
                id="co-worker-name"
                type="text"
                placeholder="Your full name"
                autoComplete="name"
                required
                maxLength={100}
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setBookingReady(false);
                }}
              />
              <label className={styles.fieldLabel} htmlFor="co-worker-phone">
                Phone number
              </label>
              <input
                className={styles.textInput}
                id="co-worker-phone"
                type="tel"
                inputMode="tel"
                placeholder="+91 98765 43210"
                autoComplete="tel"
                required
                pattern="[+]?[0-9\s\-]{10,16}"
                title="Enter a valid phone number (10-15 digits)"
                value={phone}
                onChange={(event) => {
                  setPhone(event.target.value);
                  setBookingReady(false);
                }}
              />
              <label className={styles.fieldLabel} htmlFor="co-worker-email">
                Your email
              </label>
              <input
                className={styles.textInput}
                id="co-worker-email"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setBookingReady(false);
                }}
              />
              <p className={styles.accountHint}>
                We attach your booking to this account. Haven&apos;t registered?{" "}
                <Link href="/register">Create a free account</Link>.
              </p>
              <label className={styles.consent}>
                <input
                  type="checkbox"
                  checked={agreed}
                  required
                  onChange={(event) => {
                    setAgreed(event.target.checked);
                    setBookingReady(false);
                  }}
                />
                <span>
                  I agree to the{" "}
                  <Link href="/terms-and-conditions" target="_blank">
                    terms
                  </Link>
                  , NDA, and the refund rule shown here.
                </span>
              </label>
            </div>

            <aside className={styles.summaryCard} aria-live="polite">
              <h3>Your day summary</h3>
              <div className={styles.summaryLine}>
                <span>Co-worker day</span>
                <strong>₹3,480</strong>
              </div>
              <div className={styles.summaryLine}>
                <span>When</span>
                <strong>{when}</strong>
              </div>
              {mode === "later" && (
                <>
                  <div className={styles.summaryLine}>
                    <span>Pay later</span>
                    <strong>₹{REMAINING_PRICE.toLocaleString("en-IN")}</strong>
                  </div>
                  <p className={styles.refundNote}>
                    <strong>100% advance refund if unused.</strong> Move your
                    day to a later date or get your ₹
                    {ADVANCE_PRICE.toLocaleString("en-IN")} back in full.
                  </p>
                </>
              )}
              <div className={`${styles.summaryLine} ${styles.summaryTotal}`}>
                <span>Due at booking</span>
                <strong>₹{amountDue.toLocaleString("en-IN")}</strong>
              </div>
              <p className={styles.previewNotice}>
                Sending this request does not take payment or upload files.
              </p>
              <button
                className={styles.submitButton}
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
              >
                {isSubmitting ? "Sending request..." : "Send booking request"}
                <span aria-hidden="true">→</span>
              </button>
            </aside>
          </div>
          {bookingReady && (
            <p className={styles.bookingStatus} role="status">
              Your request has been emailed to our team, and a receipt has been
              sent to {email}. Nothing has been booked, charged, or uploaded.
            </p>
          )}
          {bookingReady && nextStep === "redirect" && (
            <p className={styles.bookingStatus} role="status">
              Taking you to your dashboard to confirm the project details and pay the advance...
            </p>
          )}
          {bookingReady && nextStep === "login" && (
            <p className={styles.bookingStatus} role="status">
              Taking you to log in with {email}. If nothing happens,{" "}
              <Link href="/login">log in</Link> or{" "}
              <Link href="/register">create an account</Link>. Your details are saved in this
              browser tab and will be prefilled when you start the project.
            </p>
          )}
          {bookingReady && nextStep === "register" && (
            <p className={styles.bookingStatus} role="status">
              There is no account for {email} yet. Taking you to registration. If nothing
              happens, <Link href="/register">create an account</Link>. Your details are saved in
              this browser tab and will be prefilled when you start the project.
            </p>
          )}
          {bookingReady && nextStep === "mismatch" && (
            <p className={styles.bookingStatus} role="status">
              You are signed in with a different account than {email}. Sign out, then log in with{" "}
              {email} to confirm the project and pay.
            </p>
          )}
          {submitError && (
            <p className={styles.bookingStatus} role="alert">
              {submitError}
            </p>
          )}
        </form>
      </section>
    </>
  );
}
