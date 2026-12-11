(() => {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const OPT_LETTERS = ["A", "B", "C", "D"];
  const LB_KEY = "vnr202_doimoi_leaderboard_v1";
  let quizQueue = [];
  let playerName = "Chiến sĩ Đổi Mới";
  const roomApiBase = window.location.port === "8080"
    ? `${window.location.protocol}//${window.location.hostname || "localhost"}:8081`
    : window.location.origin;
  let roomClient = null;
  let roomPollId = null;
  let roomLastStage = null;
  let roomRenderPromise = Promise.resolve();
  let mazePoints = 0;
  let puzzlePoints = 0;
  let puzzleFinished = false;

  function getPlayerCharacter() {
    return roomClient?.character || document.querySelector('input[name="playerCharacter"]:checked')?.value || "vn";
  }

  function characterName(character) {
    return character === "us" ? "Lính Mỹ" : "Chiến sĩ Việt Nam";
  }

  // =========================================================================
  // NAVIGATION, REFERENCE MODAL & LEADERBOARD
  // =========================================================================
  function showMgScreen(id) {
    $$("main.screen").forEach((el) => el.classList.remove("active"));
    $(`#${id}`).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function backToLobby() {
    b52StopAll();
    showMgScreen("screenLobby");
  }

  $("#btnHome").addEventListener("click", backToLobby);
  $$("[data-back-lobby]").forEach((btn) => btn.addEventListener("click", backToLobby));

  // Reference modal
  $("#btnReference").addEventListener("click", () => $("#refModal").classList.remove("hidden"));
  $("#btnCloseRef").addEventListener("click", () => $("#refModal").classList.add("hidden"));
  $("#refModal").addEventListener("click", (e) => {
    if (e.target === $("#refModal")) $("#refModal").classList.add("hidden");
  });

  function saveLeaderboard(entry) {
    try {
      const raw = localStorage.getItem(LB_KEY);
      const list = raw ? JSON.parse(raw) : [];
      list.push(entry);
      list.sort((a, b) => b.score - a.score);
      localStorage.setItem(LB_KEY, JSON.stringify(list.slice(0, 5)));
    } catch (_) {}
  }

  function renderLeaderboard() {
    const container = $("#leaderboardList");
    try {
      const raw = localStorage.getItem(LB_KEY);
      const list = raw ? JSON.parse(raw) : [];
      if (!list.length) {
        container.innerHTML = `<p class="empty-note">Chưa có lượt chơi nào. Hãy là người đầu tiên ghi danh!</p>`;
        return;
      }
      container.innerHTML = list
        .map(
          (item, i) => `
          <div class="lb-row">
            <div class="lb-left">
              <span class="lb-rank">#${i + 1}</span>
              <span>${escapeHtml(item.name)} (${item.b52 || 0} B52)</span>
            </div>
            <span class="lb-score">${item.score.toLocaleString("vi-VN")}đ</span>
          </div>`
        )
        .join("");
    } catch (_) {}
  }

  async function roomRequest(path, method = "GET", body = null) {
    const response = await fetch(`${roomApiBase}${path}`, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Không kết nối được máy chủ phòng.");
    return data;
  }

  function rememberRoom() {
    if (roomClient) sessionStorage.setItem("vnr202_room", JSON.stringify(roomClient));
    else sessionStorage.removeItem("vnr202_room");
  }

  function attachRoom(snapshot) {
    const myPlayer = snapshot.players.find(player => player.id === snapshot.playerId);
    roomClient = {
      code: snapshot.code,
      playerId: snapshot.playerId,
      hostId: snapshot.hostId,
      seed: snapshot.seed,
      host: snapshot.isHost,
      character: myPlayer?.character || "vn"
    };
    document.querySelectorAll('input[name="playerCharacter"]').forEach(input => {
      input.checked = input.value === roomClient.character;
      input.disabled = true;
    });
    roomLastStage = null;
    rememberRoom();
    $("#roomLobbyCard").classList.remove("hidden");
    $("#roomCodeDisplay").textContent = snapshot.code;
    roomRenderPromise = roomRenderPromise.then(async () => {
      if (!$("#roomQr").dataset.room || $("#roomQr").dataset.room !== snapshot.code) {
        let address = window.location.hostname || "localhost";
        try {
          const info = await roomRequest("/api/info");
          address = info.addresses?.[0] || address;
        } catch (_) {}
        const isLocalPage = ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
        const joinBase = isLocalPage ? `http://${address}:8081` : window.location.origin;
        const joinUrl = `${joinBase}/?room=${snapshot.code}`;
        $("#roomJoinLink").href = joinUrl;
        $("#roomJoinLink").textContent = joinUrl;
        $("#roomQr").src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(joinUrl)}`;
        $("#roomQr").dataset.room = snapshot.code;
      }
    });
    updateRoomSnapshot(snapshot);
    startRoomPolling();
  }

  function renderRoomLeaderboard(snapshot, targetId, stage) {
    const target = $(targetId);
    if (!target) return;
    const sorted = [...snapshot.players].sort((a,b) => b.score - a.score || a.name.localeCompare(b.name, "vi"));
    target.innerHTML = sorted.map((player, index) => {
      const stageResult = player[stage];
      const phase = stage === "maze" ? "Địa đạo" : "Địa đạo + ghép hình";
      const score = stage === "maze" ? (stageResult?.points || 0) : player.score;
      return `<div class="room-rank-row ${player.id === snapshot.playerId ? "is-me" : ""}"><strong>#${index + 1}</strong><span>${escapeHtml(player.name)}<br><small>${phase}${stageResult?.rank ? ` • hạng vòng ${stageResult.rank}` : " • đang chơi"}</small></span><span class="room-rank-points">${score} điểm</span></div>`;
    }).join("");
  }

  function updateRoomSnapshot(snapshot) {
    if (!roomClient) return;
    roomClient.host = snapshot.isHost;
    roomClient.seed = snapshot.seed;
    const list = $("#roomLobbyPlayers");
    list.innerHTML = snapshot.players.map(player => `<li class="room-player-entry"><span class="room-avatar">${player.character === "us" ? "🪖🇺🇸" : "🪖🇻🇳"}</span><span><strong>${escapeHtml(player.name)}</strong><br><small>${characterName(player.character)}${player.id === snapshot.hostId ? " · chủ phòng" : ""}</small></span><span>✓</span></li>`).join("");
    $("#roomNetworkHint").textContent = `${snapshot.players.length} người trong phòng • Mã ${snapshot.code} • Chọn tên và nhân vật trước khi vào.`;
    $("#btnStartRoom").classList.toggle("hidden", !snapshot.isHost);
    $("#btnStartRoom").disabled = snapshot.players.length < 2 || snapshot.stage !== "lobby";
    $("#btnStartRoom").textContent = snapshot.stage === "lobby" ? `Bắt đầu thi đua (${snapshot.players.length} người)` : "Phòng đang thi đấu";
    renderRoomLeaderboard(snapshot, "#mazeRoomLeaderboard", "maze");
    renderRoomLeaderboard(snapshot, "#puzzleRoomLeaderboard", "puzzle");
    $("#mazeRoomScoreBox").classList.toggle("hidden", !roomClient || snapshot.stage === "lobby");
    $("#puzzleRoomScoreBox").classList.toggle("hidden", !roomClient || snapshot.stage === "lobby");

    const mazeFinished = snapshot.players.filter(player => player.maze).length;
    const mazeAdvanceButton = $("#btnToRound3");
    if (snapshot.stage === "maze" && mazeOver) {
      mazeAdvanceButton.disabled = !snapshot.isHost || mazeFinished < snapshot.players.length;
      mazeAdvanceButton.textContent = snapshot.isHost
        ? `Vào Vòng 3 (${mazeFinished}/${snapshot.players.length} đã xong) →`
        : `Đợi chủ phòng chuyển Vòng 3 (${mazeFinished}/${snapshot.players.length})`;
    }
    const myMaze = snapshot.players.find(player => player.id === snapshot.playerId)?.maze;
    if (myMaze) $("#mazeRankSummary").textContent = `Bạn xếp hạng ${myMaze.rank}, nhận ${myMaze.points} điểm.`;

    const myPuzzle = snapshot.players.find(player => player.id === snapshot.playerId)?.puzzle;
    if (myPuzzle) $("#puzzleRankSummary").textContent = `Bạn xếp hạng ${myPuzzle.rank}, nhận ${myPuzzle.points} điểm vòng 3.`;
    syncRoomStage(snapshot);
  }

  function syncRoomStage(snapshot) {
    if (snapshot.stage === roomLastStage) return;
    roomLastStage = snapshot.stage;
    if (snapshot.stage === "maze") {
      playerName = snapshot.players.find(player => player.id === snapshot.playerId)?.name || playerName;
      showMgScreen("screenMaze");
      initMaze(snapshot.seed);
      const me = snapshot.players.find(player => player.id === snapshot.playerId);
      if (me?.maze) {
        mazeOver = true;
        $("#btnToRound3").classList.remove("hidden");
        $("#mazeOverlayTitle").textContent = "✅ ĐÃ HOÀN THÀNH MÊ CUNG";
        $("#mazeOverlayDesc").textContent = `Bạn đã nhận ${me.maze.points} điểm ở hạng ${me.maze.rank}. Đang chờ các chiến sĩ khác.`;
        $("#mazeOverlay").classList.remove("hidden");
      }
    } else if (snapshot.stage === "puzzle") {
      playerName = snapshot.players.find(player => player.id === snapshot.playerId)?.name || playerName;
      const me = snapshot.players.find(player => player.id === snapshot.playerId);
      mazePoints = me?.maze?.points || 0;
      mazeScore = mazePoints;
      showMgScreen("screenPuzzle");
      initPuzzle();
      if (me?.puzzle) {
        puzzleFinished = true;
        puzzlePoints = me.puzzle.points;
        $("#campaignWinStats").textContent = `Bạn đã nhận ${me.puzzle.points} điểm vòng ghép hình. Đang chờ các chiến sĩ khác.`;
        $("#campaignWinOverlay").classList.remove("hidden");
      }
    } else if (snapshot.stage === "done") {
      showMgScreen("screenPuzzle");
      const sorted = [...snapshot.players].sort((a,b) => b.score - a.score);
      $("#campaignWinStats").textContent = sorted.map((player,index) => `${index + 1}. ${player.name}: ${player.score} điểm`).join(" • ");
      $("#campaignWinOverlay").classList.remove("hidden");
    }
  }

  async function pollRoom() {
    if (!roomClient) return;
    try {
      const snapshot = await roomRequest(`/api/rooms/${roomClient.code}?playerId=${encodeURIComponent(roomClient.playerId)}`);
      updateRoomSnapshot(snapshot);
    } catch (error) {
      $("#roomLobbyMessage").textContent = error.message;
      clearInterval(roomPollId);
      roomPollId = null;
    }
  }

  function startRoomPolling() {
    clearInterval(roomPollId);
    roomPollId = setInterval(pollRoom, 1200);
  }

  async function createRoom() {
    try {
      playerName = ($("#playerName").value || "").trim() || "Chủ phòng";
      $("#roomLobbyMessage").textContent = "Đang tạo phòng…";
      const character = document.querySelector('input[name="playerCharacter"]:checked')?.value || "vn";
      const snapshot = await roomRequest("/api/rooms", "POST", { name: playerName, character });
      attachRoom(snapshot);
      $("#roomLobbyMessage").textContent = "Bạn là chủ phòng. Chia sẻ QR hoặc mã phòng để mọi người vào.";
    } catch (error) { $("#roomLobbyMessage").textContent = error.message; }
  }

  async function joinRoom(code = $("#roomCodeInput").value) {
    try {
      const roomCode = String(code || "").trim().toUpperCase();
      if (roomCode.length !== 6) throw new Error("Mã phòng cần có 6 ký tự.");
      playerName = ($("#playerName").value || "").trim() || `Chiến sĩ ${roomCode.slice(-2)}`;
      const character = document.querySelector('input[name="playerCharacter"]:checked')?.value || "vn";
      $("#roomLobbyMessage").textContent = "Đang vào phòng…";
      const snapshot = await roomRequest(`/api/rooms/${roomCode}/join`, "POST", { name: playerName, character });
      attachRoom(snapshot);
      $("#roomLobbyMessage").textContent = "Đã vào phòng. Chờ chủ phòng bắt đầu.";
    } catch (error) { $("#roomLobbyMessage").textContent = error.message; }
  }

  $("#btnCreateRoom").addEventListener("click", createRoom);
  $("#btnJoinRoom").addEventListener("click", () => joinRoom());
  $("#roomCodeInput").addEventListener("input", event => { event.target.value = event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""); });
  $("#btnStartRoom").addEventListener("click", async () => {
    if (!roomClient?.host) return;
    try {
      await roomRequest(`/api/rooms/${roomClient.code}/start`, "POST", { playerId: roomClient.playerId });
      await pollRoom();
    } catch (error) { $("#roomLobbyMessage").textContent = error.message; }
  });
  const inviteCode = new URLSearchParams(window.location.search).get("room");
  if (inviteCode) {
    $("#roomCodeInput").value = inviteCode.toUpperCase();
    $("#roomLobbyMessage").textContent = "Đã điền mã phòng từ QR. Nhập tên người chơi rồi bấm Vào phòng.";
  } else {
    try {
      const savedRoom = JSON.parse(sessionStorage.getItem("vnr202_room") || "null");
      if (savedRoom?.code && savedRoom?.playerId) {
        roomClient = savedRoom;
        roomRequest(`/api/rooms/${savedRoom.code}?playerId=${encodeURIComponent(savedRoom.playerId)}`)
          .then(attachRoom)
          .catch(error => { $("#roomLobbyMessage").textContent = error.message; });
      }
    } catch (_) {}
  }

  $("#btnClearBoard").addEventListener("click", () => {
    localStorage.removeItem(LB_KEY);
    renderLeaderboard();
  });

  renderLeaderboard();

  // =========================================================================
  // SHARED QUIZ MODAL
  // =========================================================================
  let modalCallback = null;
  let modalAnswered = false;

  function nextQuestionFromBank() {
    if (quizQueue.length === 0) {
      quizQueue = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5);
    }
    return quizQueue.pop();
  }

  function openQuizModal({ title, sub, rewardLabel, onComplete }) {
    const q = nextQuestionFromBank();
    modalCallback = onComplete;
    modalAnswered = false;

    $("#mgModalTitle").textContent = title || "Trả lời câu hỏi VNR202";
    $("#mgModalSub").textContent = sub || "Trả lời đúng để nhận phần thưởng";
    $("#mgQSection").textContent = q.sectionLabel;
    const diff = $("#mgQDiff");
    diff.textContent = q.difficultyLabel;
    diff.className = `badge badge-diff ${q.difficulty}`;
    $("#mgQText").textContent = q.question;
    $("#mgFeedbackPanel").classList.add("hidden");

    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correct }));
    indexed.sort(() => Math.random() - 0.5);

    const list = $("#mgOptionsList");
    list.innerHTML = "";
    indexed.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.innerHTML = `<span class="opt-key">${OPT_LETTERS[idx]}</span><span>${escapeHtml(opt.text)}</span>`;
      btn.addEventListener("click", () => {
        if (modalAnswered) return;
        modalAnswered = true;
        const buttons = $$("#mgOptionsList .option-btn");
        buttons.forEach((b, i) => {
          b.disabled = true;
          if (indexed[i].isCorrect) b.classList.add("correct");
          else if (i === idx) b.classList.add("wrong");
        });

        const header = $("#mgFeedbackHeader");
        header.className = `feedback-header ${opt.isCorrect ? "is-correct" : "is-wrong"}`;
        $("#mgFeedbackStatus").textContent = opt.isCorrect ? "✓ Chính xác!" : "✕ Chưa chính xác!";
        $("#mgFeedbackReward").textContent = opt.isCorrect ? rewardLabel : "Không nhận được thưởng";
        $("#mgFeedbackExplain").textContent = q.explanation;
        $("#mgFeedbackSource").textContent = `Nguồn: ${q.source}`;
        $("#mgFeedbackPanel").classList.remove("hidden");
        $("#mgFeedbackPanel").dataset.ok = opt.isCorrect ? "1" : "0";
      });
      list.appendChild(btn);
    });

    $("#mgQuizModal").classList.remove("hidden");
  }

  function closeQuizModal(triggerCallback) {
    $("#mgQuizModal").classList.add("hidden");
    if (triggerCallback && modalCallback) {
      const ok = $("#mgFeedbackPanel").dataset.ok === "1";
      const cb = modalCallback;
      modalCallback = null;
      cb(ok);
    } else {
      modalCallback = null;
    }
  }

  $("#btnMgContinue").addEventListener("click", () => closeQuizModal(true));
  $("#btnCloseMgModal").addEventListener("click", () => closeQuizModal(modalAnswered));

  // =========================================================================
  // VÒNG 1: PHÒNG KHÔNG (3 PHÚT, 68 B-52, KHỞI ĐẦU 5 ĐẠN)
  // =========================================================================
  const B52_DURATION_SEC = 180;
  const B52_TOTAL_PLANES = 68;
  const POINTS_PER_B52 = 20;

  let b52Down = 0;
  let b52Ammo = 5;
  let b52TimeLeft = B52_DURATION_SEC;
  let b52Over = false;
  let b52AngleDeg = 90;
  let b52Planes = [];
  let b52FallingPlanes = [];
  let b52Missiles = [];
  let b52Explosions = [];
  let b52RafId = null;
  let b52TimerId = null;
  let b52SpawnTimer = 0;
  let b52AdvanceTimerId = null;

  function formatMMSS(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function initB52() {
    b52StopAll();
    b52Down = 0;
    b52Ammo = 5;
    b52TimeLeft = B52_DURATION_SEC;
    b52Over = false;
    clearTimeout(b52AdvanceTimerId);
    b52AngleDeg = 90;
    b52Planes = [];
    b52FallingPlanes = [];
    b52Missiles = [];
    b52Explosions = [];
    b52SpawnTimer = 0;

    $("#b52WinOverlay").classList.add("hidden");
    $("#b52AngleRange").value = 90;
    $("#b52AngleVal").textContent = "90°";
    updateB52Hud();

    for (let i = 0; i < 4; i++) spawnB52(true);

    b52TimerId = setInterval(() => {
      if (b52Over) return;
      if (!$("#mgQuizModal").classList.contains("hidden")) return; // Tạm dừng khi đang đọc câu hỏi
      b52TimeLeft--;
      updateB52Hud();
      if (b52TimeLeft <= 0) {
        finishB52Round();
      }
    }, 1000);

    b52StartLoop();
  }

  function finishB52Round() {
    b52Over = true;
    clearInterval(b52TimerId);
    b52TimerId = null;
    const totalPts = b52Down * POINTS_PER_B52;
    const clearedAllPlanes = b52Down >= B52_TOTAL_PLANES;
    $("#b52WinOverlay h2").textContent = clearedAllPlanes ? "🎯 ĐÃ BẮN HẠ ĐỦ 68 B-52!" : "⏱️ HẾT GIỜ VÒNG 1!";
    $("#b52WinStats").textContent = clearedAllPlanes
      ? `Bạn đã bắn hạ đủ ${B52_TOTAL_PLANES} chiếc B-52, nhận ${totalPts.toLocaleString("vi-VN")} điểm. Đang chuyển sang Vòng 2...`
      : `Hết 3 phút: bạn bắn rơi ${b52Down}/${B52_TOTAL_PLANES} chiếc B-52 (${totalPts.toLocaleString("vi-VN")} điểm). Đang chuyển sang Vòng 2...`;
    $("#b52WinOverlay").classList.remove("hidden");
    b52AdvanceTimerId = setTimeout(startRound2, 3500);
  }

  function updateB52Hud() {
    $("#b52Timer").textContent = formatMMSS(b52TimeLeft);
    $("#b52DownCount").textContent = `${b52Down}/${B52_TOTAL_PLANES}`;
    $("#b52Score").textContent = (b52Down * POINTS_PER_B52).toLocaleString("vi-VN");
    $("#b52AmmoCount").textContent = `${b52Ammo} 🚀`;
  }

  function spawnB52(randomX = false) {
    // Keep up to 68 unshot bomber targets in the round.
    if (b52Down + b52Planes.length >= B52_TOTAL_PLANES) return;
    const dir = Math.random() < 0.5 ? 1 : -1;
    const y = 55 + Math.random() * 210;
    const speed = (1.35 + Math.random() * 1.65) * dir;
    const x = randomX ? 80 + Math.random() * 800 : dir === 1 ? 50 : 910;
    b52Planes.push({ x, y, speed, dir });
  }

  function fireMissile() {
    if (b52Over) return;
    if (b52Ammo <= 0) {
      openB52ReloadQuiz();
      return;
    }
    b52Ammo--;
    updateB52Hud();
    const rad = (b52AngleDeg * Math.PI) / 180;
    const speed = 12;
    b52Missiles.push({
      x: 480 + Math.cos(rad) * 34,
      y: 465 - Math.sin(rad) * 34,
      vx: Math.cos(rad) * speed,
      vy: -Math.sin(rad) * speed,
      trail: []
    });
  }

  function openB52ReloadQuiz() {
    if (b52Over) return;
    openQuizModal({
      title: "Hết đạn! Trả lời câu hỏi để nạp (+5 viên đạn)",
      sub: "Mỗi câu trả lời đúng sẽ nhận được 5 viên đạn bắn B52!",
      rewardLabel: "+5 Viên đạn 🚀",
      onComplete: (ok) => {
        if (ok) {
          b52Ammo += 5;
          updateB52Hud();
        }
      }
    });
  }

  function drawPlaneShape(ctx, x, y, dir, angleTilt, isBurning) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angleTilt);
    if (dir === -1) ctx.scale(-1, 1);
    // Simple, familiar top-view airplane silhouette with a clear nose, wings and tail.
    ctx.fillStyle = isBurning ? "#bd7550" : "#84929a";
    ctx.beginPath();
    ctx.moveTo(46,0); ctx.lineTo(35,-4); ctx.lineTo(8,-5);
    ctx.lineTo(-17,-23); ctx.lineTo(-28,-24); ctx.lineTo(-19,-5);
    ctx.lineTo(-37,-8); ctx.lineTo(-46,-15); ctx.lineTo(-48,-13);
    ctx.lineTo(-39,-2); ctx.lineTo(-39,2); ctx.lineTo(-48,13);
    ctx.lineTo(-46,15); ctx.lineTo(-37,8); ctx.lineTo(-19,5);
    ctx.lineTo(-28,24); ctx.lineTo(-17,23); ctx.lineTo(8,5);
    ctx.lineTo(35,4); ctx.closePath(); ctx.fill();
    // Long fuselage and simple cockpit mark.
    ctx.fillStyle = isBurning ? "#d8a17c" : "#c0c8ca";
    ctx.beginPath(); ctx.moveTo(48,0); ctx.lineTo(39,-3); ctx.lineTo(-39,-2.5);
    ctx.lineTo(-45,0); ctx.lineTo(-39,2.5); ctx.lineTo(39,3); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#273640";
    ctx.beginPath(); ctx.ellipse(39,0,5,2,0,0,Math.PI*2); ctx.fill();
    // Four paired engine marks keep the B-52 identity without a detailed 3D model.
    ctx.fillStyle = "#36434a";
    [[-12,-17],[-2,-11],[-12,17],[-2,11]].forEach(([ex,ey]) => {
      ctx.beginPath(); ctx.ellipse(ex,ey,4,2.4,0,0,Math.PI*2); ctx.fill();
    });
    ctx.fillStyle = "#b83c32"; ctx.fillRect(-25,-2,5,4);

    if (isBurning) {
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.arc(-23, 0, 7 + Math.random() * 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function b52StartLoop() {
    if (b52RafId) cancelAnimationFrame(b52RafId);
    const canvas = $("#b52Canvas");
    const ctx = canvas.getContext("2d");

    function frame() {
      if (!b52Over) {
        b52SpawnTimer++;
        if (b52SpawnTimer > 50 && b52Planes.length < 7 && b52Down < B52_TOTAL_PLANES) {
          spawnB52(false);
          b52SpawnTimer = 0;
        }

        // Keep every unshot bomber in the fight: turn it around at the screen edges
        // instead of removing it when it flies offscreen.
        b52Planes.forEach((p) => {
          p.x += p.speed;
          if (p.x < 50) {
            p.x = 50;
            p.speed = Math.abs(p.speed);
            p.dir = 1;
          } else if (p.x > 910) {
            p.x = 910;
            p.speed = -Math.abs(p.speed);
            p.dir = -1;
          }
        });

        for (let i = b52Missiles.length - 1; i >= 0; i--) {
          const m = b52Missiles[i];
          m.trail.push({ x: m.x, y: m.y });
          if (m.trail.length > 10) m.trail.shift();
          m.x += m.vx;
          m.y += m.vy;

          let hitIdx = -1;
          for (let j = 0; j < b52Planes.length; j++) {
            const p = b52Planes[j];
            if (Math.abs(m.x - p.x) < 38 && Math.abs(m.y - p.y) < 20) {
              hitIdx = j;
              break;
            }
          }
          if (hitIdx !== -1) {
            const hit = b52Planes[hitIdx];
            b52Planes.splice(hitIdx, 1);
            b52Missiles.splice(i, 1);
            b52Explosions.push({ x: hit.x, y: hit.y, r: 8, alpha: 1 });
            // Máy bay trúng đạn bốc cháy & rơi xuống đất!
            b52FallingPlanes.push({
              x: hit.x,
              y: hit.y,
              vx: hit.speed * 0.65,
              vy: 1.5,
              dir: hit.dir,
              tilt: hit.dir * 0.25
            });
            b52Down++;
            updateB52Hud();
            if (b52Down >= B52_TOTAL_PLANES) {
              finishB52Round();
            }
            continue;
          }

          if (m.x < -20 || m.x > 980 || m.y < -20) {
            b52Missiles.splice(i, 1);
          }
        }
      }

      // Cập nhật máy bay đang rơi xuống
      for (let i = b52FallingPlanes.length - 1; i >= 0; i--) {
        const fp = b52FallingPlanes[i];
        fp.x += fp.vx;
        fp.y += fp.vy;
        fp.vy += 0.22; // gia tốc rơi
        fp.tilt += fp.dir * 0.025;
        if (fp.y >= 464) {
          b52Explosions.push({ x: fp.x, y: 462, r: 14, alpha: 1 });
          b52FallingPlanes.splice(i, 1);
        }
      }

      for (let i = b52Explosions.length - 1; i >= 0; i--) {
        const ex = b52Explosions[i];
        ex.r += 2.2;
        ex.alpha -= 0.04;
        if (ex.alpha <= 0) b52Explosions.splice(i, 1);
      }

      // Draw
      const grad = ctx.createLinearGradient(0, 0, 0, 500);
      grad.addColorStop(0, "#040812");
      grad.addColorStop(1, "#121e36");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 960, 500);

      // Night sky above a Vietnamese air-defense trench.
      ctx.save();
      ctx.fillStyle = "rgba(220, 230, 210, 0.10)";
      ctx.beginPath();
      ctx.moveTo(105, 468); ctx.lineTo(270, 35); ctx.lineTo(325, 35);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(845, 468); ctx.lineTo(640, 18); ctx.lineTo(690, 18);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(239,226,175,.75)";
      [[90,55],[225,92],[398,48],[704,75],[875,112],[550,127]].forEach(([sx,sy])=>{ctx.beginPath();ctx.arc(sx,sy,1.5,0,Math.PI*2);ctx.fill();});
      ctx.fillStyle = "#182c24"; ctx.beginPath(); ctx.moveTo(0,340); ctx.quadraticCurveTo(130,265,270,335); ctx.quadraticCurveTo(400,280,540,340); ctx.quadraticCurveTo(710,260,960,330); ctx.lineTo(960,466); ctx.lineTo(0,466); ctx.fill();
      ctx.fillStyle = "rgba(255,185,75,.24)";ctx.beginPath();ctx.arc(755,329,29,0,Math.PI*2);ctx.fill();ctx.fillStyle="#ed8b36";ctx.beginPath();ctx.arc(755,329,11,0,Math.PI*2);ctx.fill();
      ctx.restore();

      // Earthworks, sandbags, a flag and a helmeted soldier holding a rifle.
      ctx.fillStyle = "#342c20";ctx.fillRect(0,432,960,68);ctx.fillStyle="#81724b";
      for(let bx=0;bx<960;bx+=70){ctx.beginPath();ctx.ellipse(bx+28,446,34,13,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#514630";ctx.lineWidth=2;ctx.stroke();}
      ctx.fillStyle="#263427";ctx.fillRect(0,462,960,38);
      ctx.strokeStyle="#b9aa79";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(80,365);ctx.lineTo(80,278);ctx.stroke();ctx.fillStyle="#b83c32";ctx.fillRect(82,280,57,35);ctx.fillStyle="#f2d35c";ctx.font="22px sans-serif";ctx.fillText("★",99,306);
      ctx.fillStyle="#334b35";ctx.beginPath();ctx.ellipse(790,433,21,29,0,0,Math.PI*2);ctx.fill();ctx.fillStyle="#536b42";ctx.fillRect(769,401,42,31);
      ctx.fillStyle="#c3a77c";ctx.beginPath();ctx.arc(790,390,14,0,Math.PI*2);ctx.fill();ctx.fillStyle="#4c623c";ctx.beginPath();ctx.ellipse(790,380,20,8,0,Math.PI,Math.PI*2);ctx.fill();ctx.fillRect(774,379,32,5);
      ctx.strokeStyle="#b9aa79";ctx.lineWidth=5;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(784,405);ctx.lineTo(750,375);ctx.lineTo(723,337);ctx.stroke();ctx.fillStyle="#3f463d";ctx.fillRect(708,329,48,6);ctx.fillRect(745,329,8,13);
      ctx.fillStyle="rgba(231,224,196,.72)";ctx.font="bold 12px sans-serif";ctx.fillText("TRẬN ĐỊA PHÒNG KHÔNG",18,489);

      b52Planes.forEach((p) => drawPlaneShape(ctx, p.x, p.y, p.dir, 0, false));
      b52FallingPlanes.forEach((fp) => drawPlaneShape(ctx, fp.x, fp.y, fp.dir, fp.tilt, true));

      b52Missiles.forEach((m) => {
        ctx.strokeStyle = "rgba(245, 158, 11, 0.65)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        m.trail.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.lineTo(m.x, m.y);
        ctx.stroke();

        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(m.x, m.y, 4, 0, Math.PI * 2);
        ctx.fill();
      });

      b52Explosions.forEach((ex) => {
        ctx.fillStyle = `rgba(249, 115, 22, ${ex.alpha})`;
        ctx.beginPath();
        ctx.arc(ex.x, ex.y, ex.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(253, 224, 71, ${ex.alpha})`;
        ctx.beginPath();
        ctx.arc(ex.x, ex.y, ex.r * 0.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Launcher
      const rad = (b52AngleDeg * Math.PI) / 180;
      ctx.save();
      ctx.translate(480, 468);
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(rad) * 180, -Math.sin(rad) * 180);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(rad) * 38, -Math.sin(rad) * 38);
      ctx.stroke();

      ctx.fillStyle = "#10b981";
      ctx.beginPath();
      ctx.arc(0, 0, 18, Math.PI, 0);
      ctx.fill();
      ctx.restore();

      if (b52Ammo <= 0 && !b52Over) {
        ctx.fillStyle = "rgba(253, 224, 71, 0.94)";
        ctx.font = "bold 16px 'Be Vietnam Pro', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Hết đạn! Bấm '+ Nạp Đạn' hoặc click bầu trời để trả lời câu hỏi (+5 viên đạn)", 480, 435);
      }

      b52RafId = requestAnimationFrame(frame);
    }

    b52RafId = requestAnimationFrame(frame);
  }

  function b52StopAll() {
    clearTimeout(b52AdvanceTimerId);
    b52AdvanceTimerId = null;
    if (b52RafId) {
      cancelAnimationFrame(b52RafId);
      b52RafId = null;
    }
    if (b52TimerId) {
      clearInterval(b52TimerId);
      b52TimerId = null;
    }
  }

  $("#b52AngleRange").addEventListener("input", (e) => {
    b52AngleDeg = Number(e.target.value);
    $("#b52AngleVal").textContent = `${b52AngleDeg}°`;
  });

  $("#b52Canvas").addEventListener("mousemove", (e) => {
    const rect = e.target.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 960;
    const y = ((e.clientY - rect.top) / rect.height) * 500;
    const dx = x - 480;
    const dy = 468 - y;
    if (dy > 15) {
      let deg = Math.round((Math.atan2(dy, dx) * 180) / Math.PI);
      deg = Math.max(18, Math.min(162, deg));
      b52AngleDeg = deg;
      $("#b52AngleRange").value = deg;
      $("#b52AngleVal").textContent = `${deg}°`;
    }
  });

  $("#b52Canvas").addEventListener("click", (e) => {
    const rect = e.target.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 960;
    const y = ((e.clientY - rect.top) / rect.height) * 500;
    const dx = x - 480;
    const dy = 468 - y;
    if (dy > 15) {
      let deg = Math.round((Math.atan2(dy, dx) * 180) / Math.PI);
      b52AngleDeg = Math.max(18, Math.min(162, deg));
      $("#b52AngleRange").value = b52AngleDeg;
      $("#b52AngleVal").textContent = `${b52AngleDeg}°`;
    }
    fireMissile();
  });

  $("#btnB52Fire").addEventListener("click", fireMissile);
  $("#btnB52Reload").addEventListener("click", openB52ReloadQuiz);
  $("#btnB52Restart").addEventListener("click", initB52);

  // =========================================================================
  // VÒNG 2: ĐỊA ĐẠO (MÊ CUNG 17x17)
  // =========================================================================
  const MAZE_SIZE = 17;
  let mazeMap = [];
  let playerPos = { r: 1, c: 1 };
  let enemyPos = { r: MAZE_SIZE - 2, c: MAZE_SIZE - 2 };
  let mazeSteps = 0;
  let mazeGatesOpened = 0;
  let mazeOver = false;
  let mazeScore = 0;
  let mazeScoreRecorded = false;

  function makeMazeRandom(seed) {
    let state = (Number(seed) >>> 0) || Math.floor(Math.random() * 0xffffffff);
    return () => {
      state = (state + 0x6d2b79f5) >>> 0;
      let value = state;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }

  function generateMaze(seed) {
    const random = makeMazeRandom(seed);
    const map = Array.from({ length: MAZE_SIZE }, () => Array(MAZE_SIZE).fill(0));
    const stack = [{ r: 1, c: 1 }];
    map[1][1] = 1;
    while (stack.length) {
      const current = stack[stack.length - 1];
      const neighbors = [[-2,0],[2,0],[0,-2],[0,2]]
        .map(([dr,dc]) => ({ r: current.r + dr, c: current.c + dc, dr, dc }))
        .filter(next => next.r > 0 && next.r < MAZE_SIZE - 1 && next.c > 0 && next.c < MAZE_SIZE - 1 && map[next.r][next.c] === 0)
        .sort(() => random() - 0.5);
      if (!neighbors.length) { stack.pop(); continue; }
      const next = neighbors[0];
      map[current.r + next.dr / 2][current.c + next.dc / 2] = 1;
      map[next.r][next.c] = 1;
      stack.push({ r: next.r, c: next.c });
    }

    // A few breached walls create loops, side passages and choices under pressure.
    for (let r = 1; r < MAZE_SIZE - 1; r += 2) {
      for (let c = 1; c < MAZE_SIZE - 1; c += 2) {
        if (c + 2 < MAZE_SIZE - 1 && map[r][c + 1] === 0 && random() < 0.16) map[r][c + 1] = 1;
        if (r + 2 < MAZE_SIZE - 1 && map[r + 1][c] === 0 && random() < 0.16) map[r + 1][c] = 1;
      }
    }
    map[MAZE_SIZE - 2][MAZE_SIZE - 2] = 3;
    return map;
  }

  function initMaze(seed = roomClient?.seed) {
    mazeMap = generateMaze(seed || Math.floor(Math.random() * 0xffffffff));
    playerPos = { r: 1, c: 1 };
    const distances = new Map([["1,1", 0]]);
    const queue = [{ r: 1, c: 1 }];
    for (let i = 0; i < queue.length; i++) {
      const current = queue[i];
      for (const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
        const r = current.r + dr, c = current.c + dc, key = `${r},${c}`;
        if (mazeMap[r]?.[c] === 1 && !distances.has(key)) {
          distances.set(key, distances.get(`${current.r},${current.c}`) + 1);
          queue.push({ r, c });
        }
      }
    }
    const farCells = [...distances.entries()]
      .filter(([key]) => key !== "1,1" && key !== `${MAZE_SIZE - 2},${MAZE_SIZE - 2}`)
      .sort((a,b) => b[1] - a[1]);
    const farthestDistance = farCells[0]?.[1] || 0;
    const farthestCells = farCells.filter(([,distance]) => distance === farthestDistance);
    const enemyCell = farthestCells[Math.floor(makeMazeRandom((seed || 1) ^ 0x9e3779b9)() * farthestCells.length)] || { r: MAZE_SIZE - 2, c: 1 };
    const enemyCoords = enemyCell[0].split(",").map(Number);
    enemyPos = { r: enemyCoords[0], c: enemyCoords[1] };
    // Five locked tunnel gates force a few risky quiz stops during the chase.
    const gateRandom = makeMazeRandom((seed || 17) + 13579);
    const gateCells = [...distances.keys()]
      .filter(key => key !== "1,1" && key !== `${enemyPos.r},${enemyPos.c}` && key !== `${MAZE_SIZE - 2},${MAZE_SIZE - 2}`)
      .sort(() => gateRandom() - 0.5);
    gateCells.slice(0, 5).forEach(key => {
      const [r,c] = key.split(",").map(Number);
      if (mazeMap[r][c] === 1) mazeMap[r][c] = 2;
    });
    mazeMap[MAZE_SIZE - 2][MAZE_SIZE - 2] = 3;
    mazeSteps = 0;
    mazeGatesOpened = 0;
    mazeOver = false;
    mazeScore = 0;
    mazeScoreRecorded = false;
    $("#mazeOverlay").classList.add("hidden");
    $("#btnToRound3").classList.add("hidden");
    $("#mazeRoomScoreBox").classList.toggle("hidden", !roomClient);
    const chosenRole = getPlayerCharacter();
    const pursuerRole = chosenRole === "us" ? "vn" : "us";
    $("#mazeRoleHint").textContent = `Bạn điều khiển ${characterName(chosenRole)}; ${characterName(pursuerRole)} truy đuổi phía sau. Tìm cửa thoát qua mê cung và các chốt câu hỏi.`;
    renderMaze();
  }

  function soldierSprite(character) {
    if (character === "us") {
      return '<svg viewBox="0 0 32 32" role="img" aria-label="Lính Mỹ"><path fill="#766244" d="M8 17h16l4 13H4z"/><path fill="#927a51" d="M7 19 2 24l3 3 6-5m14-3 5 5-3 3-6-5"/><circle cx="16" cy="12" r="5.5" fill="#d2a67f"/><path fill="#806b43" d="M8 10a8 7 0 0 1 16 0z"/><path fill="#b5a477" d="M7 9q9-8 18 0v2H7z"/><path stroke="#272820" stroke-width="2" stroke-linecap="round" d="m21 18 8-5m-2 1 2 3"/></svg>';
    }
    return '<svg viewBox="0 0 32 32" role="img" aria-label="Chiến sĩ Việt Nam"><path fill="#526d43" d="M8 17h16l4 13H4z"/><path fill="#708a53" d="M7 19 2 24l3 3 6-5m14-3 5 5-3 3-6-5"/><circle cx="16" cy="12" r="5.5" fill="#c8956f"/><path fill="#354c33" d="M8 10a8 7 0 0 1 16 0z"/><path fill="#c9b35a" d="M10 9h12v2H10z"/><path stroke="#222820" stroke-width="2" stroke-linecap="round" d="m21 18 8-5m-2 1 2 3"/></svg>';
  }

  function renderMaze() {
    $("#mazeSteps").textContent = mazeSteps;
    $("#mazeGates").textContent = mazeGatesOpened;

    const grid = $("#mazeGrid");
    grid.innerHTML = "";
    for (let r = 0; r < MAZE_SIZE; r++) {
      for (let c = 0; c < MAZE_SIZE; c++) {
        const cell = document.createElement("div");
        const val = mazeMap[r][c];
        let cls = "maze-cell ";
        let icon = "";

        if (playerPos.r === r && playerPos.c === c) {
          cls += "player";
          icon = soldierSprite(getPlayerCharacter());
        } else if (enemyPos.r === r && enemyPos.c === c) {
          cls += "enemy";
          icon = soldierSprite(getPlayerCharacter() === "us" ? "vn" : "us");
        } else if (val === 0) {
          cls += "wall";
        } else if (val === 2) {
          cls += "gate";
          icon = "❓";
        } else if (val === 3) {
          cls += "exit";
          icon = "🚪";
        } else {
          cls += "path";
        }
        cell.className = cls;
        cell.innerHTML = icon;
        grid.appendChild(cell);
      }
    }
  }

  function moveMazeEnemy() {
    const queue = [{ r: enemyPos.r, c: enemyPos.c, firstStep: null }];
    const visited = new Set([`${enemyPos.r},${enemyPos.c}`]);
    const dirs = [[-1,0],[1,0],[0,-1],[0,1]];

    let chosen = null;
    while (queue.length > 0) {
      const cur = queue.shift();
      if (cur.r === playerPos.r && cur.c === playerPos.c) {
        chosen = cur.firstStep;
        break;
      }
      for (const [dr, dc] of dirs) {
        const nr = cur.r + dr;
        const nc = cur.c + dc;
        const key = `${nr},${nc}`;
        if (nr >= 0 && nr < MAZE_SIZE && nc >= 0 && nc < MAZE_SIZE && mazeMap[nr][nc] !== 0 && !visited.has(key)) {
          visited.add(key);
          queue.push({ r: nr, c: nc, firstStep: cur.firstStep || { r: nr, c: nc } });
        }
      }
    }

    if (chosen) enemyPos = chosen;
  }

  function checkMazeEnd() {
    if (playerPos.r === enemyPos.r && playerPos.c === enemyPos.c) {
      mazeOver = true;
      $("#btnToRound3").classList.add("hidden");
      const pursuer = characterName(getPlayerCharacter() === "us" ? "vn" : "us");
      $("#mazeOverlayTitle").textContent = `💥 ${pursuer.toUpperCase()} BẮT KỊP!`;
      $("#mazeOverlayDesc").textContent = `Bạn đã đi được ${mazeSteps} bước và mở ${mazeGatesOpened} chốt câu hỏi. Hãy thử lại!`;
      $("#mazeOverlay").classList.remove("hidden");
      return true;
    }
    if (mazeMap[playerPos.r][playerPos.c] === 3) {
      mazeOver = true;
      $("#btnToRound3").classList.remove("hidden");
      $("#mazeOverlayTitle").textContent = "🎉 HOÀN THÀNH VÒNG 2: THOÁT KHỎI ĐỊA ĐẠO!";
      $("#mazeOverlayDesc").textContent = `Bạn đã vượt qua ${mazeGatesOpened} chốt trong ${mazeSteps} bước. Đang xếp hạng…`;
      $("#mazeOverlay").classList.remove("hidden");
      finishMazeScore();
      return true;
    }
    return false;
  }

  async function finishMazeScore() {
    if (mazeScoreRecorded) return;
    mazeScoreRecorded = true;
    let rank = 1;
    mazeScore = 1000;
    if (roomClient) {
      try {
        const snapshot = await roomRequest(`/api/rooms/${roomClient.code}/complete`, "POST", { playerId: roomClient.playerId, stage: "maze" });
        const me = snapshot.players.find(player => player.id === snapshot.playerId);
        rank = me?.maze?.rank || 1;
        mazeScore = me?.maze?.points ?? 1000;
        updateRoomSnapshot(snapshot);
      } catch (error) {
        $("#mazeRankSummary").textContent = `${error.message} Điểm tạm tính: 1000.`;
      }
    }
    $("#mazeRankSummary").textContent = roomClient
      ? `Bạn về hạng ${rank}, nhận ${mazeScore} điểm. Mỗi thứ hạng sau giảm 5 điểm.`
      : `Bạn hoàn thành đầu tiên: +${mazeScore} điểm.`;
    $("#mazeOverlayDesc").textContent = `Vượt ${mazeGatesOpened} chốt trong ${mazeSteps} bước • Hạng ${rank} • ${mazeScore} điểm. ${roomClient ? "Chờ chủ phòng đưa mọi người sang Vòng 3." : "Sẵn sàng tiến vào Vòng 3!"}`;
  }

  function attemptMazeMove(dir) {
    if (mazeOver || !$("#mgQuizModal").classList.contains("hidden")) return;
    const delta = { up: [-1,0], down: [1,0], left: [0,-1], right: [0,1] }[dir];
    if (!delta) return;

    const nr = playerPos.r + delta[0];
    const nc = playerPos.c + delta[1];
    if (nr < 0 || nr >= MAZE_SIZE || nc < 0 || nc >= MAZE_SIZE || mazeMap[nr][nc] === 0) return;

    const targetVal = mazeMap[nr][nc];
    if (targetVal === 2) {
      openQuizModal({
        title: "Chốt chặn Địa đạo!",
        sub: "Trả lời ĐÚNG để mở đường đi tiếp. Trả lời SAI bạn phải đứng tại chỗ (địch vẫn tiến 1 bước)!",
        rewardLabel: "Mở khóa đường hầm 🔓",
        onComplete: (ok) => {
          if (ok) {
            mazeMap[nr][nc] = 1;
            mazeGatesOpened++;
            playerPos = { r: nr, c: nc };
            mazeSteps++;
          }
          moveMazeEnemy();
          renderMaze();
          checkMazeEnd();
        }
      });
    } else {
      playerPos = { r: nr, c: nc };
      mazeSteps++;
      if (!checkMazeEnd()) {
        moveMazeEnemy();
        renderMaze();
        checkMazeEnd();
      } else {
        renderMaze();
      }
    }
  }

  $$(".dpad-btn").forEach((btn) => {
    btn.addEventListener("click", () => attemptMazeMove(btn.dataset.dir));
  });
  $("#btnMazeReset").addEventListener("click", initMaze);
  $("#btnMazePlayAgain").addEventListener("click", initMaze);

  // =========================================================================
  // VÒNG 3: GHÉP HÌNH 3x3 & ĐOÁN TÊN ẢNH
  // =========================================================================
  let puzzleTiles = [0,1,2,3,4,5,6,7,8];
  let puzzleMoves = 10;

  function initPuzzle() {
    puzzleMoves = 10;
    puzzlePoints = 0;
    puzzleFinished = false;
    $("#puzzleGuessSelect").value = "";
    $("#puzzleResultMsg").classList.add("hidden");
    $("#campaignWinOverlay").classList.add("hidden");
    shufflePuzzleSolvable();
    renderPuzzle();
  }

  function shufflePuzzleSolvable() {
    puzzleTiles = [0,1,2,3,4,5,6,7,8];
    let emptyIdx = 8;
    let prevIdx = -1;
    for (let i = 0; i < 42; i++) {
      const neighbors = getPuzzleNeighbors(emptyIdx).filter((n) => n !== prevIdx);
      const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
      [puzzleTiles[emptyIdx], puzzleTiles[pick]] = [puzzleTiles[pick], puzzleTiles[emptyIdx]];
      prevIdx = emptyIdx;
      emptyIdx = pick;
    }
  }

  function getPuzzleNeighbors(idx) {
    const r = Math.floor(idx / 3);
    const c = idx % 3;
    const list = [];
    if (r > 0) list.push(idx - 3);
    if (r < 2) list.push(idx + 3);
    if (c > 0) list.push(idx - 1);
    if (c < 2) list.push(idx + 1);
    return list;
  }

  function countPuzzleCorrect() {
    let ok = 0;
    for (let i = 0; i < 8; i++) {
      if (puzzleTiles[i] === i) ok++;
    }
    return ok;
  }

  function renderPuzzle() {
    $("#puzzleMoves").textContent = puzzleMoves;
    $("#puzzleCorrectCount").textContent = `${countPuzzleCorrect()} / 8`;

    const grid = $("#puzzleGrid");
    grid.innerHTML = "";
    if ($("#togglePuzzleNumbers").checked) grid.classList.remove("hide-nums");
    else grid.classList.add("hide-nums");

    puzzleTiles.forEach((pieceId, posIdx) => {
      const tile = document.createElement("button");
      tile.type = "button";
      if (pieceId === 8) {
        tile.className = "puzzle-tile empty";
        tile.disabled = true;
      } else {
        tile.className = "puzzle-tile";
        const origR = Math.floor(pieceId / 3);
        const origC = pieceId % 3;
        tile.style.backgroundPosition = `${origC * 50}% ${origR * 50}%`;
        tile.innerHTML = `<span class="tile-num">${pieceId + 1}</span>`;
        tile.addEventListener("click", () => handlePuzzleTileClick(posIdx));
      }
      grid.appendChild(tile);
    });
  }

  function handlePuzzleTileClick(posIdx) {
    const emptyIdx = puzzleTiles.indexOf(8);
    if (!getPuzzleNeighbors(emptyIdx).includes(posIdx)) return;

    if (puzzleMoves <= 0) {
      openPuzzleEarnQuiz();
      return;
    }

    [puzzleTiles[emptyIdx], puzzleTiles[posIdx]] = [puzzleTiles[posIdx], puzzleTiles[emptyIdx]];
    puzzleMoves--;
    renderPuzzle();
  }

  function openPuzzleEarnQuiz() {
    openQuizModal({
      title: "Nhận thêm lượt di chuyển (+5 lượt)",
      sub: "Trả lời đúng câu hỏi VNR202 để nhận thêm 5 lượt ghép hình!",
      rewardLabel: "+5 Lượt di chuyển 🧩",
      onComplete: (ok) => {
        if (ok) {
          puzzleMoves += 5;
          renderPuzzle();
        }
      }
    });
  }

  $("#btnPuzzleEarnMoves").addEventListener("click", openPuzzleEarnQuiz);
  $("#btnPuzzleShuffle").addEventListener("click", initPuzzle);
  $("#togglePuzzleNumbers").addEventListener("change", renderPuzzle);

  $("#btnPuzzleCheckName").addEventListener("click", () => {
    if (puzzleFinished) return;
    const val = $("#puzzleGuessSelect").value;
    const msg = $("#puzzleResultMsg");
    msg.classList.remove("hidden", "ok", "err");

    if (!val) {
      msg.classList.add("err");
      msg.textContent = "Vui lòng chọn tên sự kiện lịch sử trước khi xác nhận!";
      return;
    }
    if (val === "correct") {
      const solved = countPuzzleCorrect() === 8;
      msg.classList.add("ok");
      if (solved) {
        msg.textContent = "🎉 Chính xác! Đang chốt thứ hạng và điểm vòng 3…";
        $("#campaignWinOverlay").classList.remove("hidden");
        finishPuzzleScore();
      } else {
        msg.textContent = "✓ Chính xác tên ảnh: Xe tăng Quân Giải phóng tiến vào Dinh Độc Lập (30/4/1975)! Hãy ghép đủ 8/8 mảnh để hoàn thành Vòng 3 nhé.";
      }
    } else {
      msg.classList.add("err");
      msg.textContent = "✕ Chưa đúng tên bức ảnh! Gợi ý: Quan sát cánh cổng sắt và chiếc xe tăng mang cờ Mặt trận Dân tộc Giải phóng.";
    }
  });

  async function finishPuzzleScore() {
    if (puzzleFinished) return;
    puzzleFinished = true;
    let rank = 1;
    puzzlePoints = 900;
    let finalRoomSummary = "";
    if (roomClient) {
      try {
        const snapshot = await roomRequest(`/api/rooms/${roomClient.code}/complete`, "POST", { playerId: roomClient.playerId, stage: "puzzle" });
        const me = snapshot.players.find(player => player.id === snapshot.playerId);
        rank = me?.puzzle?.rank || 1;
        puzzlePoints = me?.puzzle?.points ?? 900;
        if (snapshot.stage === "done") {
          finalRoomSummary = [...snapshot.players].sort((a,b) => b.score - a.score)
            .map((player,index) => `${index + 1}. ${player.name}: ${player.score} điểm`).join(" • ");
        }
        updateRoomSnapshot(snapshot);
      } catch (error) { $("#puzzleRankSummary").textContent = error.message; }
    }
    const b52Score = b52Down * POINTS_PER_B52;
    const totalScore = b52Score + mazeScore + puzzlePoints;
    $("#puzzleRankSummary").textContent = roomClient
      ? `Bạn về hạng ${rank}, nhận ${puzzlePoints} điểm vòng 3. Tổng điểm: ${totalScore}.`
      : `Hoàn thành vòng ghép hình: +${puzzlePoints} điểm.`;
    $("#campaignWinStats").textContent = finalRoomSummary || (roomClient
      ? `Chúc mừng ${playerName}! Vòng 2: ${mazeScore}đ • Vòng 3: ${puzzlePoints}đ • Tổng: ${totalScore} điểm. Đang chờ các chiến sĩ khác hoàn thành.`
      : `Chúc mừng ${playerName}! Vòng 1: ${b52Score}đ • Vòng 2: ${mazeScore}đ • Vòng 3: ${puzzlePoints}đ • Tổng: ${totalScore} điểm.`);
    saveLeaderboard({ name: playerName, score: totalScore, b52: b52Down, maze: mazeScore, puzzle: puzzlePoints, date: Date.now() });
    renderLeaderboard();
  }

  // =========================================================================
  // LAUNCHERS & KEYBOARD SHORTCUTS
  // =========================================================================
  function startRound1() {
    playerName = ($("#playerName").value || "").trim() || "Chiến sĩ Đổi Mới";
    showMgScreen("screenB52");
    initB52();
  }

  function startRound2() {
    clearTimeout(b52AdvanceTimerId);
    b52AdvanceTimerId = null;
    b52StopAll();
    showMgScreen("screenMaze");
    initMaze();
  }

  async function startRound3() {
    if (roomClient) {
      if (!roomClient.host) return;
      try {
        $("#mazeRankSummary").textContent = "Đang chuyển cả phòng sang Vòng 3…";
        await roomRequest(`/api/rooms/${roomClient.code}/advance`, "POST", { playerId: roomClient.playerId });
        await pollRoom();
      } catch (error) {
        $("#mazeRankSummary").textContent = error.message;
      }
      return;
    }
    b52StopAll();
    showMgScreen("screenPuzzle");
    initPuzzle();
  }

  $("#btnStartCampaign").addEventListener("click", startRound1);
  $("#btnToRound2").addEventListener("click", startRound2);
  $("#btnToRound3").addEventListener("click", startRound3);
  $("#btnCampaignReplay").addEventListener("click", startRound1);

  document.addEventListener("keydown", (e) => {
    if (!$("#refModal").classList.contains("hidden")) {
      if (e.key === "Escape") $("#refModal").classList.add("hidden");
      return;
    }
    if (!$("#mgQuizModal").classList.contains("hidden")) return;

    if ($("#screenB52").classList.contains("active")) {
      if (e.key === "ArrowLeft") {
        b52AngleDeg = Math.min(162, b52AngleDeg + 4);
        $("#b52AngleRange").value = b52AngleDeg;
        $("#b52AngleVal").textContent = `${b52AngleDeg}°`;
      } else if (e.key === "ArrowRight") {
        b52AngleDeg = Math.max(18, b52AngleDeg - 4);
        $("#b52AngleRange").value = b52AngleDeg;
        $("#b52AngleVal").textContent = `${b52AngleDeg}°`;
      } else if (e.key === " ") {
        e.preventDefault();
        fireMissile();
      }
    }

    if ($("#screenMaze").classList.contains("active")) {
      const mapKey = {
        ArrowUp: "up", w: "up", W: "up",
        ArrowDown: "down", s: "down", S: "down",
        ArrowLeft: "left", a: "left", A: "left",
        ArrowRight: "right", d: "right", D: "right"
      };
      if (e.key in mapKey) {
        e.preventDefault();
        attemptMazeMove(mapKey[e.key]);
      }
    }
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
