'use client';
import { useState, useEffect, useCallback, Suspense } from 'react';
import { Loader, AlertCircle, Filter, Search, Calendar, Plus, UserPlus } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import ClientOverview from '@/components/clients/analytics/ClientOverview';
import DesignOverview from '@/components/clients/analytics/DesignOverview';
import LatestUpdates from '@/components/clients/analytics/LatestUpdates';
import RiskBlockage from '@/components/clients/analytics/RiskBlockage';
import Milestones from '@/components/clients/analytics/Milestones';
import BudgetAndDocs from '@/components/clients/analytics/BudgetAndDocs';
import PaymentStatus from '@/components/clients/analytics/PaymentStatus';
import { takeCoWorkerDraft, type CoWorkerDraft } from "@/lib/coworkerDraft";
import { CreateProjectModal } from '@/components/project/CreateProjectModal';
import { CoWorkerBadge } from '@/components/project/ProjectUI';
import InviteEngineerModal from '@/components/clients/InviteEngineerModal';
import { useTour } from '@/hooks/useTour';

interface Project {
  id: string;
  title: string;
  description: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  basicDetails: string;
  progress: number;
  createdAt: string;
  status: string;
  endDate: string;
  advancePaid: boolean;
  isCoWorker?: boolean;
}

interface User {
  id: string;
  name: string;
  email: string;
}

