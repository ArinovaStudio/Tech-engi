import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeCheck,
  BookOpen,
  Briefcase,
  CheckCircle2,
  FileCheck2,
  Lightbulb,
  MessageCircle,
  Phone,
  Rocket,
  ShieldCheck,
  Store,
  Users,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import Footer from "@/components/saas/Footer";
import Header from "@/components/saas/Header";
import { figtree } from "@/components/saas/fonts";
import CoWorkerBackground from "./../co-worker/CoWorkerBackground";
import CoWorkerClock from "./../co-worker/CoWorkerClock";
import CoWorkerIntake from "./../co-worker/CoWorkerIntake";
import SituationPicker from "./../co-worker/SituationPicker";
import TalkToUs from "./../co-worker/TalkToUs";
import styles from "./../co-worker/CoWorkerPage.module.css";
import WhatTokeep from "../co-worker/WhatTokeep";

export const metadata: Metadata = {
  title: "Co-worker for 12 Hours",
  description:
    "Work with a verified Tech Engi engineer for the next 12 hours. Fix bugs, build features, revamp apps, or turn an idea into a working start.",
  alternates: {
    canonical: "https://techengi.in/co-worker",
  },
};

const daySteps = [
  {
    number: "01",
    title: "Hour 0: Book and match",
    description: "Pay ₹870 to book. Most engineers are matched within 2 hours.",
  },
  {
    number: "02",
    title: "Hour 1: Set the scope",
    description: "Agree on the problem, the boundaries, and exactly what “done” means.",
  },
  {
    number: "03",
    title: "Hours 2–10: Build and update",
    description: "Your engineer works through the agreed scope and shares dashboard updates.",
  },
  {
    number: "04",
    title: "Hours 11–12: Test and hand over",
    description: "Test, explain, and demo the result. You approve the work before the remaining ₹2,610 is charged.",
  },
];

const audienceCards: { title: string; description: string; icon: LucideIcon }[] = [
  { title: "Founders", description: "Ship the feature investors or users are waiting for, without hiring.", icon: Rocket },
  { title: "Team leads & managers", description: "One developer short this sprint? Add one for a day. No hiring request.", icon: Users },
  { title: "Agencies & freelancers", description: "Client moved the deadline? Deliver on time and keep your margin.", icon: Briefcase },
  { title: "Students & builders", description: "Hackathon, final-year project or first startup. Build it and learn how.", icon: BookOpen },
  { title: "Business owners", description: "Website down, app slow, order form broken. Get it sorted today.", icon: Store },
  { title: "Idea people", description: "Not sure what to build yet? Leave with a plan and a first working version.", icon: Lightbulb },
];

const comparisonRows = [
  ["Starts", "Instantly", "Weeks", "Days of proposals", "Most matched within 2 hours"],
  ["Finishes the last 20%", "Often not", "Yes", "Depends", "Yes, scoped in hour 1"],
  ["Who owns the result", "No one", "Yes", "Sometimes", "Verified engineer, under NDA"],
  ["Your money", "Subscription", "Salary + notice period", "Bidding and fees", "₹3,480, held in escrow"],
];

const safetyCards: { title: string; description: string; icon: LucideIcon }[] = [
  { title: "Verified engineers", description: "ID and work history checked before anyone can take a booking.", icon: BadgeCheck },
  { title: "NDA before code", description: "Signed before your engineer sees a single file.", icon: FileCheck2 },
  { title: "Escrow payment", description: "Pay 25% to book. The rest is released only when you approve.", icon: WalletCards },
  { title: "You own it", description: "Code, designs and docs from your 12 hours are yours.", icon: ShieldCheck },
];

const questions = [
  {
    question: "When do my 12 hours start?",
    answer:
      "Your 12 hours run from booking, at any time of day. Most bookings are matched within 2 hours, and your engineer starts with a short scope call.",
  },
  {
    question: "What if 12 hours is not enough?",
    answer:
      "We scope the work in the first hour so it fits. If the task is bigger, we will tell you before you pay and you can book more hours or turn it into a full project.",
  },
  {
    question: "What if you cannot match me?",
    answer:
      "If we cannot match you with an engineer within 24 hours, your ₹870 is refunded.",
  },
  {
    question: "Do I need to know how to code?",
    answer:
      "No. Explain the problem in plain words. Your engineer handles the technical side and explains what they did.",
  },
  {
    question: "How does the engineer access my code?",
    answer:
      "Remotely, through tools you already use such as GitHub, GitLab, your server, or a shared screen, only after the NDA is signed.",
  },
  {
    question: "When do I pay the remaining ₹2,610?",
    answer:
      "Only after the work is handed over and you approve it. Until then, it is not charged.",
  },
];

export default function CoWorkerPage() {
  return (
    <div className={`${styles.page} saas-root ${figtree.variable}`}>
      <CoWorkerBackground />
      <Header />

      <main>
        <CoWorkerIntake space={true} />

        <section className={styles.whySection} aria-label="Talk to us before you book">
          <TalkToUs />
        </section>


        <section className={styles.finalCta} aria-labelledby="final-title">
          <h2 id="final-title">Your next 12 hours could finish it.</h2>
          <p>One verified engineer. NDA first. ₹870 to start.</p>
          <div className={styles.finalActions}>
            <Link className={styles.primaryButton} href="#booking">
              Book my Co-worker <span aria-hidden="true">→</span>
            </Link>
            <Link className={styles.outlineButton} href="#talk">
              Ask us first
            </Link>
          </div>
        </section>
      </main>

      <nav className={styles.mobileBar} aria-label="Quick actions">
        <Link className={`${styles.primaryButton} ${styles.mobileMain}`} href="#booking">
          Book · ₹870 now
        </Link>
        <a
          className={`${styles.outlineButton} ${styles.mobileSquare}`}
          href="https://wa.me/916283485334"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp us"
        >
          <MessageCircle aria-hidden="true" />
        </a>
        <a
          className={`${styles.outlineButton} ${styles.mobileSquare}`}
          href="tel:+916283485334"
          aria-label="Call us"
        >
          <Phone aria-hidden="true" />
        </a>
      </nav>

      <Footer />
    </div>
  );
}
