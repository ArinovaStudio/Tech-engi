'use client';
import { FileText, DollarSign, Calendar, ThumbsDownIcon, ThumbsUp } from 'lucide-react';
import { format } from 'date-fns/format';
import toast from 'react-hot-toast';
import { useState } from 'react';

const ClientOverview = ({ data, projectId, onInviteEngineer }: { data: any, projectId: any, onInviteEngineer?: () => void }) => {
  const [status, setStatus] = useState("");

  if (!data) return (
    <div className="p-6 text-center text-red-500 dark:text-red-400">No project data available</div>
  );

  const projectName = data.name || 'N/A';
  const projectBudget = data.budget || 0;
  const projectDescription = data.description || 'No description available';
  const currency = '₹';
  const startDate = data.startDate ? format(new Date(data.startDate), 'dd MMM.yyyy') : 'N/A';
  const deadline = data.deadline ? format(new Date(data.deadline), 'dd MMM.yyyy') : 'N/A';
  const daysRemaining = data.daysRemaining ?? 0;
  const projectManager = data.projectManager || 'Unassigned';
  const overallProgress = data.overallProgress ?? 0;
  const circumference = +(2 * Math.PI * 80).toFixed(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/client/statuschange", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, projectId }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Status updated");
      } else {
        toast.error(data.message || "Failed to update");
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  const isReviewStage = data?.status === "IN_REVIEW";

  return (
    <div className="dark:bg-gray-900">
      <div className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-4">
            {/* Top Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Project Name */}
              <div id="project-summary-card" className="bg-gradient-to-r from-blue-600/60 to-blue-900 rounded-2xl p-5 sm:p-6 min-h-[110px] sm:min-h-0 min-w-0 text-white relative overflow-hidden flex flex-col justify-end">
                <div className="absolute top-4 right-4 w-10 h-10 bg-gray-100/40 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="relative z-10">
                  <h2 className="text-2xl font-bold mb-1 truncate">{projectName}</h2>
                  <p className="text-blue-100 text-sm">Project Name</p>
                </div>
              </div>

              {/* Project Budget */}
              <div id="project-budget-card" className="bg-gradient-to-r from-purple-600/50 to-purple-900 rounded-2xl p-5 sm:p-6 min-h-[110px] sm:min-h-0 min-w-0 text-white relative overflow-hidden flex flex-col justify-end">
                <div className="absolute top-4 right-4 w-10 h-10 bg-gray-100/40 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div className="relative z-10">
                  <h2 className="text-2xl sm:text-3xl font-bold mb-1 break-words">{currency} {projectBudget.toLocaleString()}</h2>
                  <p className="text-purple-100 text-sm">Project Budget</p>
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Description */}
              <div id="project-description" className="p-4 sm:p-6 min-w-0 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed line-clamp-5 [overflow-wrap:anywhere]">{projectDescription}</p>
              </div>

              <div className="flex flex-col gap-4 col-span-1 min-w-0">
                <div className="flex gap-4 w-full">
                  {/* Start Date */}
                  <div id="start-date-card" className="bg-gray-100 dark:bg-gray-800 w-full min-w-0 rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-400/50 dark:border-gray-700">
                    <div className="flex flex-col items-start">
                      <span className="text-xs text-gray-600 dark:text-gray-400 mb-1">Start Date</span>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{startDate}</p>
                    </div>
                  </div>

                  {/* Deadline */}
                  <div id="deadline-card" className="bg-gray-100 dark:bg-gray-800 w-full min-w-0 rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-400/50 dark:border-gray-700">
                    <div className="flex flex-col items-start">
                      <span className="text-xs text-gray-600 dark:text-gray-400 mb-1">Deadline</span>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{deadline}</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 w-full">
                  {/* Project Engineer */}
                  <div id="engineer-card" className="bg-gray-100 dark:bg-gray-800 w-full min-w-0 rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-400/50 dark:border-gray-700">
                    <div className="flex flex-col items-start gap-1">
                      <div className="flex items-center justify-between w-full">
                        <span className="text-xs text-gray-600 dark:text-gray-400">Project Engineer</span>
                        {onInviteEngineer && (
                          <button
                            type="button"
                            onClick={onInviteEngineer}
                            className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 flex items-center gap-0.5 cursor-pointer transition-colors"
                          >
                            + Invite
                          </button>
                        )}
                      </div>
                      <p className="text-lg font-bold text-gray-900 dark:text-white truncate w-full">{projectManager}</p>
                    </div>
                  </div>

                  {/* Days Left */}
                  <div id="days-left-card" className="bg-gray-100 dark:bg-gray-800 shrink-0 rounded-2xl p-4 sm:p-5 shadow-sm border border-gray-400/50 dark:border-gray-700">
                    <div className="flex flex-col items-start gap-1">
                      <span className="text-xs text-gray-600 dark:text-gray-400">Days Left</span>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">
                        {daysRemaining > 0 ? daysRemaining : 'Completed'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — Progress Circle */}
          <div className="lg:col-span-4">
            <div id="overall-progress" className="bg-gray-100 dark:bg-gray-800 h-full rounded-2xl p-6 shadow-sm border dark:border-gray-700 flex flex-col items-center justify-center">
              <h3 className="font-bold text-gray-900 dark:text-white mb-8">Overall Progress</h3>
              <div className="relative w-48 h-48">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="80" fill="none" stroke="#e5e7eb" className="dark:stroke-gray-600" strokeWidth="20" />
                  <circle
                    cx="100" cy="100" r="80" fill="none" stroke="#3b82f6" strokeWidth="20"
                    strokeDasharray={`${(overallProgress / 100) * circumference} ${circumference}`}
                    strokeLinecap="round" className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl font-bold text-gray-900 dark:text-white">{overallProgress}%</span>
                </div>
              </div>
              <div id="progress-feedback" className="flex items-center justify-between gap-8 mt-3">
                {/* THUMBS UP */}
                <button
                  disabled={!isReviewStage}
                  onClick={() => {
                    setStatus("AWAITING_FINAL_PAYMENT");
                    handleSubmit(new Event("submit") as any);
                  }}
                  className={`relative group ${isReviewStage ? "cursor-pointer" : "cursor-not-allowed opacity-50"}`}
                >
                  <ThumbsUp className="text-green-500 hover:text-green-600 transition" />
                  {isReviewStage && (
                    <div className="absolute bottom-full mb-2 hidden group-hover:block bg-black text-white text-xs px-2 py-1 rounded-md whitespace-nowrap">
                      Satisfied
                    </div>
                  )}
                </button>

                {/* THUMBS DOWN */}
                <button
                  disabled={!isReviewStage}
                  onClick={() => {
                    setStatus("IN_PROGRESS");
                    handleSubmit(new Event("submit") as any);
                  }}
                  className={`relative group ${isReviewStage ? "cursor-pointer" : "cursor-not-allowed opacity-50"}`}
                >
                  <ThumbsDownIcon className="text-red-500 hover:text-red-600 transition" />
                  {isReviewStage && (
                    <div className="absolute bottom-full mb-2 hidden group-hover:block bg-black text-white text-xs px-2 py-1 rounded-md whitespace-nowrap">
                      There are some bugs
                    </div>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientOverview;
