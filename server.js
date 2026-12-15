"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);
const rooms = new Map();
const roomStreams = new Map();
const mime = {
  ".page": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml"
};

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  res.end(JSON.stringify(payload));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 16_384) reject(new Error("Request too large"));
    });
    req.on("end", () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch { reject(new Error("Invalid JSON")); }
    });
    req.on("error", reject);
  });
}

function nextPlayerStage(player) {
  if (!player.b52) return "b52";
  if (!player.maze) return "maze";
  if (!player.puzzle) return "puzzle";
  return "done";
}

function roomSnapshot(room, playerId) {
  const player = room.players.get(playerId);
  return {
    code: room.code,
    hostId: room.hostId,
    isHost: playerId === room.hostId,
    stage: room.stage,
    ended: Boolean(room.ended),
    seed: room.seed,
    playerStage: room.ended ? "done" : room.stage === "lobby" ? "lobby" : (player ? nextPlayerStage(player) : room.stage),
    leaderboard: [...room.players.values()].map(player => ({ id: player.id, name: player.name, score: player.score, b52: player.b52 || player.b52Progress, maze: player.maze, puzzle: player.puzzle })),
    players: [...room.players.values()].map(player => ({
      id: player.id,
      name: player.name,
      character: player.character,
      score: player.score,
      currentStage: room.ended ? "done" : room.stage === "lobby" ? "lobby" : nextPlayerStage(player),
      b52: player.b52 || player.b52Progress,
      maze: player.maze,
      puzzle: player.puzzle
    })),
    playerId
  };
}

function broadcastRoom(room) {
  const subscribers = roomStreams.get(room.code);
  if (!subscribers) return;
  for (const subscriber of subscribers) {
    try { subscriber.res.write(`data: ${JSON.stringify(roomSnapshot(room, subscriber.playerId))}\n\n`); }
    catch (_) { subscribers.delete(subscriber); }
  }
  if (!subscribers.size) roomStreams.delete(room.code);
}

function closeRoomStreams(code) {
  const subscribers = roomStreams.get(code);
  if (!subscribers) return;
  for (const subscriber of subscribers) {
    try { subscriber.res.end(); } catch (_) {}
  }
  roomStreams.delete(code);
}

function roomCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code;
  do {
    code = Array.from(crypto.randomBytes(6), byte => alphabet[byte % alphabet.length]).join("");
  } while (rooms.has(code));
  return code;
}

function scoreFor(stage, rank) {
  const base = stage === "maze" ? 1000 : 900;
  return Math.max(0, base - 5 * (rank - 1));
}

