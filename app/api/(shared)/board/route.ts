import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUser } from "@/lib/auth";
import { getBoardAccess } from "@/lib/boardAccess";

// Read-only snapshot of a project's board: kanban tasks + milestones.
export async function GET(req: NextRequest) {
  try {
    const { user, error } = await getUser();
    if (error || !user) return NextResponse.json({ success: false, message: error || "Unauthorized" }, { status: 401 });

    const projectId = new URL(req.url).searchParams.get("projectId");
    if (!projectId) return NextResponse.json({ success: false, message: "Project ID is required" }, { status: 400 });

    const { project, canView, isProjectClient } = await getBoardAccess(user, projectId);
    if (!project) return NextResponse.json({ success: false, message: "Project not found" }, { status: 404 });
    if (!canView) return NextResponse.json({ success: false, message: "You do not have access to this project's board." }, { status: 403 });

    const [tasks, milestones] = await Promise.all([
      prisma.kanbanTask.findMany({
        where: { projectId },
        orderBy: { updatedAt: "desc" },
        select: {
          id: true,
          title: true,
          description: true,
          status: true,
          priority: true,
          dueDate: true,
          tags: true,
          approvedAt: true,
          createdAt: true,
          updatedAt: true,
          assignee: { select: { name: true, image: true } },
          _count: { select: { comments: true } },
        },
      }),
      prisma.milestone.findMany({
        where: { projectId },
        orderBy: { createdAt: "asc" },
        select: {
          id: true,
          title: true,
          description: true,
          type: true,
          content: true,
          completed: true,
          approvedAt: true,
          createdAt: true,
          updatedAt: true,
          addedBy: { select: { name: true } },
        },
      }),
    ]);

    return NextResponse.json(
      { success: true, tasks, milestones, canApprove: isProjectClient, serverTime: new Date().toISOString() },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
