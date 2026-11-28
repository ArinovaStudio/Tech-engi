import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUser } from "@/lib/auth";
import { emitBoardChanged } from "@/lib/realtime";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ taskId: string }> }) {
  try {
    const { user, error } = await getUser();
    if (error || !user) return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });

    if (user.role === "CLIENT") return NextResponse.json({ success: false, message: "Clients can approve or request changes, but cannot move tasks" }, { status: 403 });

    const { taskId } = await params;
    const { status } = await req.json();

    if (!["ON_HOLD", "NOT_STARTED", "IN_PROGRESS", "IN_REVIEW", "COMPLETED"].includes(status)) {
      return NextResponse.json({ success: false, message: "Invalid status provided" }, { status: 400 });
    }

    const existingTask = await prisma.kanbanTask.findUnique({
      where: { id: taskId },
      include: { project: { include: { engineer: true, client: true } } }
    });

    if (!existingTask){
        return NextResponse.json({ success: false, message: "Task not found" }, { status: 404 });
    }

    const project = existingTask.project;

    const isParticipant = user.role === "ADMIN" || 
    (user.role === "CLIENT" && project.client?.userId === user.id) ||
    (user.role === "ENGINEER" && project.engineer?.userId === user.id);

    if (!isParticipant) {
      return NextResponse.json({ success: false, message: "You don't have permission to update this task" }, { status: 403 });
    }

    // Moving a task anywhere but Done voids any earlier client approval.
    await prisma.kanbanTask.update({
      where: { id: taskId },
      data: status === "COMPLETED" ? { status } : { status, approvedAt: null, approvedById: null }
    });
    emitBoardChanged(existingTask.projectId);

    return NextResponse.json({ success: true, message: "Status updated successfully" }, { status: 200 });
  } catch {
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}