const ProjectAnalyticsView = ({ projectAnalytics, projectId, setShowProjects, user }: any) => {
  useTour(user?.id ?? '');
  const [showInviteModal, setShowInviteModal] = useState(false);

  return (
    <div className="space-y-6 sm:space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div id="dashboard-title">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white break-words">{projectAnalytics?.overview?.name || 'Project Analytics'}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Analytics dashboard for your project</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {projectId && (
            <Link
              href={`/client/project/${projectId}`}
              className="px-4 py-2 border border-[var(--border)] hover:bg-[var(--primary-light)] rounded-lg transition-colors whitespace-nowrap font-medium text-sm"
              style={{ color: 'var(--text-primary)' }}
            >
              View Board
            </Link>
          )}
          <button
            id="invite-engineer-btn"
            onClick={() => setShowInviteModal(true)}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors whitespace-nowrap font-medium flex items-center gap-2 cursor-pointer shadow-sm text-sm"
          >
            <UserPlus size={16} />
            Invite Engineer
          </button>
          <button
            id="switch-project-btn"
            onClick={() => { setShowProjects(true); window.history.pushState({}, '', window.location.pathname); }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap font-medium text-sm cursor-pointer"
          >
            Switch Project
          </button>
        </div>
      </div>
      <ClientOverview
        data={projectAnalytics?.overview}
        projectId={projectId}
        onInviteEngineer={() => setShowInviteModal(true)}
      />
      <DesignOverview data={projectAnalytics?.projects} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LatestUpdates data={projectAnalytics?.projects} />
        </div>
        <div className="lg:col-span-1 space-y-3">
          <RiskBlockage tickets={projectAnalytics?.tickets} />
          <Milestones milestones={projectAnalytics?.milestones} />
        </div>
      </div>
      <PaymentStatus data={projectAnalytics?.paymentStatus} />
      <BudgetAndDocs data={projectAnalytics?.budget} tasks={projectAnalytics?.projects} projects={projectAnalytics?.projects} />

      <InviteEngineerModal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        projectId={projectId}
        projectName={projectAnalytics?.overview?.name}
        projectBudget={projectAnalytics?.overview?.budget}
        assignedEngineer={projectAnalytics?.overview?.projectManager}
      />
    </div>
  );
};

const ClientAnalyticsDashboard = () => {
  const { user } = useAuth() as { user: User };
  const [projectId, setProjectId] = useState<string | null>(null);
  const [projectsList, setProjectsList] = useState<Project[]>([]);
  const [projectAnalytics, setProjectAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [showProjects, setShowProjects] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [coworkerDraft, setCoworkerDraft] = useState<CoWorkerDraft | null>(null);
  useEffect(() => {
    if (!user?.email) return;
    const d = takeCoWorkerDraft(user.email);
    if (d) { setCoworkerDraft(d); setShowCreate(true); }
  }, [user?.email]);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(t);
  }, [searchTerm]);

  useEffect(() => {
    if (!user?.id) return;
    setLoading(true);
    const url = projectId && !showProjects
      ? `/api/client/analytics?projectId=${projectId}`
      : `/api/client/analytics?search=${debouncedSearch}`;
    fetch(url)
      .then(r => r.json())
      .then(res => {
        if (res.success) {
          if (projectId && !showProjects) {
            setProjectAnalytics(res.data);
          } else {
            setProjectsList(res.projects || []);
            const urlId = new URLSearchParams(window.location.search).get('projectId');
            if (urlId && res.projects?.some((p: any) => p.id === urlId && p.advancePaid)) {
              setProjectId(urlId);
              setShowProjects(false);
            }
          }
        } else {
          setError(res.message || 'Failed to load');
        }
      })
      .catch(err => {
        setError(err instanceof Error ? err.message : 'Failed to fetch');
        setShowProjects(true);
      })
      .finally(() => setLoading(false));
  }, [debouncedSearch, projectId, showProjects, user?.id]);

  // Silent background refresh (no spinner, no navigation changes) so payment
  // status, milestones and amounts update by themselves.
  const refreshQuietly = useCallback(async () => {
    if (!user?.id) return;
    const url = projectId && !showProjects
      ? `/api/client/analytics?projectId=${projectId}`
      : `/api/client/analytics?search=${debouncedSearch}`;
    try {
      const res = await fetch(url, { cache: 'no-store' }).then(r => r.json());
      if (!res.success) return;
      if (projectId && !showProjects) setProjectAnalytics(res.data);
      else setProjectsList(res.projects || []);
    } catch {
      // keep showing the last known data
    }
  }, [user?.id, projectId, showProjects, debouncedSearch]);

  // Poll quickly while a payment is expected to land, slowly otherwise.
  const expectingPayment = projectId && !showProjects
    ? !!projectAnalytics?.paymentStatus?.awaitingPayment
    : projectsList.some(p => p.status === 'AWAITING_FINAL_PAYMENT' || !p.advancePaid);

  useEffect(() => {
    if (!user?.id) return;
    const run = () => { if (document.visibilityState === 'visible') void refreshQuietly(); };
    const interval = setInterval(run, expectingPayment ? 4000 : 30000);
    window.addEventListener('focus', run);
    window.addEventListener('payment-completed', run);
    document.addEventListener('visibilitychange', run);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', run);
      window.removeEventListener('payment-completed', run);
      document.removeEventListener('visibilitychange', run);
    };
  }, [user?.id, refreshQuietly, expectingPayment]);

  const filteredProjects = projectsList.filter(p => {
    const matchSearch = p.title?.toLowerCase().includes(searchTerm.toLowerCase()) || p.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchPriority = priorityFilter === 'ALL' || p.priority === priorityFilter;
    return matchSearch && matchPriority;
  });

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <Loader className="animate-spin text-[var(--primary)] mx-auto mb-4" size={40} />
        <p className="text-gray-600 dark:text-gray-400">Loading...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center max-w-md">
        <AlertCircle className="text-red-500 mx-auto mb-4" size={48} />
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Error Loading</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
        <button onClick={() => window.location.reload()} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Try Again</button>
      </div>
    </div>
  );

  if (!projectId || showProjects) return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">My Projects</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Select a project to view analytics</p>
        </div>
        <div className="flex flex-row flex-wrap items-center gap-2 sm:gap-3">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500" size={16} />
            <input type="text" placeholder="Search projects..." value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full sm:w-auto pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:border-slate-700"
            />
          </div>
          <div className="relative">
            <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none dark:text-slate-400" />
            <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}
              className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm appearance-none cursor-pointer dark:border-slate-700"
            >
              <option value="ALL">All Priority</option>
              <option value="HIGH">High Priority</option>
              <option value="MEDIUM">Medium Priority</option>
              <option value="LOW">Low Priority</option>
            </select>
          </div>
          <button
            onClick={() => window.dispatchEvent(new Event("start-sidebar-tour"))}
            className="px-4 py-2 rounded-lg border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap dark:border-slate-700 dark:text-slate-300"
          >
            🧭 Start Tour
          </button>
          <button onClick={() => setShowCreate(true)}
            className="px-4 py-2 text-white rounded-lg flex items-center gap-2 text-sm font-semibold hover:bg-[#e89b45] transition-colors whitespace-nowrap"
            style={{ background: 'var(--primary)' }}
          >
            <Plus size={15} /> New Project
          </button>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="text-center py-12">
          <AlertCircle className="mx-auto h-12 w-12 text-gray-400 mb-4 dark:text-slate-500" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No Projects</h3>
          <p className="text-gray-600 dark:text-gray-400">No projects match your search criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(project => {
            const displayStatus = project.endDate
              ? new Date() > new Date(project.endDate) && !['COMPLETED', 'CANCELED', 'AWAITING_FINAL_PAYMENT'].includes(project.status)
                ? 'Delayed' : project.status
              : '-';
            const statusColor = displayStatus === 'Delayed' ? 'bg-red-100 text-red-700 border-red-200'
              : displayStatus === 'COMPLETED' ? 'bg-green-100 text-green-700 border-green-200'
              : displayStatus === 'CANCELED' ? 'bg-gray-100 text-gray-700 border-gray-200'
              : displayStatus === 'AWAITING_FINAL_PAYMENT' ? 'bg-blue-100 text-blue-700 border-blue-200'
              : displayStatus === 'IN_PROGRESS' ? 'bg-yellow-100 text-yellow-700 border-yellow-200'
              : 'bg-purple-100 text-purple-700 border-purple-200';
            return (
              <div key={project.id}
                onClick={() => {
                  if (!project.advancePaid) return;
                  setProjectId(project.id);
                  setShowProjects(false);
                  window.history.pushState({}, '', `?projectId=${project.id}`);
                }}
                className="group cursor-pointer relative bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-all duration-200"
              >
                {!project.advancePaid && (
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 backdrop-blur-md bg-red-500/10 border border-red-400/30 z-10 flex flex-col items-center justify-center gap-3">
                    <span className="text-sm font-semibold text-red-600">Payment Required</span>
                    <button onClick={(e) => { e.stopPropagation(); window.location.href = '/client/account'; }}
                      className="px-4 py-2 text-sm font-semibold rounded-md bg-red-600 hover:bg-red-700 text-white">
                      Go to Payment
                    </button>
                  </div>
                )}
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2 flex-1">{project.title}</h3>
                  <div className="ml-2 flex flex-col items-end gap-1">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border whitespace-nowrap ${statusColor}`}>{displayStatus}</span>
                    <CoWorkerBadge show={project.isCoWorker} />
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">{project.description || 'No summary available'}</p>
                <div className="flex items-center gap-1 text-sm text-gray-500 mb-3 dark:text-slate-400">
                  <Calendar size={16} />
                  <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="mb-3">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-1 dark:text-slate-400">
                    <span>Progress</span>
                    <span className="font-semibold">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, Math.max(0, project.progress))}%` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
      {showCreate && <CreateProjectModal onClose={() => setShowCreate(false)} onCreated={() => setShowProjects(false)} user={user} initial={coworkerDraft ?? undefined} />}
    </div>
  );

  return (
    <ProjectAnalyticsView
      projectAnalytics={projectAnalytics}
      projectId={projectId}
      setShowProjects={setShowProjects}
      user={user}
    />
  );
};

const ClientPage = () => (
  <Suspense fallback={
    <div className="min-h-screen flex items-center justify-center">
      <Loader className="animate-spin text-blue-500" size={40} />
    </div>
  }>
    <ClientAnalyticsDashboard />
  </Suspense>
);

export default ClientPage;
