import { Server } from "socket.io";
import { registerSocketEvents } from "./events.js";

export function initRealtime(httpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST", "PUT", "DELETE"],
    },
  });

  io.on("connection", (socket) => {
    console.log("Perangkat terhubung:", socket.id);

    registerSocketEvents(io, socket);

    socket.on("disconnect", () => {
      console.log("Perangkat terputus:", socket.id);
    });
  });

  return io;
}