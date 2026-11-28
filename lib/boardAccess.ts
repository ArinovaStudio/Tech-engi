import { prisma } from "@/lib/prisma";

type SessionUser = { id: string; role: string };

/** Loads a project and says whether `user` may see its board. */
export async function getBoardAccess(user: SessionUser, projectId: string) {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: { client: true, engineer: true },
  });
  if (!project) return { project: null, canView: false, isProjectClient: false };

  const isProjectClient = user.role === "CLIENT" && project.client?.userId === user.id;
  const canView =
    user.role === "ADMIN" ||
    isProjectClient ||
    (user.role === "ENGINEER" && project.engineer?.userId === user.id);

  return { project, canView, isProjectClient };
}
