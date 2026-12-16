(() => {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const OPT_LETTERS = ["A", "B", "C", "D"];
  const LB_KEY = "vnr202_doimoi_leaderboard_v1";
  let quizQueue = [];
  let playerName = "Chiến sĩ Đổi Mới";
  const roomApiBase = window.location.origin;
  let roomClient = null;
  let roomPollId = null;
  let roomEvents = null;
  let roomLastStage = null;
  let roomRenderPromise = Promise.resolve();
  let soloCampaign = false;
  let mazePoints = 0;
  let puzzlePoints = 0;
  let puzzleFinished = false;

  function getPlayerCharacter() {
    return roomClient?.character || document.querySelector('input[name="playerCharacter"]:checked')?.value || "vn";
  }

  function isRoomCampaign() {
    return Boolean(roomClient && !roomClient.host && !soloCampaign);
  }

  function characterName(character) {
    return ({ medic: "Quân y Việt Nam", scout: "Trinh sát Việt Nam", engineer: "Công binh", courier: "Chiến sĩ giao liên", radio: "Chiến sĩ thông tin" })[character] || "Bộ đội Việt Nam";
  }

  function characterAvatar(character) {
    return ({ medic: "🩺🇻🇳", scout: "🧭🇻🇳", engineer: "🛠️🇻🇳", courier: "📯🇻🇳", radio: "📻🇻🇳" })[character] || "🪖🇻🇳";
  }

  // =========================================================================
  // NAVIGATION, REFERENCE MODAL & LEADERBOARD
  // =========================================================================
  function showMgScreen(id) {
    $$("main.screen").forEach((el) => el.classList.remove("active"));
    $(`#${id}`).classList.add("active");
    const audioScene = ({ screenLobby: "lobby", screenBriefing: "lobby", screenB52: "b52", screenMaze: "maze", screenPuzzle: "puzzle" })[id] || null;
    window.VNR202Audio?.setScene(audioScene);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function backToLobby() {
    b52StopAll();
    releaseRoomMembership().then(left => {
      if (!left) return;
      showMgScreen("screenLobby");
      if (window.location.search) history.replaceState({}, "", "/");
    });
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

  async function releaseRoomMembership() {
    if (!roomClient) return true;
    const oldRoom = roomClient;
    try {
      const action = oldRoom.host ? "close" : "leave";
      await roomRequest(`/api/rooms/${oldRoom.code}/${action}`, "POST", { playerId: oldRoom.playerId });
    } catch (error) {
      if (error.message !== "Phòng đã đóng hoặc không tồn tại.") {
        $("#roomLobbyMessage").textContent = error.message;
        return false;
      }
    }
    clearInterval(roomPollId);
    clearInterval(mazeTimerId);
    clearTimeout(mazeShotTimerId);
    clearInterval(puzzleTimerId);
    roomPollId = mazeTimerId = mazeShotTimerId = puzzleTimerId = null;
    roomEvents?.close();
    roomEvents = null;
    roomClient = null;
    roomLastStage = null;
    rememberRoom();
    $("#roomLobbyCard").classList.add("hidden");
    $(".player-entry-fields").classList.remove("hidden");
    $("#characterChoiceGroup").classList.add("hidden");
    $("#btnCheckRoom").classList.remove("hidden");
    $("#btnJoinRoom").classList.add("hidden");
    $("#roomCodeInput").value = "";
    return true;
  }

  function attachRoom(snapshot) {
    soloCampaign = false;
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
      input.disabled = false;
    });
    roomLastStage = null;
    rememberRoom();
    $("#roomLobbyCard").classList.remove("hidden");
    $("#btnCheckRoom").classList.add("hidden");
    $("#btnJoinRoom").classList.add("hidden");
    $("#characterChoiceGroup").classList.add("hidden");
    $(".player-entry-fields").classList.add("hidden");
    $("#roomCodeDisplay").textContent = snapshot.code;
    roomRenderPromise = roomRenderPromise.then(async () => {
      if (!$("#roomQr").dataset.room || $("#roomQr").dataset.room !== snapshot.code) {
        let address = window.location.hostname || "localhost";
        try {
          const info = await roomRequest("/api/info");
          address = info.addresses?.[0] || address;
        } catch (_) {}
        const isLocalPage = ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
        const joinBase = isLocalPage ? `http://${address}:3000` : window.location.origin;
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
      const phase = stage === "b52" ? "Phòng không" : stage === "maze" ? "Địa đạo" : "Chiến dịch";
      const b52Points = player.b52?.points || player.b52Progress?.points || 0;
      const mazeRoundPoints = player.maze?.points || 0;
      const puzzleRoundPoints = player.puzzle?.points || 0;
      const progress = ({ lobby: "Đang chờ", b52: "Đang chơi vòng 1", maze: "Đang chơi vòng 2", puzzle: "Đang chơi vòng 3", done: "Đã xong 3 vòng" })[player.currentStage] || "Đang chơi";
      const roundLabel = `${snapshot.ended ? "Đã kết thúc" : progress} · ${phase}${stageResult?.rank ? ` • hạng vòng ${stageResult.rank}` : ""}`;
      return `<div class="room-rank-row ${player.id === snapshot.playerId ? "is-me" : ""}"><strong>#${index + 1}</strong><span>${escapeHtml(player.name)}<br><small>${roundLabel}</small><br><small>V1 ${b52Points}đ · V2 ${mazeRoundPoints}đ · V3 ${puzzleRoundPoints}đ</small></span><span class="room-rank-points">Tổng ${player.score || 0} điểm</span></div>`;
    }).join("");
  }

  function renderCampaignRoomBoard(snapshot) {
    const board = $("#roomResultsBoard");
    if (!board) return;
    const sorted = [...snapshot.players].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "vi"));
    const stageNames = ({ lobby: "Đang chờ", b52: "Đang chơi vòng 1", maze: "Đang chơi vòng 2", puzzle: "Đang chơi vòng 3", done: "Đã xong 3 vòng" });
    board.innerHTML = sorted.length
      ? sorted.map((player, index) => `<div class="room-rank-row ${player.id === snapshot.playerId ? "is-me" : ""} ${index < 3 && snapshot.ended ? "is-podium" : ""}"><strong>#${index + 1}</strong><span><b>${escapeHtml(player.name)}</b><br><small>${snapshot.ended ? "Đã kết thúc" : stageNames[player.currentStage] || "Đang chơi"}${player.b52Progress ? ` · ${player.b52Progress.down}/68 B-52` : ""}</small><br><small>Vòng 1 ${player.b52?.points || player.b52Progress?.points || 0}đ · Vòng 2 ${player.maze?.points || 0}đ · Vòng 3 ${player.puzzle?.points || 0}đ</small></span><span class="room-rank-points">${player.score || 0} điểm</span></div>`).join("")
      : `<p class="empty-note">Chưa có người chơi trong phòng.</p>`;
    const finished = snapshot.players.filter(player => player.currentStage === "done").length;
    $("#roomResultsStatus").textContent = snapshot.ended
      ? `Chủ phòng đã kết thúc trò chơi · ${snapshot.players.length} người chơi · Top 3 đã chốt.`
      : `${finished}/${snapshot.players.length} người đã hoàn thành 3 vòng · bảng xếp hạng đang cập nhật trực tiếp.`;
    const me = snapshot.players.find(player => player.id === snapshot.playerId);
    const myRank = sorted.findIndex(player => player.id === snapshot.playerId) + 1;
    $("#roomResultsSummary").textContent = me
      ? `Bạn xếp hạng #${myRank} / ${sorted.length} người chơi · Vòng 1 ${me.b52?.points || me.b52Progress?.points || 0}đ · Vòng 2 ${me.maze?.points || 0}đ · Vòng 3 ${me.puzzle?.points || 0}đ · Tổng ${me.score || 0} điểm.`
      : "";
    $("#roomResultsTitle").textContent = snapshot.ended ? "🏆 Bảng xếp hạng cuối cùng" : "🎉 Bạn đã hoàn thành 3 vòng!";
  }

  function updateRoomSnapshot(snapshot) {
    if (!roomClient) return;
    roomClient.host = snapshot.isHost;
    roomClient.seed = snapshot.seed;
    const list = $("#roomLobbyPlayers");
    list.innerHTML = snapshot.players.map(player => `<li class="room-player-entry"><span class="room-avatar">${characterAvatar(player.character)}</span><span><strong>${escapeHtml(player.name)}</strong><br><small>${characterName(player.character)}</small></span><span>✓</span></li>`).join("");
    $("#roomNetworkHint").textContent = `${snapshot.players.length} người chơi đã vào • Mã ${snapshot.code}`;
    $("#roomObserverTitle").classList.toggle("hidden", !roomClient.host);
    $("#roomObserverStatus").classList.toggle("hidden", !roomClient.host);
    $("#roomObserverBoard").classList.toggle("hidden", !roomClient.host);
    const stageName = snapshot.ended ? "Đã kết thúc · Top 3 đã chốt" : ({ lobby: "Đang chờ người chơi", b52: "Vòng 1/3 · Phòng không", maze: "Vòng 2/3 · Địa đạo", puzzle: "Vòng 3/3 · Ghép hình", done: "Mọi người đã hoàn thành · chờ chốt kết quả" })[snapshot.stage] || snapshot.stage;
    $("#roomObserverStatus").textContent = `${stageName} · ${snapshot.players.length} người chơi`;
    const roomRanks = [...snapshot.players].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "vi"));
    $("#roomObserverBoard").innerHTML = roomRanks.length
      ? roomRanks.map((player, index) => `<div class="room-rank-row"><strong>#${index + 1}</strong><span>${characterAvatar(player.character)} ${escapeHtml(player.name)}<br><small>${({ lobby: "Đang chờ", b52: "Đang chơi vòng 1", maze: "Đang chơi vòng 2", puzzle: "Đang chơi vòng 3", done: "Đã xong 3 vòng" })[player.currentStage] || ""} · V1 ${player.b52?.points || player.b52Progress?.points || 0}đ · V2 ${player.maze?.points || 0}đ · V3 ${player.puzzle?.points || 0}đ</small></span><span class="room-rank-points">Tổng ${player.score || 0} điểm</span></div>`).join("")
      : `<p class="empty-note">Chưa có người chơi. Chia sẻ mã hoặc QR để mời mọi người.</p>`;
    $("#btnStartRoom").classList.toggle("hidden", !snapshot.isHost);
    $("#btnStartRoom").disabled = snapshot.players.length < 1 || snapshot.stage !== "lobby";
    $("#btnStartRoom").textContent = snapshot.stage === "lobby" ? `Bắt đầu trò chơi (${snapshot.players.length} người)` : "Đã bắt đầu · đang theo dõi";
    $("#btnLeaveRoom").textContent = roomClient.host ? "Đóng phòng & nhập mã khác" : "Rời phòng & nhập mã khác";
    $("#btnToRound2").classList.toggle("hidden", Boolean(roomClient));
    $("#btnB52Restart").classList.toggle("hidden", Boolean(roomClient));
    renderRoomLeaderboard(snapshot, "#mazeRoomLeaderboard", "maze");
    renderRoomLeaderboard(snapshot, "#puzzleRoomLeaderboard", "puzzle");
    renderRoomLeaderboard(snapshot, "#b52RoomLeaderboard", "b52");
    $("#b52RoomScoreBox").classList.toggle("hidden", !roomClient || snapshot.stage === "lobby");
    $("#mazeRoomScoreBox").classList.toggle("hidden", !roomClient || snapshot.stage === "lobby");
    $("#puzzleRoomScoreBox").classList.toggle("hidden", !roomClient || snapshot.stage === "lobby");

    const mazeFinished = snapshot.players.filter(player => player.maze).length;
    const mazeAdvanceButton = $("#btnToRound3");
    if (snapshot.stage === "maze" && mazeOver) {
      mazeAdvanceButton.classList.toggle("hidden", Boolean(roomClient));
      mazeAdvanceButton.disabled = Boolean(roomClient);
      mazeAdvanceButton.textContent = `Đã xong ${mazeFinished}/${snapshot.players.length} người · Vòng 3 tự mở →`;
    }
    const myMaze = snapshot.players.find(player => player.id === snapshot.playerId)?.maze;
    if (myMaze) $("#mazeRankSummary").textContent = `Bạn xếp hạng ${myMaze.rank}, nhận ${myMaze.points} điểm.`;

    const myPuzzle = snapshot.players.find(player => player.id === snapshot.playerId)?.puzzle;
    if (myPuzzle) $("#puzzleRankSummary").textContent = `Bạn xếp hạng ${myPuzzle.rank}, nhận ${myPuzzle.points} điểm vòng 3.`;
    renderCampaignRoomBoard(snapshot);
    syncRoomStage(snapshot);
  }

  function syncRoomStage(snapshot) {
    if (snapshot.isHost) {
      if (snapshot.stage !== "lobby") showMgScreen("screenLobby");
      return;
    }
    const currentStage = snapshot.playerStage || snapshot.stage;
    if (currentStage === "lobby") {
      const returningFromCampaign = roomLastStage && roomLastStage !== "lobby";
      soloCampaign = false;
      roomLastStage = "lobby";
      if (returningFromCampaign) {
        b52StopAll();
        clearInterval(mazeTimerId);
        clearTimeout(mazeShotTimerId);
        clearInterval(puzzleTimerId);
        mazeTimerId = null;
        mazeShotTimerId = null;
        puzzleTimerId = null;
        $("#b52WinOverlay").classList.add("hidden");
        $("#mazeOverlay").classList.add("hidden");
        $("#campaignWinOverlay").classList.add("hidden");
        $("#roomLobbyMessage").textContent = "Chủ phòng đã tạo ván mới. Bạn vẫn ở trong phòng, chờ chủ phòng bắt đầu nhé.";
        showMgScreen("screenLobby");
      }
      return;
    }
    if (currentStage === roomLastStage) return;
    roomLastStage = currentStage;
    soloCampaign = false;
    if (currentStage === "b52") {
      playerName = snapshot.players.find(player => player.id === snapshot.playerId)?.name || playerName;
      const me = snapshot.players.find(player => player.id === snapshot.playerId);
      if (me?.b52) {
        showMgScreen("screenB52");
        b52StopAll();
        b52Down = me.b52.down;
        updateB52Hud();
        b52Over = true;
        clearInterval(b52TimerId);
        $("#b52WinOverlay h2").textContent = "✅ ĐÃ HOÀN THÀNH VÒNG 1";
        $("#b52WinStats").textContent = `Bạn bắn rơi ${me.b52.down}/68 B-52, nhận ${me.b52.points} điểm. Đang đợi mọi người hoàn thành Vòng 1.`;
        $("#b52WinOverlay").classList.remove("hidden");
      } else showRoundBriefing("b52");
    } else if (currentStage === "maze") {
      playerName = snapshot.players.find(player => player.id === snapshot.playerId)?.name || playerName;
      const me = snapshot.players.find(player => player.id === snapshot.playerId);
      if (me?.maze) {
        showMgScreen("screenMaze");
        mazeOver = true;
        clearInterval(mazeTimerId);
        mazeTimerId = null;
        $("#btnToRound3").classList.toggle("hidden", Boolean(roomClient));
        $("#mazeOverlayTitle").textContent = "✅ ĐÃ HOÀN THÀNH MÊ CUNG";
      $("#mazeOverlayDesc").textContent = `Bạn đã nhận ${me.maze.points} điểm ở hạng ${me.maze.rank}. Vòng 3 tự mở khi mọi người hoàn thành.`;
        $("#mazeOverlay").classList.remove("hidden");
      } else showRoundBriefing("maze");
    } else if (currentStage === "puzzle") {
      playerName = snapshot.players.find(player => player.id === snapshot.playerId)?.name || playerName;
      const me = snapshot.players.find(player => player.id === snapshot.playerId);
      mazePoints = me?.maze?.points || 0;
      mazeScore = mazePoints;
      if (me?.puzzle) {
        showMgScreen("screenPuzzle");
        initPuzzle();
        puzzleFinished = true;
        clearInterval(puzzleTimerId);
        puzzleTimerId = null;
        puzzlePoints = me.puzzle.points;
        $("#campaignWinOverlay h2").textContent = me.puzzle.completed === false ? "⏱️ ĐÃ KẾT THÚC VÒNG 3" : "🏆 CHIẾN THẮNG TRỌN VẸN 3 VÒNG!";
        $("#campaignWinStats").textContent = `Bạn đã nhận ${me.puzzle.points} điểm vòng ghép hình. Đang chờ các chiến sĩ khác.`;
        $("#campaignWinOverlay").classList.remove("hidden");
      } else showRoundBriefing("puzzle");
    } else if (currentStage === "done") {
      showMgScreen("screenRoomLeaderboard");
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
      roomEvents?.close();
      roomEvents = null;
    }
  }

  function startRoomPolling() {
    clearInterval(roomPollId);
    roomEvents?.close();
    roomEvents = null;
    if (roomClient && window.EventSource) {
      roomEvents = new EventSource(`/api/rooms/${roomClient.code}/events?playerId=${encodeURIComponent(roomClient.playerId)}`);
      roomEvents.onmessage = event => {
        try { updateRoomSnapshot(JSON.parse(event.data)); } catch (_) {}
      };
    }
    // Slow polling remains as a fallback for networks that block event streams.
    roomPollId = setInterval(pollRoom, 10_000);
  }

  async function checkRoomCode(code = $("#roomCodeInput").value) {
    try {
      const roomCode = String(code || "").trim().toUpperCase();
      if (roomCode.length !== 6) throw new Error("Mã phòng cần có 6 ký tự.");
      $("#roomCodeInput").value = roomCode;
      $("#roomLobbyMessage").textContent = "Đang kiểm tra mã phòng…";
      await roomRequest(`/api/rooms/${roomCode}/preview`);
      $("#characterChoiceGroup").classList.remove("hidden");
      $("#btnCheckRoom").classList.add("hidden");
      $("#btnJoinRoom").classList.remove("hidden");
      $("#roomLobbyMessage").textContent = "Đã tìm thấy phòng. Nhập tên, chọn nhân vật rồi vào sảnh chờ.";
      return true;
    } catch (error) {
      $("#roomLobbyMessage").textContent = error.message;
      return false;
    }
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

  $("#btnCreateRoom").addEventListener("click", event => {
    event.stopPropagation();
    window.location.assign("/createroom");
  });
  $("#btnCheckRoom").addEventListener("click", () => checkRoomCode());
  $("#btnJoinRoom").addEventListener("click", () => joinRoom());
  $("#roomCodeInput").addEventListener("input", event => { event.target.value = event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""); });
  $("#btnStartRoom").addEventListener("click", async () => {
    if (!roomClient?.host) return;
    try {
      await roomRequest(`/api/rooms/${roomClient.code}/start`, "POST", { playerId: roomClient.playerId });
      await pollRoom();
    } catch (error) { $("#roomLobbyMessage").textContent = error.message; }
  });
  $("#btnLeaveRoom").addEventListener("click", async () => {
    if (!roomClient) return;
    if (!await releaseRoomMembership()) return;
    $("#roomLobbyMessage").textContent = "Đã thoát phòng. Nhập mã mới để tham gia phòng khác.";
    $("#roomCodeInput").focus();
  });
  const inviteCode = new URLSearchParams(window.location.search).get("room");
  const navigationType = performance.getEntriesByType("navigation")[0]?.type;
  const pageWasReloaded = navigationType === "reload";
  try {
    const savedRoom = JSON.parse(sessionStorage.getItem("vnr202_room") || "null");
    const matchingSavedRoom = savedRoom?.code && savedRoom?.playerId && (!inviteCode || inviteCode.toUpperCase() === savedRoom.code);
    if (matchingSavedRoom && pageWasReloaded) {
      roomClient = savedRoom;
      const endpoint = savedRoom.host
        ? `/api/rooms/${savedRoom.code}?playerId=${encodeURIComponent(savedRoom.playerId)}`
        : `/api/rooms/${savedRoom.code}/restart-player`;
      const method = savedRoom.host ? "GET" : "POST";
      roomRequest(endpoint, method, savedRoom.host ? null : { playerId: savedRoom.playerId })
        .then(attachRoom)
        .catch(error => {
          sessionStorage.removeItem("vnr202_room");
          roomClient = null;
          $("#roomLobbyMessage").textContent = `${error.message} Nhập lại mã phòng để tham gia.`;
        });
    } else if (inviteCode) {
      $("#roomCodeInput").value = inviteCode.toUpperCase();
      checkRoomCode(inviteCode);
    } else if (savedRoom?.code && savedRoom?.playerId) {
      roomClient = savedRoom;
      roomRequest(`/api/rooms/${savedRoom.code}?playerId=${encodeURIComponent(savedRoom.playerId)}`)
        .then(attachRoom)
        .catch(error => { $("#roomLobbyMessage").textContent = error.message; });
    }
  } catch (_) {}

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
  let modalCountdown = null;

  function nextQuestionFromBank() {
    if (quizQueue.length === 0) {
      quizQueue = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5);
    }
    return quizQueue.pop();
  }

  function openQuizModal({ title, sub, rewardLabel, onComplete, seconds = 0 }) {
    const q = nextQuestionFromBank();
    clearInterval(modalCountdown);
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
    const timer = $("#mgQuizTimer");
    timer.classList.toggle("hidden", !seconds);
    $("#btnCloseMgModal").classList.toggle("hidden", Boolean(seconds));
    if (seconds) {
      let remaining = seconds;
      $("#mgQuizSeconds").textContent = remaining;
      timer.classList.remove("is-expired");
      modalCountdown = setInterval(() => {
        remaining--;
        $("#mgQuizSeconds").textContent = Math.max(0, remaining);
        if (remaining <= 0 && !modalAnswered) {
          clearInterval(modalCountdown);
          modalCountdown = null;
          modalAnswered = true;
          timer.classList.add("is-expired");
          $$("#mgOptionsList .option-btn").forEach(button => { button.disabled = true; });
          $("#mgFeedbackHeader").className = "feedback-header is-wrong";
          $("#mgFeedbackStatus").textContent = "⌛ Hết giờ!";
          $("#mgFeedbackReward").textContent = "Chốt vẫn khóa";
          $("#mgFeedbackExplain").textContent = q.explanation + " Hết thời gian trả lời nên chốt vẫn khóa; ngoài lượt đi, bạn có thể nhấn Space để địch di chuyển khi mình đứng yên.";
          $("#mgFeedbackSource").textContent = "Nguồn: " + q.source;
          $("#mgFeedbackPanel").dataset.ok = "0";
          $("#mgFeedbackPanel").classList.remove("hidden");
        }
      }, 1000);
    }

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
        clearInterval(modalCountdown);
        modalCountdown = null;
        const buttons = $$("#mgOptionsList .option-btn");
        buttons.forEach((b, i) => {
          b.disabled = true;
          if (indexed[i].isCorrect) b.classList.add("correct");
          else if (i === idx) b.classList.add("wrong");
        });
        window.VNR202Audio?.effect(opt.isCorrect ? "correct" : "wrong");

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
    clearInterval(modalCountdown);
    modalCountdown = null;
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
  // VÒNG 1: PHÒNG KHÔNG (2 PHÚT, 68 B-52, KHỞI ĐẦU 5 ĐẠN)
  // =========================================================================
  const B52_DURATION_SEC = 120;
  const B52_TOTAL_PLANES = 68;
  const B52_SPEEDUP_REMAINING = 20;
  const POINTS_PER_B52 = 20;

  let b52Down = 0;
  let b52Ammo = 5;
  let b52TimeLeft = B52_DURATION_SEC;
  let b52Over = false;
  let b52SpeedBoostApplied = false;
  let b52AngleDeg = 90;
  let b52Planes = [];
  let b52FallingPlanes = [];
  let b52Missiles = [];
  let b52Explosions = [];
  let b52RafId = null;
  let b52TimerId = null;
  let b52SpawnTimer = 0;
  let b52AdvanceTimerId = null;
  let b52ProgressQueue = Promise.resolve();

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
    b52SpeedBoostApplied = false;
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
    if (!$("#mgQuizModal").classList.contains("hidden")) closeQuizModal(false);
    window.VNR202Audio?.effect("win");
    clearInterval(b52TimerId);
    b52TimerId = null;
    const totalPts = b52Down * POINTS_PER_B52;
    const clearedAllPlanes = b52Down >= B52_TOTAL_PLANES;
    $("#b52WinOverlay h2").textContent = clearedAllPlanes ? "🎯 ĐÃ BẮN HẠ ĐỦ 68 B-52!" : "⏱️ HẾT GIỜ VÒNG 1!";
    $("#b52WinStats").textContent = clearedAllPlanes
      ? `Bạn đã bắn hạ đủ ${B52_TOTAL_PLANES} chiếc B-52, nhận ${totalPts.toLocaleString("vi-VN")} điểm. Đang chuyển sang Vòng 2...`
      : `Hết 2 phút: bạn bắn rơi ${b52Down}/${B52_TOTAL_PLANES} chiếc B-52 (${totalPts.toLocaleString("vi-VN")} điểm). Đang chuyển sang Vòng 2...`;
    $("#b52WinOverlay").classList.remove("hidden");
    if (isRoomCampaign()) {
      b52ProgressQueue
        .then(() => roomRequest(`/api/rooms/${roomClient.code}/complete`, "POST", { playerId: roomClient.playerId, stage: "b52", b52Down }))
        .then(snapshot => {
          const me = snapshot.players.find(player => player.id === snapshot.playerId);
          if (me?.b52) $("#b52WinStats").textContent = `Bạn bắn rơi ${me.b52.down}/68 B-52, nhận ${me.b52.points} điểm. Đang đợi mọi người hoàn thành Vòng 1.`;
          updateRoomSnapshot(snapshot);
        })
        .catch(error => {
          if (/Chỉ người chơi mới được ghi kết quả|không thuộc phòng|Phòng đã đóng|không tồn tại/i.test(error.message)) {
            soloCampaign = true;
            $("#b52WinStats").textContent = "Phiên phòng đã kết thúc. Vòng 1 đã chốt; đang chuyển sang Vòng 2 ở chế độ chơi thử…";
            b52AdvanceTimerId = setTimeout(startRound2, 1800);
            return;
          }
          $("#b52WinStats").textContent = `${error.message} Đang chuyển sang Vòng 2 ở chế độ chơi thử…`;
          soloCampaign = true;
          b52AdvanceTimerId = setTimeout(startRound2, 1800);
        });
    } else {
      b52AdvanceTimerId = setTimeout(startRound2, 3500);
    }
  }

  function updateB52Hud() {
    $("#b52Timer").textContent = formatMMSS(b52TimeLeft);
    $("#b52DownCount").textContent = `${b52Down}/${B52_TOTAL_PLANES}`;
    $("#b52Score").textContent = (b52Down * POINTS_PER_B52).toLocaleString("vi-VN");
    $("#b52AmmoCount").textContent = `${b52Ammo} 🚀`;
    const remaining = B52_TOTAL_PLANES - b52Down;
    $("#b52SpeedValue").textContent = b52SpeedBoostApplied ? "×2 · TĂNG TỐC" : `×1 · còn ${remaining} chiếc`;
    $("#b52SpeedValue").classList.toggle("speed-boost-active", b52SpeedBoostApplied);
  }

  function publishB52Progress() {
    if (!isRoomCampaign() || b52Over) return;
    const down = b52Down;
    b52ProgressQueue = b52ProgressQueue
      .then(() => roomRequest(`/api/rooms/${roomClient.code}/progress`, "POST", { playerId: roomClient.playerId, b52Down: down }))
      .then(updateRoomSnapshot)
      .catch(() => {});
  }

  function spawnB52(randomX = false) {
    // Keep up to 68 unshot bomber targets in the round.
    if (b52Down + b52Planes.length >= B52_TOTAL_PLANES) return;
    const dir = Math.random() < 0.5 ? 1 : -1;
    const y = 55 + Math.random() * 210;
    const speedBoost = B52_TOTAL_PLANES - b52Down <= B52_SPEEDUP_REMAINING ? 2 : 1;
    const speed = (1.35 + Math.random() * 1.65) * dir * speedBoost;
    const x = randomX ? 80 + Math.random() * 800 : dir === 1 ? 50 : 910;
    b52Planes.push({ x, y, speed, dir });
  }

  function fireMissile() {
    if (b52Over) return;
    if (b52Ammo <= 0) {
      window.VNR202Audio?.effect("empty");
      openB52ReloadQuiz();
      return;
    }
    window.VNR202Audio?.effect("shoot");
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
            if (!b52SpeedBoostApplied && B52_TOTAL_PLANES - b52Down <= B52_SPEEDUP_REMAINING) {
              b52SpeedBoostApplied = true;
              b52Planes.forEach(plane => { plane.speed *= 2; });
            }
            window.VNR202Audio?.effect("explosion");
            updateB52Hud();
            publishB52Progress();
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
  $("#btnB52Restart").addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (roomClient) return;
    soloCampaign = true;
    if (!$("#mgQuizModal").classList.contains("hidden")) closeQuizModal(false);
    showMgScreen("screenB52");
    initB52();
  });

  // =========================================================================
  // VÒNG 2: ĐỊA ĐẠO (MÊ CUNG 17x17)
  // =========================================================================
  const MAZE_SIZE = 17;
  const MAZE_DURATION_SEC = 180;
  let mazeMap = [];
  let playerPos = { r: 1, c: 1 };
  let enemyPos = { r: 1, c: 1 };
  let enemyPreviousPos = null;
  let enemyAppeared = false;
  let mazeSteps = 0;
  let mazeGatesOpened = 0;
  let mazeLives = 3;
  let mazeMovesUntilEnemy = 5;
  let mazeQuestionBonus = 0;
  let mazeOver = false;
  let mazeEnding = false;
  let mazeShot = null;
  let mazeShotTimerId = null;
  let mazeTimerId = null;
  let mazeTimeLeft = MAZE_DURATION_SEC;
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
    clearInterval(mazeTimerId);
    clearTimeout(mazeShotTimerId);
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
    // One pursuer waits at the entrance and only appears after five player steps.
    enemyPos = { r: 1, c: 1 };
    enemyPreviousPos = null;
    enemyAppeared = false;
    // Spread quiz gates across the full tunnel route instead of clustering them.
    const gateRandom = makeMazeRandom((seed || 17) + 13579);
    const gateCells = [...distances.entries()]
      .filter(([key, distance]) => key !== "1,1" && key !== `${MAZE_SIZE - 2},${MAZE_SIZE - 2}` && distance >= 4)
      .sort((a, b) => a[1] - b[1]);
    const gateCount = Math.min(14, Math.max(10, Math.floor(gateCells.length / 9)));
    const selectedGates = [];
    for (let i = 0; i < gateCount; i++) {
      const low = Math.floor(i * gateCells.length / gateCount);
      const high = Math.max(low + 1, Math.floor((i + 1) * gateCells.length / gateCount));
      const candidates = gateCells.slice(low, high);
      if (candidates.length) selectedGates.push(candidates[Math.floor(gateRandom() * candidates.length)][0]);
    }
    selectedGates.forEach(key => {
      const [r,c] = key.split(",").map(Number);
      if (mazeMap[r][c] === 1) mazeMap[r][c] = 2;
    });
    mazeMap[MAZE_SIZE - 2][MAZE_SIZE - 2] = 3;
    mazeSteps = 0;
    mazeGatesOpened = 0;
    mazeLives = 3;
    mazeMovesUntilEnemy = 5;
    mazeQuestionBonus = 0;
    mazeOver = false;
    mazeEnding = false;
    mazeShot = null;
    mazeTimeLeft = MAZE_DURATION_SEC;
    mazeScore = 0;
    mazeScoreRecorded = false;
    $("#mazeOverlay").classList.add("hidden");
    $("#btnToRound3").classList.add("hidden");
    $("#btnMazePlayAgain").classList.remove("hidden");
    $("#mazeTimer").textContent = formatMMSS(mazeTimeLeft);
    updateMazeLifeHud();
    $("#mazeBonusScore").textContent = "0";
    $("#mazeRoomScoreBox").classList.toggle("hidden", !isRoomCampaign());
    const chosenRole = getPlayerCharacter();
    $("#mazeRoleHint").textContent = `Bạn điều khiển ${characterName(chosenRole)}; một lính Mỹ xuất hiện từ cầu thang sau 5 bước rồi tuần tra lung tung. Dùng Space để đứng yên cho địch đi một bước.`;
    renderMaze();
    mazeTimerId = setInterval(() => {
      if (mazeOver || mazeEnding) return;
      mazeTimeLeft--;
      $("#mazeTimer").textContent = formatMMSS(mazeTimeLeft);
      if (mazeTimeLeft <= 0) finishMazeFailure("timeout");
    }, 1000);
  }

  function soldierSprite(character) {
    if (character === "us") {
      return '<svg viewBox="0 0 32 32" role="img" aria-label="Lính Mỹ"><path fill="#766244" d="M8 17h16l4 13H4z"/><path fill="#927a51" d="M7 19 2 24l3 3 6-5m14-3 5 5-3 3-6-5"/><circle cx="16" cy="12" r="5.5" fill="#d2a67f"/><path fill="#806b43" d="M8 10a8 7 0 0 1 16 0z"/><path fill="#b5a477" d="M7 9q9-8 18 0v2H7z"/><path stroke="#272820" stroke-width="2" stroke-linecap="round" d="m21 18 8-5m-2 1 2 3"/></svg>';
    }
    return '<svg viewBox="0 0 32 32" role="img" aria-label="Chiến sĩ Việt Nam"><path fill="#526d43" d="M8 17h16l4 13H4z"/><path fill="#708a53" d="M7 19 2 24l3 3 6-5m14-3 5 5-3 3-6-5"/><circle cx="16" cy="12" r="5.5" fill="#c8956f"/><path fill="#354c33" d="M8 10a8 7 0 0 1 16 0z"/><path fill="#c9b35a" d="M10 9h12v2H10z"/><path stroke="#222820" stroke-width="2" stroke-linecap="round" d="m21 18 8-5m-2 1 2 3"/></svg>';
  }

  function updateMazeLifeHud() {
    $("#mazeLives").textContent = `${"❤️".repeat(mazeLives)}${"🖤".repeat(3 - mazeLives)}`;
    $("#mazeLives").setAttribute("aria-label", `${mazeLives} trên 3 mạng còn lại`);
    $("#mazeBonusScore").textContent = mazeQuestionBonus.toLocaleString("vi-VN");
  }

  function renderMaze() {
    $("#mazeSteps").textContent = mazeSteps;
    $("#mazeGates").textContent = mazeGatesOpened;

    const grid = $("#mazeGrid");
    grid.innerHTML = "";
    const svgNS = "http://www.w3.org/2000/svg";
    const mazeSvg = document.createElementNS(svgNS, "svg");
    mazeSvg.setAttribute("class", "maze-map-svg");
    mazeSvg.setAttribute("viewBox", `0 0 ${MAZE_SIZE} ${MAZE_SIZE}`);
    mazeSvg.setAttribute("preserveAspectRatio", "none");
    mazeSvg.setAttribute("aria-hidden", "true");
    const tunnelCells = [];
    const tunnelEdges = [];
    for (let r = 0; r < MAZE_SIZE; r++) {
      for (let c = 0; c < MAZE_SIZE; c++) {
        if (mazeMap[r][c] === 0) continue;
        tunnelCells.push(`M${c} ${r}h1v1h-1z`);
        if (r === 0 || mazeMap[r - 1][c] === 0) tunnelEdges.push(`M${c} ${r}h1`);
        if (r === MAZE_SIZE - 1 || mazeMap[r + 1][c] === 0) tunnelEdges.push(`M${c} ${r + 1}h1`);
        if (c === 0 || mazeMap[r][c - 1] === 0) tunnelEdges.push(`M${c} ${r}v1`);
        if (c === MAZE_SIZE - 1 || mazeMap[r][c + 1] === 0) tunnelEdges.push(`M${c + 1} ${r}v1`);
      }
    }
    const floor = document.createElementNS(svgNS, "path");
    floor.setAttribute("class", "maze-tunnel-floor");
    floor.setAttribute("d", tunnelCells.join(""));
    mazeSvg.appendChild(floor);
    const edges = document.createElementNS(svgNS, "path");
    edges.setAttribute("class", "maze-tunnel-walls");
    edges.setAttribute("d", tunnelEdges.join(""));
    mazeSvg.appendChild(edges);
    grid.appendChild(mazeSvg);
    for (let r = 0; r < MAZE_SIZE; r++) {
      for (let c = 0; c < MAZE_SIZE; c++) {
        const cell = document.createElement("div");
        const val = mazeMap[r][c];
        let cls = "maze-cell ";
        let icon = "";

        if (playerPos.r === r && playerPos.c === c) {
          cls += "player";
          icon = soldierSprite(getPlayerCharacter());
        } else if (enemyAppeared && enemyPos.r === r && enemyPos.c === c) {
          cls += "enemy";
          icon = soldierSprite("us");
        } else if (r === 1 && c === 1) {
          cls += "path start";
          icon = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 4v24M24 4v24M8 9h16M8 15h16M8 21h16M8 27h16" fill="none" stroke="#d9bd83" stroke-width="2.5" stroke-linecap="round"/><path d="M5 4h22" stroke="#6d5235" stroke-width="3" stroke-linecap="round"/></svg>';
        } else if (val === 0) {
          cls += "wall";
        } else if (val === 2) {
          cls += "gate";
          icon = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M10 14v-4a6 6 0 0 1 12 0v4" fill="none" stroke="#ffe7b5" stroke-width="3"/><rect x="7" y="13" width="18" height="15" rx="2" fill="#5d412b" stroke="#f0c66f" stroke-width="2"/><path d="M16 18v5" stroke="#ffe7b5" stroke-width="2.5" stroke-linecap="round"/><circle cx="16" cy="18" r="1.5" fill="#ffe7b5"/></svg>';
        } else if (val === 3) {
          cls += "exit";
          icon = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 28V14a10 10 0 0 1 20 0v14z" fill="#1d6270" stroke="#c6f7ff" stroke-width="2"/><path d="M9 27V15a7 7 0 0 1 14 0v12" fill="#8eeaff" opacity=".78"/><path d="M3 29h26" stroke="#f3d18c" stroke-width="2" stroke-linecap="round"/></svg>';
        } else {
          cls += "path";
        }
        cell.className = cls;
        cell.innerHTML = icon;
        if (cls.includes("wall")) {
          const contour = (r * 7 + c * 13) % 4;
          cell.style.borderRadius = ["28% 12% 22% 16%", "15% 30% 13% 24%", "22% 16% 31% 12%", "12% 24% 18% 30%"][contour];
        } else if (cls.includes("path") && !cls.includes("player")) {
          const contour = (r * 11 + c * 5) % 3;
          cell.style.borderRadius = ["42% 24% 36% 21%", "24% 43% 20% 37%", "35% 28% 43% 23%"][contour];
        }
        cell.title = cls.includes("player") ? "Bạn đang ở đây" : cls.includes("enemy") ? "Lính truy đuổi" : cls.includes("gate") ? "Chốt khóa: cần trả lời câu hỏi" : cls.includes("exit") ? "Lối thoát" : "";
        grid.appendChild(cell);
      }
    }
    if (mazeShot) {
      const shotLayer = document.createElement("div");
      shotLayer.className = "maze-shot-layer";
      shotLayer.innerHTML = `<span class="maze-shot" style="--shot-x:${((mazeShot.from.c + 0.5) / MAZE_SIZE) * 100}%;--shot-y:${((mazeShot.from.r + 0.5) / MAZE_SIZE) * 100}%;--target-x:${((mazeShot.to.c + 0.5) / MAZE_SIZE) * 100}%;--target-y:${((mazeShot.to.r + 0.5) / MAZE_SIZE) * 100}%"></span>`;
      grid.appendChild(shotLayer);
    }
  }

  function moveMazeEnemy() {
    if (!enemyAppeared) return;
    const dirs = [[-1,0],[1,0],[0,-1],[0,1]];
    let options = dirs
      .map(([dr, dc]) => ({ r: enemyPos.r + dr, c: enemyPos.c + dc }))
      .filter(({ r, c }) => r >= 0 && r < MAZE_SIZE && c >= 0 && c < MAZE_SIZE && mazeMap[r][c] !== 0);
    if (options.length > 1 && enemyPreviousPos) {
      const forwardOptions = options.filter(pos => pos.r !== enemyPreviousPos.r || pos.c !== enemyPreviousPos.c);
      if (forwardOptions.length) options = forwardOptions;
    }
    if (!options.length) return;
    const next = options[Math.floor(Math.random() * options.length)];
    enemyPreviousPos = { ...enemyPos };
    enemyPos = next;
  }

  function advanceMazeEnemyAfterPlayerStep() {
    if (!enemyAppeared) {
      mazeMovesUntilEnemy--;
      if (mazeMovesUntilEnemy <= 0) {
        enemyAppeared = true;
        enemyPreviousPos = null;
      }
    } else moveMazeEnemy();
  }

  function enemyHasLineOfFire() {
    if (!enemyAppeared) return null;
    if (enemyPos.r === playerPos.r) {
      const distance = Math.abs(playerPos.c - enemyPos.c);
      if (distance === 0 || distance > 2) return null;
      const step = Math.sign(playerPos.c - enemyPos.c);
      for (let c = enemyPos.c + step; c !== playerPos.c; c += step) {
        if (mazeMap[enemyPos.r][c] === 0 || mazeMap[enemyPos.r][c] === 2) return null;
      }
      return enemyPos;
    }
    if (enemyPos.c === playerPos.c) {
      const distance = Math.abs(playerPos.r - enemyPos.r);
      if (distance === 0 || distance > 2) return null;
      const step = Math.sign(playerPos.r - enemyPos.r);
      for (let r = enemyPos.r + step; r !== playerPos.r; r += step) {
        if (mazeMap[r][enemyPos.c] === 0 || mazeMap[r][enemyPos.c] === 2) return null;
      }
      return enemyPos;
    }
    return null;
  }

  function finishMazeFailure(reason) {
    if (mazeOver) return;
    if (!$("#mgQuizModal").classList.contains("hidden")) closeQuizModal(false);
    const caught = reason === "caught" || reason === "shot";
    if (caught) {
      mazeLives = Math.max(0, mazeLives - 1);
      updateMazeLifeHud();
      window.VNR202Audio?.effect("caught");
      if (mazeLives > 0) {
        mazeEnding = false;
        mazeShot = null;
        playerPos = { r: 1, c: 1 };
        mazeSteps = 0;
        enemyAppeared = false;
        enemyPos = { r: 1, c: 1 };
        enemyPreviousPos = null;
        mazeMovesUntilEnemy = 5;
        $("#mazeRoleHint").textContent = `Bạn mất 1 mạng và quay lại đầu mê cung. Còn ${mazeLives} mạng; thời gian và ${mazeQuestionBonus} điểm thưởng câu hỏi được giữ lại.`;
        renderMaze();
        return;
      }
    } else if (reason === "timeout") {
      mazeLives = 0;
      updateMazeLifeHud();
    }
    mazeOver = true;
    mazeEnding = false;
    clearInterval(mazeTimerId);
    mazeTimerId = null;
    clearTimeout(mazeShotTimerId);
    mazeShot = null;
    if (!caught) window.VNR202Audio?.effect("wrong");
    $("#btnToRound3").classList.toggle("hidden", isRoomCampaign());
    $("#btnMazePlayAgain").classList.toggle("hidden", isRoomCampaign());
    $("#mazeOverlayTitle").textContent = caught ? "💔 HẾT 3 MẠNG!" : "⌛ HẾT 3 PHÚT VÒNG 2!";
    $("#mazeOverlayDesc").textContent = caught
      ? `Bạn đã mất cả 3 mạng vì lính Mỹ. Giữ lại ${mazeQuestionBonus} điểm thưởng câu hỏi; đang chuyển sang phần giới thiệu Vòng 3…`
      : `Bạn đã hết thời gian. Điểm thưởng câu hỏi vòng 2: ${mazeQuestionBonus} điểm. Đang chốt kết quả…`;
    $("#mazeOverlay").classList.remove("hidden");
    renderMaze();
    finishMazeScore(false).then(() => {
      if (!isRoomCampaign()) setTimeout(() => showRoundBriefing("puzzle"), 1800);
    });
  }

  function shootMazePlayer() {
    if (mazeOver || mazeEnding) return;
    mazeEnding = true;
    const attacker = enemyHasLineOfFire() || enemyPos;
    mazeShot = { from: { ...attacker }, to: { ...playerPos } };
    window.VNR202Audio?.effect("enemy-shot");
    renderMaze();
    mazeShotTimerId = setTimeout(() => finishMazeFailure("shot"), 380);
  }

  function checkMazeEnd() {
    if (mazeOver || mazeEnding) return true;
    if (enemyAppeared && playerPos.r === enemyPos.r && playerPos.c === enemyPos.c) {
      finishMazeFailure("caught");
      return true;
    }
    if (mazeMap[playerPos.r][playerPos.c] === 3) {
      mazeOver = true;
      clearInterval(mazeTimerId);
      mazeTimerId = null;
      window.VNR202Audio?.effect("escape");
      $("#btnToRound3").classList.toggle("hidden", isRoomCampaign());
      $("#btnMazePlayAgain").classList.toggle("hidden", isRoomCampaign());
      $("#mazeOverlayTitle").textContent = "🎉 HOÀN THÀNH VÒNG 2: THOÁT KHỎI ĐỊA ĐẠO!";
      $("#mazeOverlayDesc").textContent = `Bạn đã vượt qua ${mazeGatesOpened} chốt trong ${mazeSteps} bước. Đang xếp hạng…`;
      $("#mazeOverlay").classList.remove("hidden");
      finishMazeScore();
      return true;
    }
    if (enemyHasLineOfFire()) {
      shootMazePlayer();
      return true;
    }
    return false;
  }

  async function finishMazeScore(completed = true) {
    if (mazeScoreRecorded) return;
    mazeScoreRecorded = true;
    let rank = 1;
    mazeScore = (completed ? 1000 : 0) + mazeQuestionBonus;
    if (isRoomCampaign()) {
      try {
        const snapshot = await roomRequest(`/api/rooms/${roomClient.code}/complete`, "POST", { playerId: roomClient.playerId, stage: "maze", completed, bonusPoints: mazeQuestionBonus });
        const me = snapshot.players.find(player => player.id === snapshot.playerId);
        rank = me?.maze?.rank || 1;
        mazeScore = me?.maze?.points ?? mazeScore;
        updateRoomSnapshot(snapshot);
      } catch (error) {
        $("#mazeRankSummary").textContent = `${error.message} Điểm tạm tính: ${mazeScore}.`;
      }
    }
    $("#mazeRankSummary").textContent = isRoomCampaign()
      ? `Bạn về hạng ${rank}, nhận ${mazeScore} điểm vòng 2. Mỗi hạng sau giảm 5 điểm.`
      : completed ? `Bạn hoàn thành vòng 2, nhận ${mazeScore} điểm gồm thưởng câu hỏi.` : `Vòng 2 kết thúc, giữ lại ${mazeQuestionBonus} điểm từ câu trả lời đúng.`;
    $("#mazeOverlayDesc").textContent = `${completed ? `Vượt ${mazeGatesOpened} chốt trong ${mazeSteps} bước` : "Lượt chơi vòng 2 đã kết thúc"} • Hạng ${rank} • ${mazeScore} điểm. ${isRoomCampaign() ? "Vòng 3 tự mở khi mọi người kết thúc vòng 2." : "Bạn có thể tiếp tục Vòng 3."}`;
  }

  function attemptMazeMove(dir) {
    if (mazeOver || !$("#mgQuizModal").classList.contains("hidden")) return;
    const delta = { up: [-1,0], down: [1,0], left: [0,-1], right: [0,1] }[dir];
    if (!delta) return;

    const nr = playerPos.r + delta[0];
    const nc = playerPos.c + delta[1];
    if (nr < 0 || nr >= MAZE_SIZE || nc < 0 || nc >= MAZE_SIZE || mazeMap[nr][nc] === 0) {
      window.VNR202Audio?.effect("bump");
      return;
    }

    const targetVal = mazeMap[nr][nc];
    if (targetVal === 2) {
      openQuizModal({
        title: "Chốt chặn Địa đạo!",
        sub: "Trả lời ĐÚNG để mở đường đi tiếp và nhận 100 điểm. Trả lời SAI thì chốt vẫn khóa; đồng hồ vòng chơi vẫn chạy trong lúc trả lời.",
        rewardLabel: "Mở khóa đường hầm 🔓 +100 điểm",
        seconds: 15,
        onComplete: (ok) => {
          if (ok) {
            window.VNR202Audio?.effect("gate");
            mazeMap[nr][nc] = 1;
            mazeGatesOpened++;
            mazeQuestionBonus += 100;
            updateMazeLifeHud();
            playerPos = { r: nr, c: nc };
            mazeSteps++;
            advanceMazeEnemyAfterPlayerStep();
          }
          renderMaze();
          checkMazeEnd();
        }
      });
    } else {
      window.VNR202Audio?.effect("step");
      playerPos = { r: nr, c: nc };
      mazeSteps++;
      if (!checkMazeEnd()) {
        advanceMazeEnemyAfterPlayerStep();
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
  function skipMazeTurn() {
    if (mazeOver || mazeEnding || !$("#mgQuizModal").classList.contains("hidden")) return;
    if (!enemyAppeared) {
      $("#mazeRoleHint").textContent = `Địch sẽ xuất hiện sau ${mazeMovesUntilEnemy} bước di chuyển nữa. Space chỉ bỏ lượt khi địch đã xuất hiện.`;
      return;
    }
    moveMazeEnemy();
    renderMaze();
    checkMazeEnd();
  }
  $("#btnMazeWaitTurn").addEventListener("click", skipMazeTurn);
  $("#btnMazeReset").addEventListener("click", () => {
    const remaining = mazeTimeLeft;
    initMaze();
    mazeTimeLeft = remaining;
    $("#mazeTimer").textContent = formatMMSS(mazeTimeLeft);
  });
  $("#btnMazePlayAgain").addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (isRoomCampaign()) return;
    if (!$("#mgQuizModal").classList.contains("hidden")) closeQuizModal(false);
    showMgScreen("screenMaze");
    initMaze(roomClient?.seed || Math.floor(Math.random() * 0xffffffff));
  });

  // =========================================================================
  // VÒNG 3: GHÉP HÌNH 3x3 & ĐOÁN TÊN ẢNH
  // =========================================================================
  const PUZZLE_DURATION_SEC = 300;
  let puzzleTiles = [0,1,2,3,4,5,6,7,8];
  let puzzleMoves = 10;
  let puzzleTimeLeft = PUZZLE_DURATION_SEC;
  let puzzleTimerId = null;

  function initPuzzle() {
    clearInterval(puzzleTimerId);
    puzzleMoves = 10;
    puzzleTimeLeft = PUZZLE_DURATION_SEC;
    puzzlePoints = 0;
    puzzleFinished = false;
    $("#puzzleTimer").textContent = formatMMSS(puzzleTimeLeft);
    $("#puzzleGuessSelect").value = "";
    $("#puzzleResultMsg").classList.add("hidden");
    $("#campaignWinOverlay").classList.add("hidden");
    shufflePuzzleSolvable();
    renderPuzzle();
    puzzleTimerId = setInterval(() => {
      if (puzzleFinished) return;
      puzzleTimeLeft--;
      $("#puzzleTimer").textContent = formatMMSS(puzzleTimeLeft);
      if (puzzleTimeLeft <= 0) {
        if (!$("#mgQuizModal").classList.contains("hidden")) closeQuizModal(false);
        $("#campaignWinOverlay h2").textContent = "⌛ HẾT 5 PHÚT VÒNG 3!";
        $("#campaignWinStats").textContent = "Hết giờ ghép hình. Kết quả vòng 3 được chốt 0 điểm.";
        $("#campaignWinOverlay").classList.remove("hidden");
        finishPuzzleScore(false);
      }
    }, 1000);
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
    const puzzleSolved = countPuzzleCorrect() === 8;
    $("#puzzleMoves").textContent = puzzleMoves;
    $("#puzzleCorrectCount").textContent = `${countPuzzleCorrect()} / 8`;
    $("#puzzleGuessSelect").disabled = !puzzleSolved || puzzleFinished;
    $("#btnPuzzleCheckName").disabled = !puzzleSolved || puzzleFinished;

    const grid = $("#puzzleGrid");
    grid.innerHTML = "";
    grid.classList.toggle("is-solved", puzzleSolved);
    if ($("#togglePuzzleNumbers").checked) grid.classList.remove("hide-nums");
    else grid.classList.add("hide-nums");

    if (puzzleSolved) {
      const reveal = document.createElement("div");
      reveal.className = "puzzle-complete-reveal";
      reveal.innerHTML = '<span class="puzzle-reveal-label">ẢNH MẪU ĐÃ GHÉP HOÀN CHỈNH</span><img class="puzzle-complete-image" src="/assets/dinh-doc-lap.jpg" alt="Xe tăng tiến vào Dinh Độc Lập ngày 30 tháng 4 năm 1975" />';
      grid.appendChild(reveal);
      return;
    }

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
    window.VNR202Audio?.effect("tile");
    renderPuzzle();
  }

  function openPuzzleEarnQuiz() {
    openQuizModal({
      title: "Nhận thêm lượt di chuyển (+20 lượt)",
      sub: "Trả lời đúng câu hỏi VNR202 để nhận thêm 20 lượt ghép hình!",
      rewardLabel: "+20 Lượt di chuyển 🧩",
      onComplete: (ok) => {
        if (ok) {
          puzzleMoves += 20;
          renderPuzzle();
        }
      }
    });
  }

  $("#btnPuzzleEarnMoves").addEventListener("click", openPuzzleEarnQuiz);
  $("#btnPuzzleShuffle").addEventListener("click", () => {
    if (puzzleFinished) return;
    puzzleMoves = 10;
    shufflePuzzleSolvable();
    renderPuzzle();
  });
  $("#togglePuzzleNumbers").addEventListener("change", renderPuzzle);

  $("#btnPuzzleCheckName").addEventListener("click", () => {
    if (puzzleFinished) return;
    if (countPuzzleCorrect() !== 8) {
      const msg = $("#puzzleResultMsg");
      msg.classList.remove("hidden", "ok");
      msg.classList.add("err");
      msg.textContent = "Hãy ghép đúng toàn bộ bức ảnh trước, rồi mới đoán tên nhé!";
      return;
    }
    const val = $("#puzzleGuessSelect").value;
    const msg = $("#puzzleResultMsg");
    msg.classList.remove("hidden", "ok", "err");

    if (!val) {
      msg.classList.add("err");
      msg.textContent = "Vui lòng chọn tên sự kiện lịch sử trước khi xác nhận!";
      return;
    }
    if (val === "correct") {
      window.VNR202Audio?.effect("correct");
      msg.classList.add("ok");
      msg.textContent = "🎉 Chính xác! Đang chốt thứ hạng và điểm vòng 3…";
      $("#campaignWinOverlay").classList.remove("hidden");
      finishPuzzleScore(true);
    } else {
      window.VNR202Audio?.effect("wrong");
      msg.classList.add("err");
      msg.textContent = "✕ Chưa đúng tên bức ảnh! Gợi ý: Quan sát cánh cổng sắt và chiếc xe tăng mang cờ Mặt trận Dân tộc Giải phóng.";
    }
  });

  async function finishPuzzleScore(completed = true) {
    if (puzzleFinished) return;
    puzzleFinished = true;
    clearInterval(puzzleTimerId);
    puzzleTimerId = null;
    window.VNR202Audio?.effect("win");
    let rank = 1;
    puzzlePoints = completed ? 900 : 0;
    $("#campaignWinOverlay h2").textContent = completed ? "🏆 HOÀN THÀNH VÒNG 3!" : "⌛ HẾT GIỜ VÒNG 3!";
    let finalRoomSummary = "";
    if (isRoomCampaign()) {
      try {
        const snapshot = await roomRequest(`/api/rooms/${roomClient.code}/complete`, "POST", { playerId: roomClient.playerId, stage: "puzzle", completed });
        const me = snapshot.players.find(player => player.id === snapshot.playerId);
        rank = me?.puzzle?.rank || 1;
        puzzlePoints = me?.puzzle?.points ?? puzzlePoints;
        if (snapshot.stage === "done") {
          finalRoomSummary = [...snapshot.players].sort((a,b) => b.score - a.score)
            .map((player,index) => `${index + 1}. ${player.name}: ${player.score} điểm`).join(" • ");
        }
        updateRoomSnapshot(snapshot);
      } catch (error) { $("#puzzleRankSummary").textContent = error.message; }
    }
    const b52Score = b52Down * POINTS_PER_B52;
    const totalScore = b52Score + mazeScore + puzzlePoints;
    $("#puzzleRankSummary").textContent = isRoomCampaign()
      ? `Bạn về hạng ${rank}, nhận ${puzzlePoints} điểm vòng 3. Tổng điểm: ${totalScore}.`
      : `Hoàn thành vòng ghép hình: +${puzzlePoints} điểm.`;
    $("#campaignWinStats").textContent = finalRoomSummary || (isRoomCampaign()
      ? `${completed ? `Chúc mừng ${playerName}!` : `Hết giờ, ${playerName}!`} Vòng 2: ${mazeScore}đ • Vòng 3: ${puzzlePoints}đ • Tổng: ${totalScore} điểm. ${completed ? "Đang chờ các chiến sĩ khác hoàn thành." : "Đang chốt kết quả phòng."}`
      : `${completed ? `Chúc mừng ${playerName}!` : `Hết giờ, ${playerName}!`} Vòng 1: ${b52Score}đ • Vòng 2: ${mazeScore}đ • Vòng 3: ${puzzlePoints}đ • Tổng: ${totalScore} điểm.`);
    saveLeaderboard({ name: playerName, score: totalScore, b52: b52Down, maze: mazeScore, puzzle: puzzlePoints, date: Date.now() });
    renderLeaderboard();
  }

  // =========================================================================
  // LAUNCHERS & KEYBOARD SHORTCUTS
  // =========================================================================
  const ROUND_BRIEFINGS = {
    b52: {
      round: "VÒNG 1 / 3 • PHÒNG KHÔNG",
      emblem: "🚀",
      title: "Bắn hạ máy bay B-52",
      description: "Bảo vệ bầu trời trong 2 phút. Máy bay sẽ liên tục bay qua trận địa; khi còn 20 chiếc, đội hình B-52 sẽ tăng tốc gấp đôi.",
      goal: "Bắn hạ càng nhiều trong tổng số 68 máy bay B-52 càng tốt.",
      controls: "Dùng thanh trượt hoặc phím ← → để chỉnh góc; nhấn Space hoặc bấm vào bầu trời để bắn.",
      reward: "Mỗi máy bay bị hạ nhận 20 điểm. Trả lời đúng câu hỏi nạp thêm 5 quả đạn; 20 chiếc còn lại tăng tốc ×2."
    },
    maze: {
      round: "VÒNG 2 / 3 • ĐỊA ĐẠO",
      emblem: "🕳️",
      title: "Vượt địa đạo",
      description: "Tìm đường qua mê cung địa đạo trước khi hết 3 phút. Một lính Mỹ xuất hiện sau 5 bước rồi tuần tra lung tung; bạn có 3 mạng.",
      goal: "Tìm lối thoát. Hết 3 mạng hoặc hết giờ thì chốt kết quả và chuyển sang vòng kế tiếp.",
      controls: "Dùng W A S D, phím mũi tên hoặc các nút điều hướng. Nhấn Space để đứng yên và cho địch tuần tra một bước.",
      reward: "Mỗi câu hỏi đúng ở chốt địa đạo cộng 100 điểm; điểm này vẫn được giữ khi hết mạng."
    },
    puzzle: {
      round: "VÒNG 3 / 3 • GIẢI MÃ LỊCH SỬ",
      emblem: "🧩",
      title: "Ghép hình và đoán ảnh",
      description: "Hoàn thành bức ghép trong 5 phút, sau đó chọn đúng tên sự kiện lịch sử trong ảnh.",
      goal: "Ghép đủ 8 mảnh vào đúng vị trí rồi trả lời câu hỏi nhận diện bức ảnh.",
      controls: "Bấm một mảnh nằm cạnh ô trống để di chuyển; dùng các nút mảnh ghép trên màn hình.",
      reward: "Trả lời đúng tên ảnh nhận điểm vòng 3; thứ hạng sau giảm 5 điểm mỗi bậc."
    }
  };
  let briefingStage = "b52";

  function showRoundBriefing(stage) {
    briefingStage = stage;
    const briefing = ROUND_BRIEFINGS[stage];
    if (!briefing) return;
    $("#briefingRound").textContent = briefing.round;
    $("#briefingEmblem").textContent = briefing.emblem;
    $("#briefingTitle").textContent = briefing.title;
    $("#briefingDescription").textContent = briefing.description;
    $("#briefingGoal").textContent = briefing.goal;
    $("#briefingControls").textContent = briefing.controls;
    $("#briefingReward").textContent = briefing.reward;
    $("#btnBriefingStart").textContent = `Bắt đầu ${briefing.round.split("•")[0].trim()} →`;
    showMgScreen("screenBriefing");
  }

  function startBriefingRound() {
    if (briefingStage === "b52") {
      showMgScreen("screenB52");
      initB52();
    } else if (briefingStage === "maze") {
      b52StopAll();
      showMgScreen("screenMaze");
      initMaze(roomClient?.seed);
    } else if (briefingStage === "puzzle") {
      b52StopAll();
      showMgScreen("screenPuzzle");
      initPuzzle();
    }
  }

  $("#btnBriefingStart").addEventListener("click", startBriefingRound);

  function startRound1() {
    soloCampaign = true;
    playerName = ($("#playerName").value || "").trim() || "Chiến sĩ Đổi Mới";
    showRoundBriefing("b52");
  }

  function startRound2() {
    clearTimeout(b52AdvanceTimerId);
    b52AdvanceTimerId = null;
    b52StopAll();
    showRoundBriefing("maze");
  }

  async function startRound3() {
    if (isRoomCampaign()) {
      try {
        $("#mazeRankSummary").textContent = "Đang chuyển cả phòng sang Vòng 3…";
        await roomRequest(`/api/rooms/${roomClient.code}/advance`, "POST", { playerId: roomClient.playerId });
        await pollRoom();
      } catch (error) {
        $("#mazeRankSummary").textContent = error.message;
      }
      return;
    }
    showRoundBriefing("puzzle");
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
      if (e.code === "Space") {
        const target = e.target;
        const isInteractive = target instanceof Element && target.closest("button, input, select, textarea, a, [contenteditable='true']");
        if (!isInteractive) {
          e.preventDefault();
          skipMazeTurn();
        }
        return;
      }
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
