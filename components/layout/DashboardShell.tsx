"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import ProfileCompletionBanner from "@/components/profile/ProfileCompletionBanner";

/**
 * Shared frame for the client, engineer and admin dashboards.
 *
 * - md and up: static sidebar + topbar (unchanged desktop layout).
 * - below md: the sidebar becomes an off-canvas drawer opened from the
 *   hamburger in the Topbar. It closes on navigation, backdrop tap and Escape.
 */
export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // The drawer is "open" only for the pathname it was opened on, so any route
  // change closes it without needing an effect.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const mobileNavOpen = openOnPath === pathname;

  const setMobileNavOpen = useCallback(
    (open: boolean) => setOpenOnPath(open ? pathname : null),
    [pathname]
  );

  // Escape closes the drawer.
  useEffect(() => {
    if (!mobileNavOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenOnPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileNavOpen]);

  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar mobileOpen={mobileNavOpen} onMobileOpenChange={setMobileNavOpen} />

      {/* Backdrop for the mobile drawer */}
      <div
        aria-hidden="true"
        onClick={() => setMobileNavOpen(false)}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 md:hidden ${
          mobileNavOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Topbar onMenuClick={() => setMobileNavOpen(true)} />
        <main className="flex-1 min-w-0 overflow-y-auto p-3 sm:p-4 md:p-6">
          <ProfileCompletionBanner />
          {children}
        </main>
      </div>
    </div>
  );
}
