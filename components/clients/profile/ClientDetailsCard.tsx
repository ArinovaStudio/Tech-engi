"use client";

import React, { useEffect, useState } from "react";
import { Edit2 } from "lucide-react";
import ClientExpertiseModal from "./modals/ClientExpertiseModal";

export default function ClientDetailsCard({ profile, user, onUpdate }: { profile: any, user: any, onUpdate: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const section = (e as CustomEvent<{ section?: string }>).detail?.section;
      if (section === "professional") {
        setIsOpen(true);
      }
    };
    window.addEventListener("open-profile-section", handler);
    return () => window.removeEventListener("open-profile-section", handler);
  }, []);

  return (
    <>
      <div id="professional-details" className="p-6 border border-[var(--border)] rounded-2xl bg-white dark:bg-card shadow-sm">
        <div className="flex justify-between items-center mb-6 border-b border-[var(--border)] pb-4">
          <h4 className="text-lg font-bold text-[var(--text-primary)]">Business Details</h4>
          <button onClick={() => setIsOpen(true)} className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[var(--border)] text-sm font-semibold text-[var(--text-primary)] hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"><Edit2 size={14} /> Edit</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
          <div><p className="text-xs text-gray-500 uppercase dark:text-slate-400">Total Projects</p><p className="font-bold text-sm text-[var(--text-primary)]">{profile?.totalProjects || 0}</p></div>
          <div><p className="text-xs text-gray-500 uppercase dark:text-slate-400">Total Budget Spent</p><p className="font-bold text-sm text-[var(--text-primary)]">₹{(profile?.totalBudget || 0).toLocaleString()}</p></div>
          
          <div className="md:col-span-2 border-t border-[var(--border)] pt-4">
            <p className="text-xs text-gray-500 uppercase mb-2 dark:text-slate-400">Areas of Expertise</p>
            <div className="flex flex-wrap gap-2">
              {profile?.expertise?.length > 0 ? (
                profile.expertise.map((s: string) => <span key={s} className="bg-gray-100 border border-[var(--border)] text-xs font-semibold px-3 py-1.5 rounded-md text-[var(--text-secondary)] dark:bg-slate-800">{s}</span>)
              ) : (
                <span className="text-sm text-[var(--text-muted)]">No areas of expertise added yet.</span>
              )}
            </div>
          </div>
        </div>
      </div>
      <ClientExpertiseModal isOpen={isOpen} onClose={() => setIsOpen(false)} user={user} profile={profile} onUpdate={onUpdate} />
    </>
  );
}