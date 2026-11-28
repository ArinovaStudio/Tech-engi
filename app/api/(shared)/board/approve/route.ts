import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUser } from "@/lib/auth";
import { emitBoardChanged } from "@/lib/realtime";

type Body = {
  kind?: "task" | "milestone";
  id?: string;
  action?: "approve" | "request_changes";
  note?: string;
};

// The only write a client can make on the board.
//   task:      IN_REVIEW -> COMPLETED (approve) or IN_PROGRESS (request changes, optional note)
//   milestone: completed by the engineer -> approved (approve only)
export async function POST(req: NextRequest) {
  try {
    const { user, error } = await getUser();
    if (error || !user) return NextResponse.json({ success: false, message: error || "Unauthorized" }, { status: 401 });
    if (user.role !== "CLIENT") return NextResponse.json({ success: false, message: "Only the project's client can approve" }, { status: 403 });

    const { kind, id, action, note }: Body = await req.json().catch(() => ({}));
    if ((kind !== "task" && kind !== "milestone") || !id || (action !== "approve" && action !== "request_changes")) {
      return NextResponse.json({ success: false, message: "Invalid request" }, { status: 400 });
    }
    const cleanNote = typeof note === "string" ? note.trim().slice(0, 1000) : "";

    if (kind === "task") {
      const task = await prisma.kanbanTask.findUnique({
        where: { id },
        include: { project: { include: { client: true } } },
      });
      if (!task) return NextResponse.json({ success: false, message: "Task not found" }, { status: 404 });
      if (task.project.client?.userId !== user.id) {
        return NextResponse.json({ success: false, message: "You are not the client on this project" }, { status: 403 });
      }

      // Guarded by status so a stale click can't approve something that moved on.
      const data =
        action === "approve"
          ? { status: "COMPLETED" as const, approvedAt: new Date(), approvedById: user.id }
          : { status: "IN_PROGRESS" as const, approvedAt: null, approvedById: null };
      const { count } = await prisma.kanbanTask.updateMany({ where: { id, status: "IN_REVIEW" }, data });
      if (count === 0) {
        emitBoardChanged(task.projectId);
        return NextResponse.json({ success: false, message: "This task is no longer in review" }, { status: 409 });
      }

      if (action === "request_changes" && cleanNote) {
        await prisma.kanbanComment.create({ data: { taskId: id, authorId: user.id, content: `Changes requested: ${cleanNote}` } });
      }
      emitBoardChanged(task.projectId);
      return NextResponse.json({ success: true, message: action === "approve" ? "Task approved" : "Changes requested" }, { status: 200 });
    }

    // milestone
    if (action !== "approve") {
      return NextResponse.json({ success: false, message: "Milestones can only be approved" }, { status: 400 });
    }
    const milestone = await prisma.milestone.findUnique({
      where: { id },
      include: { project: { include: { client: true } } },
    });
    if (!milestone) return NextResponse.json({ success: false, message: "Milestone not found" }, { status: 404 });
    if (milestone.project.client?.userId !== user.id) {
      return NextResponse.json({ success: false, message: "You are not the client on this project" }, { status: 403 });
    }
    const { count } = await prisma.milestone.updateMany({
      where: { id, completed: true, approvedAt: null },
      data: { approvedAt: new Date(), approvedById: user.id },
    });
    if (count === 0) {
      emitBoardChanged(milestone.projectId);
      return NextResponse.json({ success: false, message: "This milestone isn't awaiting approval" }, { status: 409 });
    }
    emitBoardChanged(milestone.projectId);
    return NextResponse.json({ success: true, message: "Milestone approved" }, { status: 200 });
  } catch {
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
