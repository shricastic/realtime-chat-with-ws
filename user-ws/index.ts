import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

interface Room {
  sockets: WebSocket[];
}

const rooms: Record<string, Room> = {};

export enum MessageTypeEnum {
  JOIN_ROOM = "join-room",
  CHAT = "chat",
}

wss.on("connection", function connection(ws) {
  ws.on("error", console.error);
  console.log("main server started");

  ws.on("message", function message(raw: string) {
    console.log("received: %s", raw);
    const data = JSON.parse(raw);

    if (data.type === MessageTypeEnum.JOIN_ROOM) {
      console.log("======>>>> room joined", data.userId);

      const room = data.room;
      if (!rooms[room]) rooms[room] = { sockets: [] };
      rooms[room]?.sockets.push(ws);
    } else if (data.type == MessageTypeEnum.CHAT) {
      const room = data.room;
      if (rooms[room]) rooms[room].sockets.map((socket) => socket.send(data));
    }
  });
});
