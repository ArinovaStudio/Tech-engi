const RESUME_CHECK_LAUNCH_ISO = "2026-12-17T00:00:00.000Z";
const NEW_BADGE_WINDOW_DAYS = 60;

/** Auto-expires the "NEW" ribbon 60 days after launch (17 Dec 2026 -> 15 Feb 2027). */
export function isResumeCheckNew(nowMs = Date.now()): boolean {
  const launchedMs = Date.parse(RESUME_CHECK_LAUNCH_ISO);
  const daysSinceLaunch = (nowMs - launchedMs) / 86_400_000;
  return daysSinceLaunch >= 0 && daysSinceLaunch < NEW_BADGE_WINDOW_DAYS;
}

export interface ResumeCheckLiveStats {
  checks_48h: number;
  bookings_7d: number;
  seniors_online: number;
  isNew: boolean;
}
