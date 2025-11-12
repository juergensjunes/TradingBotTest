import type { Server } from "http";
import { WebSocketServer } from "ws";

interface BroadcastPayload {
  channel: string;
  data: unknown;
}

export function setupWebSocketServer(server: Server) {
  const wss = new WebSocketServer({ server });

  wss.on("connection", (socket) => {
    socket.send(JSON.stringify({ channel: "system:welcome", data: "connected" }));

    socket.on("message", (message) => {
      try {
        const payload = JSON.parse(message.toString()) as BroadcastPayload;
        if (payload.channel === "ping") {
          socket.send(JSON.stringify({ channel: "pong", data: Date.now() }));
        }
      } catch (error) {
        socket.send(JSON.stringify({ channel: "system:error", data: (error as Error).message }));
      }
    });
  });

  return wss;
}
