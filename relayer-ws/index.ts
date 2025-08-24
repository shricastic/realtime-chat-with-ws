import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8081 });

interface Room {
  sockets: WebSocket[];
}

const rooms: Record<string, Room> = {};

wss.on("connection", function connection(ws) {
  ws.on("error", console.error);
  console.log("server started");

  ws.on("message", function message(data) {
    console.log("received: %s", data);
  });

  ws.send("something");
});
