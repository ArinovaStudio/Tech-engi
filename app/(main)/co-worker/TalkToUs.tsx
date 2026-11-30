"use client";

import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import styles from "./CoWorkerPage.module.css";

const NUMBER_E164 = "+916283485334";
const NUMBER_DISPLAY = "+91 62834 85334";
const WHATSAPP_HREF =
  "https://wa.me/916283485334?text=Hi%20Tech%20Engi%2C%20I%20want%20to%20check%20if%20Co-worker%20fits%20my%20task";

export default function TalkToUs() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(NUMBER_E164);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable: the number is shown and selectable */
    }
  };

  return (
    <div className={styles.talk} id="talk">
      <div className={styles.talkCopy}>
        <h3>Not sure if 12 hours is enough?</h3>
        <p>
          Message us for two minutes before you pay. We&apos;ll tell you
          honestly what fits in 12 hours.
        </p>
      </div>
      <div className={styles.talkActions}>
        <a className={styles.primaryButton} href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
          <MessageCircle aria-hidden="true" /> WhatsApp us
        </a>
        <a className={styles.outlineButton} href={`tel:${NUMBER_E164}`}>
          <Phone aria-hidden="true" /> Call
        </a>
        <span className={styles.talkNumber}>{NUMBER_DISPLAY}</span>
        <button type="button" className={styles.copyButton} onClick={copy}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