function getAddresses() {
  const addresses = [];
  for (const entries of Object.values(os.networkInterfaces())) {
    for (const entry of entries || []) {
      if (entry.family === "IPv4" && !entry.internal) addresses.push(entry.address);
    }
  }
  return [...new Set(addresses)];
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const route = url.pathname;

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    res.end();
    return;
  }

  if (route === "/api/info" && req.method === "GET") {
    sendJson(res, 200, { port: PORT, addresses: getAddresses() });
    return;
  }

  if (route === "/api/rooms" && req.method === "POST") {
    try {
      const body = await readJson(req);
      const code = roomCode();
      const hostId = crypto.randomUUID();
      const room = {
        code,
        hostId,
        stage: "lobby",
        ended: false,
        seed: crypto.randomBytes(4).readUInt32BE(0),
        players: new Map(),
        mazeOrder: [],
        puzzleOrder: [],
        b52Order: [],
        updatedAt: Date.now()
      };
      rooms.set(code, room);
      sendJson(res, 201, roomSnapshot(room, hostId));
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
    return;
  }

  const joinMatch = route.match(/^\/api\/rooms\/([A-Z0-9]+)\/join$/);
  if (joinMatch && req.method === "POST") {
    try {
      const body = await readJson(req);
      const room = rooms.get(joinMatch[1]);
      if (!room) return sendJson(res, 404, { error: "Không tìm thấy phòng." });
      if (room.stage !== "lobby") return sendJson(res, 409, { error: "Phòng đã bắt đầu." });
      const id = crypto.randomUUID();
      room.players.set(id, {
        id,
        name: String(body.name || "Chiến sĩ").trim().slice(0, 32) || "Chiến sĩ",
        character: ["vn", "medic", "scout", "engineer", "courier", "radio"].includes(body.character) ? body.character : "vn",
        score: 0,
        b52: null,
        maze: null,
        puzzle: null,
        lastSeen: Date.now()
      });
      room.updatedAt = Date.now();
      broadcastRoom(room);
      sendJson(res, 201, roomSnapshot(room, id));
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
    return;
  }

  const previewMatch = route.match(/^\/api\/rooms\/([A-Z0-9]+)\/preview$/);
  if (previewMatch && req.method === "GET") {
    const room = rooms.get(previewMatch[1]);
    if (!room) return sendJson(res, 404, { error: "Không tìm thấy phòng." });
    if (room.stage !== "lobby") return sendJson(res, 409, { error: "Phòng đã bắt đầu, không thể tham gia." });
    sendJson(res, 200, { code: room.code, stage: room.stage });
    return;
  }

  const eventsMatch = route.match(/^\/api\/rooms\/([A-Z0-9]+)\/events$/);
  if (eventsMatch && req.method === "GET") {
    const room = rooms.get(eventsMatch[1]);
    const playerId = url.searchParams.get("playerId") || "";
    if (!room) return sendJson(res, 404, { error: "Phòng đã đóng hoặc không tồn tại." });
    if (playerId !== room.hostId && !room.players.has(playerId)) return sendJson(res, 403, { error: "Người chơi không thuộc phòng này." });
    res.writeHead(200, {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "Connection": "keep-alive",
      "X-Accel-Buffering": "no",
      "Access-Control-Allow-Origin": "*"
    });
    res.write(`data: ${JSON.stringify(roomSnapshot(room, playerId))}\n\n`);
    const subscriber = { res, playerId };
    if (!roomStreams.has(room.code)) roomStreams.set(room.code, new Set());
    roomStreams.get(room.code).add(subscriber);
    const heartbeat = setInterval(() => { try { res.write(": keep-alive\n\n"); } catch (_) {} }, 20_000);
    req.on("close", () => {
      clearInterval(heartbeat);
      const subscribers = roomStreams.get(room.code);
      subscribers?.delete(subscriber);
      if (subscribers && !subscribers.size) roomStreams.delete(room.code);
    });
    return;
  }

  const exitRoomMatch = route.match(/^\/api\/rooms\/([A-Z0-9]+)\/(leave|close)$/);
  if (exitRoomMatch && req.method === "POST") {
    try {
      const body = await readJson(req);
      const room = rooms.get(exitRoomMatch[1]);
      if (!room) return sendJson(res, 404, { error: "Phòng đã đóng hoặc không tồn tại." });
      const actorId = String(body.playerId || "");
      if (exitRoomMatch[2] === "close") {
        if (actorId !== room.hostId) return sendJson(res, 403, { error: "Chỉ chủ phòng mới đóng được phòng." });
        closeRoomStreams(room.code);
        rooms.delete(room.code);
        return sendJson(res, 200, { closed: true });
      }
      if (actorId === room.hostId) return sendJson(res, 403, { error: "Chủ phòng hãy đóng phòng từ trang tạo phòng." });
      if (!room.players.has(actorId)) return sendJson(res, 403, { error: "Người chơi không thuộc phòng này." });
      // Keep final scores visible to the host and the rest of the room after a player
      // leaves the results screen; only remove active-game participants.
      if (!room.ended) room.players.delete(actorId);
      room.updatedAt = Date.now();
      broadcastRoom(room);
      return sendJson(res, 200, { left: true });
    } catch (error) {
      return sendJson(res, 400, { error: error.message });
    }
  }

  const roomMatch = route.match(/^\/api\/rooms\/([A-Z0-9]+)$/);
  if (roomMatch && req.method === "GET") {
    const room = rooms.get(roomMatch[1]);
    const playerId = url.searchParams.get("playerId") || "";
    if (!room) return sendJson(res, 404, { error: "Phòng đã đóng hoặc không tồn tại." });
    if (playerId !== room.hostId && !room.players.has(playerId)) return sendJson(res, 403, { error: "Người chơi không thuộc phòng này." });
    const player = room.players.get(playerId);
    if (player) player.lastSeen = Date.now();
    room.updatedAt = Date.now();
    sendJson(res, 200, roomSnapshot(room, playerId));
    return;
  }

  const actionMatch = route.match(/^\/api\/rooms\/([A-Z0-9]+)\/(start|advance|complete|progress|restart-player|replay|end)$/);
  if (actionMatch && req.method === "POST") {
    try {
      const body = await readJson(req);
      const room = rooms.get(actionMatch[1]);
      if (!room) return sendJson(res, 404, { error: "Phòng đã đóng hoặc không tồn tại." });
      const actorId = String(body.playerId || "");
      const player = room.players.get(actorId);
      const action = actionMatch[2];

      if (room.ended && !["replay", "close"].includes(action)) {
        return sendJson(res, 409, { error: "Trò chơi đã được chủ phòng kết thúc." });
      }

      if (action === "restart-player") {
        if (!player) return sendJson(res, 403, { error: "Chỉ người chơi mới có thể bắt đầu lại lượt của mình." });
        if (room.ended) return sendJson(res, 409, { error: "Trò chơi đã được chủ phòng kết thúc." });
        if (room.stage !== "lobby") {
          player.score = 0;
          player.b52 = null;
          player.b52Progress = null;
          player.maze = null;
          player.puzzle = null;
          room.b52Order = room.b52Order.filter(id => id !== player.id);
          room.mazeOrder = room.mazeOrder.filter(id => id !== player.id);
          room.puzzleOrder = room.puzzleOrder.filter(id => id !== player.id);
        }
        player.lastSeen = Date.now();
      } else if (action === "replay") {
        if (actorId !== room.hostId) return sendJson(res, 403, { error: "Chỉ chủ phòng mới có thể khởi động lại chiến dịch." });
        if (room.stage !== "done") return sendJson(res, 409, { error: "Chỉ có thể chơi lại sau khi cả phòng hoàn thành chiến dịch." });
        room.stage = "lobby";
        room.ended = false;
        room.seed = crypto.randomBytes(4).readUInt32BE(0);
        room.b52Order = [];
        room.mazeOrder = [];
        room.puzzleOrder = [];
        for (const participant of room.players.values()) {
          participant.score = 0;
          participant.b52 = null;
          participant.b52Progress = null;
          participant.maze = null;
          participant.puzzle = null;
          participant.lastSeen = Date.now();
        }
      } else if (action === "start") {
        if (actorId !== room.hostId) return sendJson(res, 403, { error: "Chỉ chủ phòng mới bắt đầu được." });
        if (room.players.size < 1) return sendJson(res, 409, { error: "Đợi ít nhất một người chơi vào phòng." });
        if (room.stage !== "lobby") return sendJson(res, 409, { error: "Phòng đã bắt đầu." });
        room.stage = "b52";
      } else if (action === "end") {
        if (actorId !== room.hostId) return sendJson(res, 403, { error: "Chỉ chủ phòng mới được kết thúc trò chơi." });
        if (room.stage === "lobby") return sendJson(res, 409, { error: "Chỉ có thể kết thúc sau khi trò chơi đã bắt đầu." });
        room.ended = true;
        room.stage = "done";
      } else if (action === "advance") {
        return sendJson(res, 403, { error: "Chủ phòng chỉ theo dõi bảng xếp hạng; vòng tiếp theo tự mở khi mọi người hoàn thành." });
      } else if (action === "progress") {
        if (!player) return sendJson(res, 403, { error: "Chỉ người chơi mới được cập nhật tiến độ." });
        if (nextPlayerStage(player) !== "b52") return sendJson(res, 409, { error: "Vòng B-52 của bạn đã kết thúc." });
        player.lastSeen = Date.now();
        const down = Math.max(0, Math.min(68, Math.floor(Number(body.b52Down) || 0)));
        const points = down * 20;
        player.b52Progress = { down, points, live: true };
        player.score = points;
        room.updatedAt = Date.now();
      } else {
        if (!player) return sendJson(res, 403, { error: "Chỉ người chơi mới được ghi kết quả." });
        player.lastSeen = Date.now();
        const stage = body.stage;
        if (!(["b52", "maze", "puzzle"].includes(stage))) return sendJson(res, 400, { error: "Vòng chơi không hợp lệ." });
        if (nextPlayerStage(player) !== stage) return sendJson(res, 409, { error: "Vòng chơi của bạn đã đổi hoặc đã được ghi nhận." });
        if (stage === "b52") {
          if (!player.b52) {
            const down = Math.max(0, Math.min(68, Math.floor(Number(body.b52Down) || 0)));
            const rank = room.b52Order.length + 1;
            const points = down * 20;
            player.b52 = { rank, down, points, finishedAt: Date.now() };
            player.b52Progress = null;
            player.score = points;
            room.b52Order.push(player.id);
          }
          if (room.stage === "b52" && [...room.players.values()].every(item => item.b52)) room.stage = "maze";
        } else if (!player[stage]) {
          const order = stage === "maze" ? room.mazeOrder : room.puzzleOrder;
          const rank = order.length + 1;
          const completed = body.completed !== false;
          const bonusPoints = stage === "maze" ? Math.max(0, Math.min(10_000, Math.floor(Number(body.bonusPoints) || 0))) : 0;
          const points = (completed ? scoreFor(stage, rank) : 0) + bonusPoints;
          player[stage] = { rank, points, completed, bonusPoints, finishedAt: Date.now() };
          player.score += points;
          order.push(player.id);
          if (stage === "maze" && room.stage === "maze" && [...room.players.values()].every(item => item.maze)) room.stage = "puzzle";
        }
        if (stage === "puzzle" && [...room.players.values()].every(item => item.puzzle)) room.stage = "done";
      }
      room.updatedAt = Date.now();
      broadcastRoom(room);
      sendJson(res, 200, roomSnapshot(room, actorId));
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
    return;
  }

  let pathname;
  try { pathname = decodeURIComponent(route); }
  catch { res.writeHead(400).end("Bad request"); return; }
  if (pathname === "/") pathname = "/index.page";
  else if (pathname === "/createroom") pathname = "/createroom.page";
  const filePath = path.resolve(ROOT, `.${pathname}`);
  if (!filePath.startsWith(ROOT + path.sep)) { res.writeHead(403).end("Forbidden"); return; }
  fs.readFile(filePath, (error, data) => {
    if (error) { res.writeHead(404).end("Not found"); return; }
    res.writeHead(200, { "Content-Type": mime[path.extname(filePath)] || "application/octet-stream" });
    res.end(data);
  });
});

setInterval(() => {
  const now = Date.now();
  const inactiveCutoff = now - 45_000;
  const roomCutoff = now - 2 * 60 * 60 * 1000;
  for (const [code, room] of rooms) {
    if (room.updatedAt < roomCutoff) { rooms.delete(code); continue; }
    for (const [id, player] of room.players) {
      // Keep participants attached throughout an active campaign. A backgrounded browser
      // can throttle heartbeat timers, and removing it mid-round makes its final score fail.
      if (room.stage === "lobby" && id !== room.hostId && player.lastSeen < inactiveCutoff) {
        room.players.delete(id);
        room.updatedAt = now;
      }
    }
  }
}, 10_000).unref();

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Game server listening on http://localhost:${PORT}`);
  for (const address of getAddresses()) console.log(`LAN: http://${address}:${PORT}`);
});
