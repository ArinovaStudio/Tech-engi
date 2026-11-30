"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import DashboardShell from "@/components/layout/DashboardShell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CoWorkerBadge } from "@/components/project/ProjectUI";
import { Users, CheckCircle2, XCircle, Clock3, ArrowLeft, FolderSearch, ArrowRight, SlidersHorizontal, } from "lucide-react";

export default function ProjectDetailsPage() {
  const { projectId } = useParams();
  const router = useRouter();
  const [project, setProject] = useState<any>(null);
  const [invitations, setInvitations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("ALL_USERS");
  const [engineers, setEngineers] = useState<any[]>([]);
  const [sendingLoader, setSendingLoader] = useState<string | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<any>([]);
  const [aiLoading, setAiLoading] = useState(true);
  const [aiError, setAiError] = useState<string | null>(null);
  const [engineersLoaded, setEngineersLoaded] = useState(false);
  const [dots, setDots] = useState("");
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  // Phones show one column at a time (tabs); md and up show the full board.
  const [mobileColumn, setMobileColumn] = useState("ALL_USERS");
  const hasRunAi = useRef(false);
  const [inviting, setInviting] = useState(false)
  const [filters, setFilters] = useState({
    experiences: [] as string[],
    skills: [] as string[],
    qualifications: [] as string[],
    aiOnly: false,
  });
  const [draggedItem, setDraggedItem] =
    useState<any | null>(null);

  const columns = [
    {
      id: "ALL_USERS",
      title: "All Users",
      icon: Users,
      color: "blue",
    },
    {
      id: "WAITING",
      title: "Waiting",
      icon: Clock3,
      color: "yellow",
    },
    {
      id: "REJECTED",
      title: "Rejected",
      icon: XCircle,
      color: "red",
    },
    {
      id: "APPROVED",
      title: "Approved",
      icon: CheckCircle2,
      color: "green",
    },


  ];

  // const getInvitationsByStatus = (status: string) => {
  //   if (status === "ALL_USERS") {
  //     return invitations;
  //   }

  //   if (status === "APPROVED") {
  //     return invitations.filter(
  //       (inv) => inv.status === "ACCEPTED"
  //     );
  //   }

  //   if (status === "REJECTED") {
  //     return invitations.filter(
  //       (inv) =>
  //         inv.status === "REJECTED" ||
  //         inv.status === "ADMIN_REJECTED"
  //     );
  //   }

  //   if (status === "WAITING") {
  //     return invitations.filter(
  //       (inv) =>
  //         inv.status === "PENDING_ADMIN" ||
  //         inv.status === "SENT"
  //     );
  //   }

  //   return [];
  // };

  const getInvitationsByStatus = (status: string) => {
    const validInvitations = invitations.filter(
      (inv) => inv.engineerId && inv.engineer
    );

    if (status === "ALL_USERS") {
      return validInvitations;
    }

    if (status === "APPROVED") {
      return validInvitations.filter(
        (inv) => inv.status === "ACCEPTED"
      );
    }

    if (status === "REJECTED") {
      return validInvitations.filter(
        (inv) =>
          inv.status === "REJECTED" ||
          inv.status === "ADMIN_REJECTED"
      );
    }

    if (status === "WAITING") {
      return validInvitations.filter(
        (inv) =>
          inv.status === "PENDING_ADMIN" ||
          inv.status === "SENT"
      );
    }

    return [];
  };

  const getColumnCount = (columnId: string) =>
    columnId === "ALL_USERS"
      ? engineers.filter(
          (engineer) =>
            engineer.engineerProfile &&
            !invitations.some((inv) => inv.engineerId === engineer.engineerProfile.id)
        ).length
      : getInvitationsByStatus(columnId).length;

  const prevStatuses = useRef<Record<string, string> | null>(null);

  const fetchData = async () => {
    try {
      const res = await fetch(`/api/admin/project/${projectId}/invitations`);
      const json = await res.json();

      setProject(json.project);

      const next: any[] = json.invitations || [];

      // Notify the admin when an engineer responds to an invitation
      if (prevStatuses.current) {
        for (const inv of next) {
          const before = prevStatuses.current[inv.id];
          const name = inv.engineer?.user?.name || "The engineer";
          if (before === "SENT" && inv.status === "ACCEPTED") {
            toast.success(`${name} accepted the invitation. The project is now assigned.`);
          } else if (before === "SENT" && inv.status === "REJECTED") {
            toast.error(`${name} rejected the invitation.`);
          } else if (before === "SENT" && inv.status === "EXPIRED") {
            toast(`${name}'s invitation expired.`);
          }
        }
      }
      prevStatuses.current = Object.fromEntries(next.map((i) => [i.id, i.status]));

      setInvitations(next);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchEngineers = async () => {
    try {
      const res = await fetch("/api/users");

      const json = await res.json();

      setEngineers(json.engineers || []);
    } catch (err) {
      console.error(err);
    } finally {
      setEngineersLoaded(true);
    }
  };

  const handleDragStart = (
    type: "ENGINEER" | "INVITATION",
    data: any,
    fromColumn: string
  ) => {
    setDraggedItem({
      type,
      data,
      fromColumn,
    });
  };

  const handleDragOver = (
    e: React.DragEvent
  ) => {
    e.preventDefault();
  };

  const handleSendInvitation = async (engineerId: string) => {
    try {
      setSendingLoader(engineerId);
      await fetch("/api/admin/invitations", {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          projectId,
          engineerId,
        }),
      }
      );

      fetchData();
    } catch (error) {
      console.error(error);
    } finally {
      setSendingLoader(null);
    }
  };

  const handleAction = async (
    invitationId: string,
    action: "APPROVE" | "REJECT"
  ) => {
    try {
      await fetch(`/api/admin/invitations/${invitationId}`, {
        method: "PATCH",
        body: JSON.stringify({ action }),
      });

      fetchData(); // refresh
    } catch (err) {
      console.error(err);
    }
  };

  // const handleDrop = async (
  //   newColumn: string
  // ) => {
  //   if (!draggedItem) return;

  //   const {
  //     type,
  //     data,
  //     fromColumn,
  //   } = draggedItem;
  //   console.log(fromColumn);
  //   console.log(newColumn);
  //   try {

  //     /*
  //     =====================================
  //     ENGINEER
  //     =====================================
  //     */

  //     if (type === "ENGINEER") {

  //       // ALL_USERS -> WAITING
  //       // ALL_USERS -> APPROVED
  //       // ALL_USERS -> REJECTED

  //       if (
  //         newColumn === "ALL_USERS"
  //       ) {
  //         return;
  //       }

  //       let status = "SENT";

  //       if (
  //         newColumn === "APPROVED"
  //       ) {
  //         status = "ACCEPTED";
  //       }

  //       if (
  //         newColumn === "REJECTED"
  //       ) {
  //         status = "REJECTED";
  //       }

  //       await fetch(
  //         "/api/admin/invitations",
  //         {
  //           method: "POST",

  //           headers: {
  //             "Content-Type":
  //               "application/json",
  //           },

  //           body: JSON.stringify({
  //             projectId,

  //             engineerId:
  //               data.engineerProfile.id,

  //             status,
  //           }),
  //         }
  //       );

  //       fetchData();
  //     }

  //     /*
  //     =====================================
  //     INVITATION
  //     =====================================
  //     */

  //     if (
  //       type === "INVITATION"
  //     ) {

  //       // WAITING -> ANYWHERE DISABLED
  //       if (
  //         fromColumn === "WAITING"
  //       ) {
  //         return;
  //       }

  //       // APPROVED -> ANYWHERE DISABLED
  //       if (
  //         fromColumn === "APPROVED"
  //       ) {
  //         return;
  //       }

  //       // REJECTED RULES
  //       if (
  //         fromColumn === "REJECTED"
  //       ) {

  //         // ONLY REJECTED -> WAITING
  //         if (
  //           newColumn !== "WAITING"
  //         ) {
  //           return;
  //         }
  //         console.log(data.id, "called from patch");

  //         const res = await fetch(
  //           `/api/admin/invitations/`,
  //           {
  //             method: "PATCH",

  //             headers: {
  //               "Content-Type":
  //                 "application/json",
  //             },

  //             body: JSON.stringify({
  //               status: "SENT",
  //               id: data.id
  //             }),
  //           }
  //         );
  //         console.log(res, "response in patch");

  //         fetchData();

  //         return;
  //       }
  //     }
  //   } catch (error) {
  //     console.error(error);
  //   }

  //   setDraggedItem(null);
  // };

  const handleDrop = async (newColumn: string) => {

    if (!draggedItem) return;

    const {
      type,
      data,
      fromColumn,
    } = draggedItem;

    // console.log(fromColumn);
    // console.log(newColumn);

    try {
      setInviting(true)
      /*
      =====================================
      ENGINEER
      =====================================
      */

      if (type === "ENGINEER") {

        // ALL_USERS -> WAITING
        // ALL_USERS -> APPROVED
        // ALL_USERS -> REJECTED
        // APPROVED already has someone
        // console.log(getInvitationsByStatus, "getInvitationsByStatus", getInvitationsByStatus("APPROVED"), "approved invitations");
        if (newColumn === "APPROVED" && getInvitationsByStatus("APPROVED").length > 0) {
          setDraggedItem(null);
          return;
        }

        if (
          newColumn === "ALL_USERS"
        ) {
          return;
        }

        let status = "SENT";

        if (
          newColumn === "APPROVED"
        ) {
          status = "ACCEPTED";
        }

        if (
          newColumn === "REJECTED"
        ) {
          status = "REJECTED";
        }

        await fetch(
          "/api/admin/invitations",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              projectId,

              engineerId:
                data.engineerProfile.id,

              status,
            }),
          }
        );

        fetchData();
      }

      /*
      =====================================
      INVITATION
      =====================================
      */

      if (
        type === "INVITATION"
      ) {

        /*
        =====================================
        MOVE BACK TO ALL USERS
        =====================================
        */

        if (
          newColumn === "ALL_USERS"
        ) {

          await fetch(
            `/api/admin/invitations`,
            {
              method: "DELETE",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                id: data.id,
              }),
            }
          );
          fetchData();

          return;
        }

        /*
        =====================================
        WAITING RULES
        =====================================
        */

        if (
          fromColumn === "WAITING"
        ) {
          return;
        }

        /*
        =====================================
        APPROVED RULES
        =====================================
        */

        if (
          fromColumn === "APPROVED"
        ) {
          return;
        }

        /*
        =====================================
        REJECTED RULES
        =====================================
        */

        if (
          fromColumn === "REJECTED"
        ) {

          // ONLY REJECTED -> WAITING

          if (
            newColumn !== "WAITING"
          ) {
            return;
          }

          // console.log(
          //   data.id,
          //   "called from patch"
          // );

          const res = await fetch(
            `/api/admin/invitations/`,
            {
              method: "PATCH",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                status: "SENT",
                id: data.id,
              }),
            }
          );

          // console.log(
          //   res,
          //   "response in patch"
          // );

          fetchData();

          return;
        }
      }

    } catch (error) {
      console.error(error);

    } finally {
      setInviting(false)
    }

    setDraggedItem(null);
  };

  const filteredEngineers = engineers.filter((engineer) => engineer.engineerProfile !== null);
  // console.log(filteredEngineers, "filtered engineers");

  useEffect(() => {
    fetchData();
    fetchEngineers();

    // poll so the admin sees engineer responses without reloading
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!projectId) return;

    if (!engineersLoaded) return;

    if (hasRunAi.current) return;

    hasRunAi.current = true;

    automation();
  }, [projectId, engineersLoaded]);

  useEffect(() => {
    if (!aiLoading) return;

    const interval = setInterval(() => {
      setDots((prev) => {
        if (prev.length >= 3) return "";
        return prev + ".";
      });
    }, 500);

    return () => clearInterval(interval);
  }, [aiLoading]);

  const aiSuggestionIds = new Set(
    aiSuggestions.map(
      (engineer: any) => engineer.id
    )
  );

  const aiIds = new Set(aiSuggestions.map((e: any) => e.id));

