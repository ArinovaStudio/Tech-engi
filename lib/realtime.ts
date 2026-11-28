import type { Server } from "socket.io";

// server.ts stores the Socket.io server here so API route handlers can reach it.
type GlobalWithIo = typeof globalThis & { __io?: Server };

export const boardRoom = (projectId: string) => `board_${projectId}`;

/**
 * Tell everyone watching a project's board that something changed.
 * Carries no data on purpose: clients refetch through the authenticated API,
 * so the (unauthenticated) socket room can never leak board content.
 */
export function emitBoardChanged(projectId: string) {
  try {
    (globalThis as GlobalWithIo).__io?.to(boardRoom(projectId)).emit("board_changed", { projectId });
  } catch {
    // realtime is best-effort; clients also poll
  }
}
