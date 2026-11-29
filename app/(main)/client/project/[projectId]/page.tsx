"use client";

import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import TabContent from "@/components/project/TabContent";
import { Loader2, ArrowLeft, UserPlus } from "lucide-react";
import Link from "next/link";
import InviteEngineerModal from "@/components/clients/InviteEngineerModal";

// Tab definitions
const CLIENT_TABS = ["Overview", "Board", "Milestones", "Credentials", "Assets", "Report Issue", "Chat", "Payout"];

function getTabsForRole() {
  return CLIENT_TABS;
}

function TabBar({
  tabs,
  active,
  setActive,
  onInvite,
}: {
  tabs: string[];
  active: string;
  setActive: (t: string) => void;
  onInvite?: () => void;
}) {
  return (
    <div className="flex items-center border-b border-[var(--border)] bg-white dark:bg-card px-2">
      {/* Tabs scroll on their own so the invite button stays visible on phones */}
      <div className="flex flex-1 min-w-0 items-center gap-1 overflow-x-auto">
        <Link href="/client/project" className="p-3 hover:bg-[var(--primary-light)] transition-colors shrink-0">
          <ArrowLeft size={18} className="text-[var(--text-muted)]" />
        </Link>
        {tabs.map((tab) => {
          const isActive = active === tab;
          return (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`relative px-4 py-4 text-sm whitespace-nowrap transition-all duration-150 shrink-0 cursor-pointer
                ${isActive ? "text-[var(--primary)] font-semibold" : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"}`}
            >
              {tab}
              {isActive && <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--primary)] rounded-t-full" />}
            </button>
          );
        })}
      </div>
      {onInvite && (
        <button
          onClick={onInvite}
          aria-label="Invite Engineer"
          className="my-2 ml-2 sm:ml-4 mr-2 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer shadow-sm"
        >
          <UserPlus size={14} /> <span className="hidden sm:inline">Invite Engineer</span>
        </button>
      )}
    </div>
  );
}

function RoleTabContent({ tab, project }: {
  tab: string;
  project: any;
}) {
  return <TabContent activeTab={tab} project={project} />;
}

// Main Component
export default function ProjectDetailPage() {
  const params = useParams();
  const projectId = params.projectId as string;
  const { data: session } = useSession();
  const role = session?.user?.role ?? "";

  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [errorCode, setErrorCode] = useState("");
  const [activeTab, setActiveTab] = useState("");
  const [showInviteModal, setShowInviteModal] = useState(false);

  useEffect(() => {
    if (!projectId) return;

    const endpoint = `/api/overview/${projectId}`;

    fetch(endpoint)
      .then((r) => r.json())
      .then((data) => {
        if (!data.success) {
          setError(data.message || "Failed to load project");
          setErrorCode(data.code || "");
          return;
        }
        setProject(data.project);
        const tabs = getTabsForRole();
        setActiveTab(tabs[0]);
      })
      .catch(() => setError("Failed to load project"))
      .finally(() => setLoading(false));
  }, [role, projectId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="animate-spin text-[var(--primary)]" size={36} />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3 px-4 text-center">
        <p className="text-sm  text-red-500">{error || "Project not found"}</p>
        {errorCode === "ADVANCE_PAYMENT_PENDING" && (
          <Link
            href="/client/account"
            className="px-4 py-2 text-sm font-semibold rounded-md bg-red-600 hover:bg-red-700 text-white"
          >
            Go to Payment
          </Link>
        )}
        <Link
          href={errorCode === "ADVANCE_PAYMENT_PENDING" ? "/client" : "/client/project"}
          className="text-xs  text-[var(--primary)] underline"
        >
          {errorCode === "ADVANCE_PAYMENT_PENDING" ? "← Back to dashboard" : "← Back to projects"}
        </Link>
      </div>
    );
  }

  const tabs = getTabsForRole();

  return (
    <div>
      {/* Project Header */}
      <TabBar
        tabs={tabs}
        active={activeTab}
        setActive={setActiveTab}
        onInvite={() => setShowInviteModal(true)}
      />

      <div className="mt-6  px-2">
        <RoleTabContent
          tab={activeTab}
          project={project}
        />
      </div>

      <InviteEngineerModal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        projectId={projectId}
        projectName={project?.title}
        projectBudget={project?.budget}
        assignedEngineer={project?.engineer?.user?.name}
      />
    </div>
  );
}