const remainingEngineers = engineers

  const allUsers = [
    ...aiSuggestions,
    ...remainingEngineers,
  ];

  // const filteredUsers = allUsers.filter((engineer) => {
  //   const query = search.toLowerCase().trim();

  //   if (!query) return true;

  //   const skills =
  //     engineer?.engineerProfile?.skills ||
  //     engineer?.skills ||
  //     [];

  //   const experience =
  //     engineer?.engineerProfile?.yearsOfExperienceNumber ||
  //     engineer?.yearsOfExperience ||
  //     0;

  //   const qualification =
  //     engineer?.engineerProfile?.qualification ||
  //     engineer?.qualification ||
  //     "";

  //   return (
  //     engineer?.name
  //       ?.toLowerCase()
  //       .includes(query) ||

  //     engineer?.email
  //       ?.toLowerCase()
  //       .includes(query) ||

  //     qualification
  //       ?.toLowerCase()
  //       .includes(query) ||

  //     String(experience).includes(query) ||

  //     skills.some((skill: string) =>
  //       skill.toLowerCase().includes(query)
  //     )
  //   );
  // });

  const availableSkills = [
    ...new Set(
      engineers.flatMap(
        (e) => e?.engineerProfile?.skills || []
      )
    ),
  ];

  const filteredUsers = allUsers.filter((engineer) => {
   const profile = engineer?.engineerProfile || engineer;

    if (!profile) return false;

    const query = search.toLowerCase().trim();

    const skills = profile?.skills || [];
    const experience =
      profile?.yearsOfExperienceNumber ??
      engineer?.yearsOfExperience ??
      0;

    const qualification =
      profile?.qualification ||
      engineer?.qualification ||
      "";

    /*
    ==========================
    SEARCH FILTER
    ==========================
    */

    const matchesSearch =
      !query ||
      engineer?.name
        ?.toLowerCase()
        .includes(query) ||

      engineer?.email
        ?.toLowerCase()
        .includes(query) ||

      qualification
        ?.toLowerCase()
        .includes(query) ||

      String(experience).includes(query) ||

      skills.some((skill: string) =>
        skill.toLowerCase().includes(query)
      );

    if (!matchesSearch) return false;

    /*
    ==========================
    AI FILTER
    ==========================
    */

    if (
      filters.aiOnly &&
      !aiSuggestionIds.has(engineer.id)
    ) {
      return false;
    }

    /*
    ==========================
    EXPERIENCE FILTER
    ==========================
    */

    if (filters.experiences.length > 0) {
      const matchesExperience =
        filters.experiences.some((range) => {
          switch (range) {
            case "0-2":
              return experience >= 0 && experience <= 2;

            case "2-5":
              return experience > 2 && experience <= 5;

            case "5-10":
              return experience > 5 && experience <= 10;

            case "10+":
              return experience > 10;

            default:
              return false;
          }
        });

      if (!matchesExperience) {
        return false;
      }
    }

    /*
    ==========================
    SKILLS FILTER
    ==========================
    */

    if (filters.skills.length > 0) {
      const matchesSkill =
        filters.skills.some((selectedSkill) =>
          skills.some(
            (skill: string) =>
              skill.toLowerCase() ===
              selectedSkill.toLowerCase()
          )
        );

      if (!matchesSkill) {
        return false;
      }
    }

    /*
    ==========================
    QUALIFICATION FILTER
    ==========================
    */

    if (filters.qualifications.length > 0) {
      const matchesQualification =
        filters.qualifications.some(
          (q) =>
            q.toLowerCase() ===
            qualification.toLowerCase()
        );

      if (!matchesQualification) {
        return false;
      }
    }

    return true;
  });

  const automation = async () => {
    try {
      setAiLoading(true);
      setAiError(null);

      const eligibleEngineers = engineers.filter(
        (engineer) =>
          engineer.engineerProfile !== null &&
          engineer?.isSuspended === false
      );

      if (eligibleEngineers.length === 0) {
        setAiSuggestions([]);
        setAiError("No active engineers with a profile are available to match.");
        return;
      }

      const res = await fetch(`/api/admin/project-matcher`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectId,
          engineers: eligibleEngineers,
        }),
      });
      const json = await res.json();

      setAiSuggestions(json.aiSuggestions || []);

      if (!res.ok || json.success === false) {
        setAiError(json.message || "Unknown error");
      }
    } catch (error) {
      console.error(error);
      setAiSuggestions([]);
      setAiError("Could not reach the matching service.");
    } finally {
      setAiLoading(false);
    }
  };

  const clearFilters = () => {
    setFilters({
      experiences: [],
      skills: [],
      qualifications: [],
      aiOnly: false,
    });

    setSearch("");
  };

