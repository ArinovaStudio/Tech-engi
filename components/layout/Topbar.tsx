"use client";

import { Bell, Sun, Moon, Menu } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/components/ThemeProvider";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Topbar({ onMenuClick }: { onMenuClick?: () => void } = {}) {
  const { user, role, isLoading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();
  const [projects, setProjects] = useState<any[]>([]);
  const [open, setOpen] = useState(false);

  // FETCH PROJECTS
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("/api/client/filter/projects");
        const data = await res.json();
        setProjects(data.projects || []);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProjects();
  }, []);

  const getInitials = (name?: string | null) => {
    if (!name) return "U";
    const parts = name.split(" ").filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const formatRole = (r?: string | null) => {
    if (!r) return "Guest";
    return r.charAt(0).toUpperCase() + r.slice(1).toLowerCase();
  };

  return (
    <header className="h-17 bg-card border-b border-[var(--border)] flex items-center px-3 sm:px-6 gap-2 sm:gap-4 shrink-0 relative transition-colors duration-300">
      {/* MOBILE MENU */}
      {onMenuClick && (
        <button
          onClick={onMenuClick}
          aria-label="Open menu"
          className="md:hidden w-10 h-10 -ml-1 flex items-center justify-center rounded-lg text-gray-500 dark:text-slate-300 hover:bg-[#fff4e6] dark:hover:bg-[#2c1e11] hover:text-[#FFAE58] transition-all"
        >
          <Menu size={22} />
        </button>
      )}

      <div className="flex-1" />

      {/* THEME TOGGLE */}
      <button
        onClick={toggleTheme}
        className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center text-gray-400 dark:text-slate-300 hover:bg-[#fff4e6] dark:hover:bg-[#2c1e11] hover:text-[#FFAE58] transition-all"
        title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
      >
        {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
      </button>

      {/* NOTIFICATION */}
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="w-10 h-10 sm:w-9 sm:h-9 flex items-center justify-center text-gray-400 dark:text-slate-400 hover:bg-[#fff4e6] dark:hover:bg-[#2c1e11] hover:text-[#FFAE58] transition-all relative"
        >
          <Bell size={18} />

          {/* COUNT BADGE */}
          {projects.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] min-w-[16px] h-[16px] flex items-center justify-center rounded-full px-1">
              {projects.length}
            </span>
          )}
        </button>

        {/* DROPDOWN */}
        {open && (
          <div className="fixed left-3 right-3 top-[4.5rem] sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-80 bg-card border border-[var(--border)] rounded-xl shadow-lg z-50 text-[var(--text-primary)]">

            <div className="p-3 border-b border-[var(--border)] text-sm font-semibold">
              Projects ({projects.length})
            </div>

            <div className="max-h-80 overflow-y-auto">
              {projects.length === 0 ? (
                <p className="p-3 text-sm text-[var(--text-muted)]">
                  No projects found
                </p>
              ) : (
                projects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => {
                      window.location.href = `/client?projectId=${project.id}`;
                    }}
                    className="w-full text-left p-3 hover:bg-gray-50 dark:hover:bg-slate-800/50 border-b border-[var(--border)] last:border-b-0 transition"
                  >
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {project.title}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      Status: {project.status}
                    </p>
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* USER */}
      <button className="flex items-center gap-2.5 pl-2 sm:pl-3 border-l border-[var(--border)]">
        <div className="w-8 h-8 bg-[#FFAE58] flex items-center justify-center">
          <span className="text-white text-xs font-bold font-id">
            {isLoading ? "..." : getInitials(user?.name)}
          </span>
        </div>

        <div className="text-left hidden sm:block">
          {isLoading ? (
            <>
              <div className="w-20 h-3 bg-gray-200 dark:bg-slate-800 animate-pulse rounded mb-1" />
              <div className="w-12 h-2.5 bg-gray-200 dark:bg-slate-800 animate-pulse rounded" />
            </>
          ) : (
            <>
              <p className="text-xs font-bold text-[var(--text-primary)]">
                {user?.name || "User"}
              </p>
              <p className="text-[10px] text-[var(--text-muted)]">
                {formatRole(role)}
              </p>
            </>
          )}
        </div>
      </button>
    </header>
  );
}