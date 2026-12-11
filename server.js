"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 8081);
const rooms = new Map();
const mime = {
  ".html": "text/html; charset=utf-8",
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

function roomSnapshot(room, playerId) {
  return {
    code: room.code,
    hostId: room.hostId,
    isHost: playerId === room.hostId,
    stage: room.stage,
    seed: room.seed,
    players: [...room.players.values()].map(player => ({
      id: player.id,
      name: player.name,
      character: player.character,
      score: player.score,
      maze: player.maze,
      puzzle: player.puzzle
    })),
    playerId
  };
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
        seed: crypto.randomBytes(4).readUInt32BE(0),
        players: new Map(),
        mazeOrder: [],
        puzzleOrder: [],
        updatedAt: Date.now()
      };
      room.players.set(hostId, {
        id: hostId,
        name: String(body.name || "Chủ phòng").trim().slice(0, 32) || "Chủ phòng",
        character: body.character === "us" ? "us" : "vn",
        score: 0,
        maze: null,
        puzzle: null,
        lastSeen: Date.now()
      });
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
        character: body.character === "us" ? "us" : "vn",
        score: 0,
        maze: null,
        puzzle: null,
        lastSeen: Date.now()
      });
      room.updatedAt = Date.now();
      sendJson(res, 201, roomSnapshot(room, id));
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
    return;
  }

  const roomMatch = route.match(/^\/api\/rooms\/([A-Z0-9]+)$/);
  if (roomMatch && req.method === "GET") {
    const room = rooms.get(roomMatch[1]);
    const playerId = url.searchParams.get("playerId") || "";
    if (!room) return sendJson(res, 404, { error: "Phòng đã đóng hoặc không tồn tại." });
    if (!room.players.has(playerId)) return sendJson(res, 403, { error: "Người chơi không thuộc phòng này." });
    room.players.get(playerId).lastSeen = Date.now();
    room.updatedAt = Date.now();
    sendJson(res, 200, roomSnapshot(room, playerId));
    return;
  }

  const actionMatch = route.match(/^\/api\/rooms\/([A-Z0-9]+)\/(start|advance|complete)$/);
  if (actionMatch && req.method === "POST") {
    try {
      const body = await readJson(req);
      const room = rooms.get(actionMatch[1]);
      if (!room) return sendJson(res, 404, { error: "Phòng đã đóng hoặc không tồn tại." });
      const player = room.players.get(body.playerId);
      if (!player) return sendJson(res, 403, { error: "Người chơi không thuộc phòng này." });
      player.lastSeen = Date.now();
      const action = actionMatch[2];

      if (action === "start") {
        if (player.id !== room.hostId) return sendJson(res, 403, { error: "Chỉ chủ phòng mới bắt đầu được." });
        if (room.players.size < 2) return sendJson(res, 409, { error: "Cần ít nhất một người chơi khác trong phòng." });
        if (room.stage !== "lobby") return sendJson(res, 409, { error: "Phòng đã bắt đầu." });
        room.stage = "maze";
      } else if (action === "advance") {
        if (player.id !== room.hostId) return sendJson(res, 403, { error: "Chỉ chủ phòng mới chuyển vòng được." });
        if (room.stage === "maze") {
          if ([...room.players.values()].some(item => !item.maze)) {
            return sendJson(res, 409, { error: "Đợi tất cả người chơi hoàn thành mê cung trước." });
          }
          room.stage = "puzzle";
        } else {
          return sendJson(res, 409, { error: "Phòng không ở giai đoạn có thể chuyển." });
        }
      } else {
        const stage = body.stage;
        if (!(["maze", "puzzle"].includes(stage))) return sendJson(res, 400, { error: "Vòng chơi không hợp lệ." });
        if (room.stage !== stage) return sendJson(res, 409, { error: "Vòng chơi đã đổi." });
        if (!player[stage]) {
          const order = stage === "maze" ? room.mazeOrder : room.puzzleOrder;
          const rank = order.length + 1;
          const points = scoreFor(stage, rank);
          player[stage] = { rank, points, finishedAt: Date.now() };
          player.score += points;
          order.push(player.id);
        }
        if (stage === "puzzle" && [...room.players.values()].every(item => item.puzzle)) room.stage = "done";
      }
      room.updatedAt = Date.now();
      sendJson(res, 200, roomSnapshot(room, player.id));
    } catch (error) {
      sendJson(res, 400, { error: error.message });
    }
    return;
  }

  let pathname;
  try { pathname = decodeURIComponent(route); }
  catch { res.writeHead(400).end("Bad request"); return; }
  if (pathname === "/") pathname = "/index.html";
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
      if (id !== room.hostId && player.lastSeen < inactiveCutoff) {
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