const sortedUsers = [...filteredUsers].sort((a, b) => {
  const aAI = aiSuggestions.findIndex((x: any) => x.id === a.id);
  const bAI = aiSuggestions.findIndex((x: any) => x.id === b.id);

  const aRank = aAI === -1 ? 999 : aAI;
  const bRank = bAI === -1 ? 999 : bAI;

  return aRank - bRank;
});

  if (loading) {
    return (
      <div className="h-screen w-full bg-[var(--bg)] p-6">

        {/* TOP NAV SKELETON */}
        <div className="flex items-center justify-between mb-6 bg-white border border-[var(--border)] rounded-2xl p-4 animate-pulse dark:bg-card">

          <div className="h-11 w-28 rounded-xl bg-gray-200 dark:bg-slate-800" />

          <div className="flex flex-col items-center gap-2">
            <div className="h-6 w-48 rounded-lg bg-gray-200 dark:bg-slate-800" />
            <div className="h-4 w-36 rounded-lg bg-gray-100 dark:bg-slate-800" />
          </div>

          <div className="w-28" />
        </div>

        {/* BOARD */}
        <div className="grid grid-cols-4 gap-6 h-[calc(100vh-140px)]">

          {[1, 2, 3, 4].map((col) => (
            <div
              key={col}
              className=" rounded-3xl border border-[var(--border)] bg-white p-4 flex flex-col animate-pulse  dark:bg-card"
            >

              {/* COLUMN HEADER */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-200 dark:bg-slate-800" />
                  <div className="h-5 w-24 rounded-lg bg-gray-200 dark:bg-slate-800" />
                </div>

                <div className="h-5 w-6 rounded bg-gray-200 dark:bg-slate-800" />
              </div>

              {/* CARDS */}
              <div className="space-y-4">

                {[1, 2, 3, 4].map((card) => (
                  <div
                    key={card}
                    className=" rounded-2xl border border-gray-100 p-4 bg-[#fafafa]  dark:border-slate-800"
                  >

                    <div className="flex items-center gap-3">

                      <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-slate-800" />

                      <div className="flex-1">
                        <div className="h-5 w-32 rounded bg-gray-200 mb-2 dark:bg-slate-800" />
                        <div className="h-4 w-20 rounded bg-gray-100 dark:bg-slate-800" />
                      </div>

                    </div>

                    <div className="flex gap-2 mt-4">
                      <div className="h-7 w-24 rounded-full bg-gray-100 dark:bg-slate-800" />
                      <div className="h-7 w-20 rounded-full bg-gray-100 dark:bg-slate-800" />
                    </div>

                  </div>
                ))}

              </div>
            </div>
          ))}

        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[var(--bg)] p-6">

        <div
          className="w-full max-w-md bg-white border border-[var(--border)] rounded-3xl shadow-sm p-8 text-center dark:bg-card">

          {/* ICON */}
          <div
            className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center bg-red-50 border border-red-100 mb-6">
            <FolderSearch className="w-10 h-10 text-red-500" />
          </div>

          {/* TITLE */}
          <h1
            className="text-2xl font-semibold tracking-tight"
            style={{
              color: "var(--text-primary)",
            }}
          >
            Project Not Found
          </h1>

          {/* DESCRIPTION */}
          <p
            className="text-sm leading-6 mt-3"
            style={{
              color: "var(--text-muted)",
            }}
          >
            The project you are trying to access
            does not exist or may have been removed.
          </p>

          {/* ACTIONS */}
          <div className="flex items-center justify-center gap-3 mt-8">

            <button
              onClick={() => router.back()}
              className="h-11 px-5 rounded-xl border border-[var(--border)] bg-white hover:bg-gray-50 transition-all text-sm font-medium dark:bg-card"
              style={{
                color: "var(--text-primary)",
              }}
            >
              Go Back
            </button>

            <button
              onClick={() => router.push('/admin/projects')}
              className="h-11 px-5 rounded-xl bg-black hover:opacity-90 transition-all text-sm font-medium text-white">
              View Projects
            </button>

          </div>
        </div>
      </div>
    );
  }

  return (
    // <DashboardShell>
    //   <div className="p-6 space-y-6">

    //     {/* PROJECT */}
    //     <Card>
    //       <CardHeader>
    //         <CardTitle>Project</CardTitle>
    //       </CardHeader>
    //       <CardContent>
    //         <h2 className="text-xl font-bold">{project.title}</h2>
    //         <p className="text-muted-foreground">{project.description}</p>

    //         <div className="flex gap-3 mt-3">
    //           <Badge>{project.status}</Badge>
    //           <Badge variant="outline">₹{project.budget}</Badge>
    //         </div>
    //       </CardContent>
    //     </Card>

    //     {/* INVITATIONS */}
    //     <Card>
    //       <CardHeader>
    //         <CardTitle>Invited Engineers</CardTitle>
    //       </CardHeader>

    //       <CardContent className="space-y-3">
    //         {invitations.length === 0 ? (
    //           <p className="text-sm text-muted-foreground">
    //             No invitations yet
    //           </p>
    //         ) : (
    //           invitations.map((inv) => (
    //             <div
    //               key={inv.id}
    //               className="flex justify-between items-center border p-3 rounded-lg"
    //             >
    //               <div>
    //                 <p className="font-medium">
    //                   {inv.engineer.user.name}
    //                 </p>
    //                 <p className="text-sm text-muted-foreground">
    //                   {inv.engineer.user.email}
    //                 </p>
    //               </div>

    //               <div className="flex items-center gap-3">
    //                 <Badge>{inv.status}</Badge>

    //                 {inv.status === "PENDING_ADMIN" && (
    //                   <>
    //                     <Button
    //                       size="sm"
    //                       onClick={() =>
    //                         handleAction(inv.id, "APPROVE")
    //                       }
    //                     >
    //                       Approve
    //                     </Button>

    //                     <Button
    //                       size="sm"
    //                       variant="destructive"
    //                       onClick={() =>
    //                         handleAction(inv.id, "REJECT")
    //                       }
    //                     >
    //                       Reject
    //                     </Button>
    //                   </>
    //                 )}
    //               </div>
    //             </div>
    //           ))
    //         )}
    //       </CardContent>
    //     </Card>

    //   </div>
    // </DashboardShell>

    <div className="p-3 sm:p-6 h-full overflow-hidden">
      <div className=" relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[#f7f5f5] dark:bg-card rounded-2xl p-4 md:p-5">

        {/* PAGE TITLE */}
        <div className="flex flex-col min-w-0">

          <div className="flex items-center gap-2 flex-wrap">
            <h1
              className="text-xl sm:text-2xl font-semibold tracking-tight break-words"
              style={{
                color: "var(--text-primary)",
              }}
            >
              {project.title}
            </h1>
            <CoWorkerBadge show={project.isCoWorker} />
          </div>

          <p
            className="text-sm mt-1 leading-relaxed"
            style={{
              color: "var(--text-muted)",
            }}
          >
            Manage engineers and invitations
          </p>

        </div>

        {inviting && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-3 rounded-2xl bg-white px-6 py-5 shadow-xl dark:bg-card">
              {/* Spinner */}
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-red-600 dark:border-slate-800" />

              {/* Text */}
              <p className="text-sm font-medium text-gray-700 dark:text-slate-300">
                Updating invitation...
              </p>

              <p className="text-xs text-gray-400 dark:text-slate-500">
                Please wait while we process changes
              </p>
            </div>
          </div>
        )}

        {/* BACK BUTTON */}
        <div className="flex flex-wrap sm:flex-nowrap gap-3 sm:gap-5 items-center w-full sm:w-auto min-w-0">
          <div className="flex items-center gap-2 flex-1 w-full sm:w-auto min-w-0">
            <div className="w-full min-w-0 max-w-md">

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search by name, skill, experience..."
                className=" w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm outline-none focus:ring-2 focus:ring-cyan-500 dark:border-slate-800 dark:bg-card" />

            </div>

            <div className="flex gap-3 shrink-0">

              <button
                onClick={() => setShowFilters(true)}
                className=" h-11 px-4 rounded-xl border bg-white flex items-center gap-2 dark:bg-card dark:border-slate-700">
                <SlidersHorizontal size={16} />
                Filters

                {(filters.skills.length +
                  filters.experiences.length +
                  filters.qualifications.length) > 0 && (
                    <span className=" h-5 min-w-5 px-1 rounded-full bg-cyan-500 text-white text-[10px] flex items-center justify-center">
                      {filters.skills.length +
                        filters.experiences.length +
                        filters.qualifications.length}
                    </span>
                  )}
              </button>

            </div>
          </div>
          <div
            className="flex sm:block w-full sm:w-auto"
          >
            <button
              onClick={() => router.back()}
              className="flex items-center justify-center cursor-pointer gap-2 w-full sm:w-auto px-4 h-11 rounded-xl border border-[var(--border)] bg-white hover:bg-gray-50 transition-all shadow-sm text-sm font-medium dark:bg-card"
              style={{
                color: "var(--text-primary)",
              }}
            >

              <span>
                Back
              </span>

              <ArrowRight className="w-4 h-4 shrink-0" />

            </button>
          </div>
        </div>
      </div>
      {/* MOBILE COLUMN TABS */}
      <div className="md:hidden grid grid-cols-4 gap-2 mt-2" role="tablist" aria-label="Invitation columns">
        {columns.map((column) => (
          <button
            key={column.id}
            type="button"
            role="tab"
            aria-selected={mobileColumn === column.id}
            onClick={() => setMobileColumn(column.id)}
            className={`flex flex-col items-center gap-1 rounded-xl border px-1 py-2 text-[11px] font-semibold transition-colors ${
              mobileColumn === column.id
                ? "border-[var(--primary)] bg-white dark:bg-card"
                : "border-[var(--border)] bg-[#f7f5f5] dark:bg-[var(--bg)]"
            }`}
            style={{ color: "var(--text-primary)" }}
          >
            <column.icon className="w-4 h-4" />
            <span className="truncate max-w-full">{column.title}</span>
            <span className="text-[10px] font-medium" style={{ color: "var(--text-muted)" }}>
              {getColumnCount(column.id)}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 h-[calc(100dvh-16rem)] md:h-screen mt-2 p-2 sm:p-4 bg-[#f8f6f6] dark:bg-[var(--bg)] rounded-2xl">
        {columns.map((column) => (
          <div
            key={column.id}
            className={`${mobileColumn === column.id ? "flex" : "hidden"} md:flex flex-col h-full min-w-0 overflow-hidden`}
          >
            {/* HEADER (phones use the tabs above) */}
            <div className="hidden md:flex sticky top-0 z-10 items-center justify-between rounded-xl mb-4 p-3 bg-white border-b border-[var(--border)] dark:bg-card">
              <div className="flex items-center gap-2">
                <div
                  className={`
                p-2
                rounded-lg
                ${column.color === "blue"
                      ? "bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"
                      : column.color === "green"
                        ? "bg-green-50 text-green-600 dark:bg-green-950/50 dark:text-green-400"
                        : column.color === "red"
                          ? "bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400"
                          : "bg-yellow-50 text-yellow-600 dark:bg-yellow-950/50 dark:text-yellow-400"
                    }
              `}
                >
                  <column.icon className="w-5 h-5" />
                </div>

                <h2
                  className="font-semibold text-base"
                  style={{
                    color: "var(--text-primary)",
                  }}
                >
                  {column.title}
                </h2>
              </div>

              <span
                className="text-sm font-medium mr-2"
                style={{
                  color: "var(--text-muted)",
                }}
              >
                {column.id === "ALL_USERS"
                  ? engineers
                    .filter(
                      (engineer) => engineer.engineerProfile
                    )
                    .filter((engineer) => {
                      const alreadyInvited =
                        invitations.some(
                          (invitation) =>
                            invitation.engineerId ===
                            engineer.engineerProfile.id
                        );

                      return !alreadyInvited;
                    }).length
                  : getInvitationsByStatus(column.id).length}
              </span>
            </div>

            <div
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(column.id)}
              className={`flex-1 h-full min-h-0 rounded-2xl border-2 border-dashed border-[var(--border)] bg-[var(--bg)] p-2 transition-colors overflow-y-auto
                ${draggedItem
                  ? "bg-white/60 dark:bg-slate-900/40"
                  : ""
                }
            `}
            >
              {column.id === "ALL_USERS" && (
                <>
                  {aiLoading && (
                    <div className="mb-4 rounded-2xl border border-cyan-200 bg-cyan-50 p-4 dark:border-cyan-800/60 dark:bg-cyan-950/40">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-cyan-500 animate-pulse" />
                        <h3 className="font-semibold text-cyan-700 dark:text-cyan-300">
                          AI is finding the best engineers{dots}
                        </h3>
                      </div>
                    </div>
                  )}

                  {!aiLoading && aiError && (
                    <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-800/60 dark:bg-amber-950/40">
                      <p className="text-sm font-semibold text-amber-700 dark:text-amber-300">
                        AI matching unavailable: {aiError}
                      </p>
                    </div>
                  )}

                  {sortedUsers
                    .filter((engineer) => {
                      const alreadyInvited = invitations.some(
                        (invitation) =>
                          invitation.engineerId ===
                          engineer?.engineerProfile?.id
                      );

                      return !alreadyInvited;
                    }).filter(
                      (engineer) =>engineer?.isSuspended === false && engineer?.engineerProfile
                    )
                    .map((engineer) => {
                      const isAiRecommended =
                        aiSuggestionIds.has(engineer.id);
                      const getExperienceNumber = (
                        level?: string
                      ) => {
                        switch (level) {
                          case "FRESHER":
                            return "0-1";

                          case "ONE_TO_TWO_YEARS":
                            return "1-2";

                          case "THREE_TO_FIVE_YEARS":
                            return "3-5";

                          case "FIVE_TO_EIGHT_YEARS":
                            return "5-8";

                          case "EIGHT_PLUS_YEARS":
                            return "8+";

                          default:
                            return 0;
                        }
                      };

                      const experience = getExperienceNumber(
                        engineer?.engineerProfile?.yearsOfExperience
                      );
                      return (
                        <div
                          key={engineer.id}
                          draggable
                          onDragStart={() =>
                            handleDragStart(
                              "ENGINEER",
                              engineer,
                              "ALL_USERS"
                            )
                          }
                          onDragEnd={() => setDraggedItem(null)}
                          className="bg-white border border-[var(--border)] rounded-2xl p-4 mb-3 cursor-grab active:cursor-grabbing transition-all hover:shadow-sm dark:bg-card"
                        >
                          <div className="flex items-start gap-3">

                            {engineer.image ? (
                              <img
                                src={engineer.image}
                                alt={engineer.name}
                                className="w-12 h-12 shrink-0 rounded-full object-cover"
                              />
                            ) : (
                              <div
                                className="w-12 h-12 shrink-0 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                                style={{
                                  background: "var(--primary)",
                                }}
                              >
                                {engineer.name?.charAt(0)}
                              </div>
                            )}

                            <div className="min-w-0 flex-1">

                              <div className="flex items-start justify-between gap-2">

                                <div className="min-w-0 flex-1">
                                  <h3
                                    className="font-semibold text-[16px] truncate leading-tight tracking-[-0.02em]"
                                    title={engineer.name}
                                    style={{
                                      color: "var(--text-primary)",
                                    }}
                                  >
                                    {engineer.name}
                                  </h3>

                                  <p
                                    className="text-[11px] font-medium truncate"
                                    title={engineer?.email}
                                    style={{
                                      color: "var(--text-muted)",
                                    }}
                                  >
                                    {engineer?.email}
                                  </p>
                                </div>

                                <div className="shrink-0 flex flex-col items-end gap-1.5">
                                  {isAiRecommended && (
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap bg-cyan-100 text-cyan-700 border border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800/60">
                                      AI PICK
                                    </span>
                                  )}

                                  <button
                                    disabled={
                                      sendingLoader ===
                                      engineer?.engineerProfile?.id
                                    }
                                    onClick={() =>
                                      handleSendInvitation(
                                        engineer?.engineerProfile?.id
                                      )
                                    }
                                    className={`cursor-pointer h-8 sm:h-9 px-3 sm:px-4 rounded-xl text-white text-[11px] sm:text-[12px] font-semibold shadow-sm whitespace-nowrap ${sendingLoader ===
                                      engineer?.engineerProfile?.id
                                      ? "bg-[#FFC98F] cursor-not-allowed opacity-70"
                                      : "bg-[#FFAE58]"
                                      }`}
                                  >
                                    {sendingLoader ===
                                      engineer?.engineerProfile?.id
                                      ? "Inviting..."
                                      : "Invite"}
                                  </button>
                                </div>
                              </div>

                              {(engineer?.engineerProfile?.skills || engineer?.skills)?.length > 0 && (
                                <div className="flex flex-wrap items-center gap-2 mb-3 mt-1">

                                  {(engineer?.engineerProfile?.skills || engineer?.skills).slice(0, 3).map(
                                    (skill: string, index: number) => (
                                      <span
                                        key={index}
                                        className="px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-medium bg-[#FFF7ED] border border-[#FED7AA] text-[#C2410C] dark:bg-orange-950/40 dark:border-orange-800/60 dark:text-orange-300 whitespace-nowrap"
                                      >
                                        {skill}
                                      </span>
                                    )
                                  )}

                                </div>
                              )}

                              <span
                                className="px-2.5 py-1 rounded-full text-[12px] font-semibold bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
                              >
                                {experience}{" "}
                                years
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </>
              )}

              {column.id !== "ALL_USERS" &&
                getInvitationsByStatus(
                  column.id
                ).map((invitation) => (
                  <div
                    key={invitation.id}

                    draggable={
                      column.id === "REJECTED" || column.id === "WAITING" || column.id === "APPROVED"
                    }

                    onDragStart={() =>
                      handleDragStart(
                        "INVITATION",
                        invitation,
                        column.id
                      )
                    }

                    onDragEnd={() => setDraggedItem(null)}

                    className="bg-white border border-[var(--border)] rounded-2xl p-4 mb-3 transition-all dark:bg-card">

                    <div className="flex items-center gap-3">

                      {/* IMAGE */}
                      {invitation?.engineer?.user
                        .image ? (
                        <img
                          src={
                            invitation?.engineer?.user?.image
                          }
                          alt={
                            invitation.engineer?.user?.name
                          }
                          className="w-12 h-12 rounded-full object-cover" />
                      ) : (
                        <div
                          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                          style={{
                            background:
                              "var(--primary)",
                          }}
                        >
                          {invitation?.engineer?.user?.name.charAt(
                            0
                          )}
                        </div>
                      )}

                      {/* INFO */}
                      <div className="min-w-0 flex-1">

                        <h3
                          className="font-semibold text-[15px] truncate mb-1"
                          style={{
                            color:
                              "var(--text-primary)",
                          }}
                        >
                          {
                            invitation.engineer?.user?.name
                          }
                        </h3>

                        <p
                          className="text-[11px] font-medium truncate"
                          title={invitation.engineer?.user?.email}
                          style={{
                            color:
                              "var(--text-muted)",
                          }}
                        >
                          {
                            invitation.engineer?.user?.email
                          }
                        </p>

                        <div>
                          <div className="mb-3 flex flex-wrap gap-y-1">
                            {invitation.engineer?.skills
                              ?.slice(0, 3)
                              .map((skill: string, index: number) => (

                                <span
                                  key={index}
                                  className="px-2.5 mr-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-medium bg-[#FFF7ED] border border-[#FED7AA] text-[#C2410C] dark:bg-orange-950/40 dark:border-orange-800/60 dark:text-orange-300 whitespace-nowrap"
                                >
                                  {skill}
                                </span>

                              ))}
                          </div>

                          <span
                            className="px-2.5 py-1 rounded-full text-[12px] font-semibold bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
                          >
                            {invitation.engineer?.yearsOfExperienceNumber || 0} years
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {showFilters && (
        <div
          className=" fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
          <div
            className=" w-[500px] max-w-[95vw] max-h-[90dvh] overflow-y-auto bg-white rounded-2xl p-4 sm:p-6 shadow-xl dark:bg-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">
                Filters
              </h2>

              <button
                onClick={() => setShowFilters(false)}
                className="text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              >
                ✕
              </button>
            </div>

            {/* EXPERIENCE */}
            <div className="mb-5">
              <h3 className="font-medium mb-3">
                Experience
              </h3>

              <div className="flex flex-wrap gap-2">
                {["0-2", "2-5", "5-10", "10+"].map(
                  (exp) => (
                    <button
                      key={exp}
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          experiences:
                            prev.experiences.includes(exp)
                              ? prev.experiences.filter(
                                (e) => e !== exp
                              )
                              : [
                                ...prev.experiences,
                                exp,
                              ],
                        }))
                      }
                      className={`
                  px-3 py-2 rounded-lg border transition-colors
                  ${filters.experiences.includes(exp)
                          ? "bg-cyan-500 text-white border-cyan-500"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-700"
                        }
                `}
                    >
                      {exp} Years
                    </button>
                  )
                )}
              </div>
            </div>

            {/* AI PICK */}
            <div className="mb-6">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={filters.aiOnly}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      aiOnly: e.target.checked,
                    }))
                  }
                />

                AI Recommended Only
              </label>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={clearFilters}
                className=" px-4 py-2 border border-slate-200 rounded-lg bg-white text-slate-700 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-700">
                Clear
              </button>

              <button
                onClick={() => { setShowFilters(false); }}
                className=" px-4 py-2 bg-cyan-500 text-white rounded-lg">
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}