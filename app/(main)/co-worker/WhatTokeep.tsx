import React from 'react'
import styles from "./CoWorkerPage.module.css";
import Link from 'next/link';

function WhatTokeep() {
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

  return (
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

  )
}

export default WhatTokeep