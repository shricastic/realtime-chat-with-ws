import { MessageTypeEnum } from "./index.js";
import WebSocket from "ws";

const USER_BE_URL = "ws://localhost:8080";

describe("chat app", () => {
  test("message sent from user1 reaches to user2 in same room", async () => {
    const ws1 = new WebSocket(USER_BE_URL);
    const ws2 = new WebSocket(USER_BE_URL);

    console.log("test running ");

    await Promise.all([
      new Promise((resolve) => ws1.on("open", resolve)),
      new Promise((resolve) => ws2.on("open", resolve)),
    ]);

    ws1.send(
      JSON.stringify({ type: MessageTypeEnum.JOIN_ROOM, room: "room1" }),
    );
    ws2.send(
      JSON.stringify({ type: MessageTypeEnum.JOIN_ROOM, room: "room1" }),
    );

    const [msg1, msg2] = await Promise.all([
      new Promise<any>((resolve) =>
        ws1.on("message", (raw) => resolve(JSON.parse(raw.toString()))),
      ),
      new Promise<any>((resolve) =>
        ws2.on("message", (raw) => resolve(JSON.parse(raw.toString()))),
      ),
    ]);

    console.log("ws1 got:", JSON.stringify(msg1));
    console.log("ws2 got:", msg2);

    expect(msg1.type).toBe(MessageTypeEnum.JOIN_ROOM);
    expect(msg1.room).toBe("room1");

    expect(msg2.type).toBe(MessageTypeEnum.JOIN_ROOM);
    expect(msg2.room).toBe("room1");

    ws1.close();
    ws2.close();
  }, 50000);
});
