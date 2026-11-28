import { Server, Socket } from "socket.io";
import { boardRoom } from "../lib/realtime";

export default function registerBoardHandlers(_io: Server, socket: Socket) {
  socket.on("join_project_board", (data: { projectId?: string }) => {
    if (typeof data?.projectId === "string" && data.projectId) socket.join(boardRoom(data.projectId));
  });
  socket.on("leave_project_board", (data: { projectId?: string }) => {
    if (typeof data?.projectId === "string" && data.projectId) socket.leave(boardRoom(data.projectId));
  });
}
