(() => {
  "use strict";

  const $ = selector => document.querySelector(selector);
  const ROOM_KEY = "vnr202_room";
  let hostRoom = null;
  let pollId = null;
  let roomEvents = null;
  let christmasContext = null;
  let christmasPlayedRoom = null;

  function prepareChristmasAudio() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!christmasContext) christmasContext = new AudioContextClass();
    if (christmasContext.state === "suspended") christmasContext.resume().catch(() => {});
    return christmasContext;
  }

  function playChristmasJingle() {
    const context = prepareChristmasAudio();
    if (!context) {
      $("#christmasMusicStatus").textContent = "Trình duyệt này không hỗ trợ phát nhạc. Hãy thử Chrome hoặc Edge.";
      return;
    }
    const scheduleJingle = () => {
      const melody = [659.25, 783.99, 987.77, 783.99, 659.25, 587.33, 659.25, 783.99, 880, 783.99, 659.25, 523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25];
      const startAt = context.currentTime + 0.08;
      melody.forEach((frequency, index) => {
        const start = startAt + index * 0.24;
        [1, 2.4].forEach((partial, partialIndex) => {
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          oscillator.type = "sine";
          oscillator.frequency.setValueAtTime(frequency * partial, start);
          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.exponentialRampToValueAtTime(partialIndex ? 0.035 : 0.12, start + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + (partialIndex ? 0.38 : 0.48));
          oscillator.connect(gain);
          gain.connect(context.destination);
          oscillator.start(start);
          oscillator.stop(start + 0.5);
        });
      });
      $("#christmasMusicStatus").textContent = "🔔 Nhạc chuông Giáng Sinh đang phát!";
    };
    if (context.state === "running") scheduleJingle();
    else context.resume().then(scheduleJingle).catch(() => {
      $("#christmasMusicStatus").textContent = "Trình duyệt đang chặn tự phát nhạc. Bấm nút phát lại để nghe.";
    });
  }

  async function request(path, method = "GET", body = null) {
    const response = await fetch(path, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "Không kết nối được máy chủ phòng.");
    return data;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }

  function saveRoom() {
    if (hostRoom) sessionStorage.setItem(ROOM_KEY, JSON.stringify(hostRoom));
    else sessionStorage.removeItem(ROOM_KEY);
  }

  async function renderRoom(snapshot) {
    hostRoom = { code: snapshot.code, playerId: snapshot.playerId, hostId: snapshot.hostId, host: true };
    saveRoom();
    $("#createRoomForm").classList.add("hidden");
    $("#hostRoomPanel").classList.remove("hidden");
    $("#hostRoomCode").textContent = snapshot.code;
    const players = [...snapshot.players].sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "vi"));
    const progressName = ({ lobby: "Đang chờ", b52: "Đang chơi vòng 1", maze: "Đang chơi vòng 2", puzzle: "Đang chơi vòng 3", done: "Đã xong 3 vòng" });
    $("#hostRoomPlayers").innerHTML = players.length
      ? players.map(player => `<li class="room-player-entry"><span class="room-avatar">${({ medic: "🩺🇻🇳", scout: "🧭🇻🇳", engineer: "🛠️🇻🇳", courier: "📯🇻🇳", radio: "📻🇻🇳" })[player.character] || "🪖🇻🇳"}</span><span><strong>${escapeHtml(player.name)}</strong><br><small>${escapeHtml(({ medic: "Quân y Việt Nam", scout: "Trinh sát Việt Nam", engineer: "Công binh", courier: "Chiến sĩ giao liên", radio: "Chiến sĩ thông tin" })[player.character] || "Bộ đội Việt Nam")}</small></span><span>✓</span></li>`).join("")
      : `<li class="room-player-entry">Chưa có người chơi. Mời mọi người quét QR hoặc nhập mã.</li>`;
    $("#hostRoomBoard").innerHTML = players.length
      ? players.map((player, index) => `<div class="room-rank-row"><strong>#${index + 1}</strong><span>${escapeHtml(player.name)}<br><small>${snapshot.ended ? "Đã kết thúc" : progressName[player.currentStage] || "Đang chơi"}${player.b52Progress ? ` · ${player.b52Progress.down}/68 B-52` : player.b52 ? ` · ${player.b52.down}/68 B-52` : ""}</small><br><small>V1 ${player.b52?.points || player.b52Progress?.points || 0}đ · V2 ${player.maze?.points || 0}đ · V3 ${player.puzzle?.points || 0}đ</small></span><span class="room-rank-points">Tổng ${player.score || 0} điểm</span></div>`).join("")
      : `<p class="empty-note">Chưa có người chơi để xếp hạng.</p>`;
    const hasFinishedCampaign = Boolean(snapshot.ended);
    const everyoneFinished = players.length > 0 && players.every(player => player.currentStage === "done");
    $("#hostWinners").classList.toggle("hidden", !hasFinishedCampaign);
    $("#btnEndHostRoom").classList.toggle("hidden", snapshot.stage === "lobby" || snapshot.ended);
    if (hasFinishedCampaign) {
      const podium = players.slice(0, 3);
      const medals = ["🥇", "🥈", "🥉"];
      $("#hostPodium").innerHTML = podium.map((player, index) => `<div class="christmas-place place-${index + 1}"><span class="christmas-medal">${medals[index]}</span><strong class="christmas-player-name">${escapeHtml(player.name)}</strong><span class="christmas-player-score">${player.score || 0} điểm</span></div>`).join("");
      $("#hostFinalBoard").innerHTML = players.map((player, index) => `<div class="room-rank-row"><strong>#${index + 1}</strong><span><b>${escapeHtml(player.name)}</b><br><small>Vòng 1: ${player.b52?.points || 0}đ · Vòng 2: ${player.maze?.points || 0}đ · Vòng 3: ${player.puzzle?.points || 0}đ</small></span><span class="room-rank-points">${player.score || 0} điểm</span></div>`).join("") || `<p class="empty-note">Chưa có người chơi trong phòng.</p>`;
      if (christmasPlayedRoom !== snapshot.code) {
        christmasPlayedRoom = snapshot.code;
        playChristmasJingle();
      }
    }
    const stageName = snapshot.ended ? "Đã kết thúc trò chơi" : snapshot.stage === "done" && everyoneFinished ? "Mọi người đã xong · chờ chủ phòng chốt kết quả" : snapshot.stage === "done" ? "Có người đang chơi lại từ vòng 1" : ({ lobby: "Đang chờ người chơi", b52: "Vòng 1/3 · Phòng không", maze: "Vòng 2/3 · Địa đạo", puzzle: "Vòng 3/3 · Ghép hình" })[snapshot.stage] || snapshot.stage;
    $("#hostRoomStatus").textContent = `${stageName} · ${players.length} người chơi`;
    $("#btnStartHostRoom").disabled = players.length < 1 || snapshot.stage !== "lobby";
    $("#btnStartHostRoom").textContent = snapshot.stage === "lobby" ? `Bắt đầu trò chơi (${players.length} người)` : "Đã bắt đầu · đang theo dõi";
    $("#btnStartHostRoom").classList.toggle("hidden", snapshot.stage !== "lobby");

    if (!$("#hostRoomQr").dataset.code || $("#hostRoomQr").dataset.code !== snapshot.code) {
      let joinBase = window.location.origin;
      const local = ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
      if (local) {
        try {
          const info = await request("/api/info");
          joinBase = `http://${info.addresses?.[0] || window.location.hostname}:${info.port || 3000}`;
        } catch (_) {}
      }
      const joinUrl = `${joinBase}/?room=${snapshot.code}`;
      $("#hostRoomLink").href = joinUrl;
      $("#hostRoomLink").textContent = joinUrl;
      $("#hostRoomQr").src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(joinUrl)}`;
      $("#hostRoomQr").dataset.code = snapshot.code;
    }
  }

  async function pollRoom() {
    if (!hostRoom) return;
    try {
      const snapshot = await request(`/api/rooms/${hostRoom.code}?playerId=${encodeURIComponent(hostRoom.playerId)}`);
      await renderRoom(snapshot);
    } catch (error) {
      clearInterval(pollId);
      pollId = null;
      hostRoom = null;
      saveRoom();
      $("#createRoomMessage").textContent = `${error.message} Hãy tạo phòng mới.`;
      $("#hostRoomPanel").classList.add("hidden");
      $("#createRoomForm").classList.remove("hidden");
    }
  }

  function startPolling() {
    clearInterval(pollId);
    roomEvents?.close();
    roomEvents = null;
    if (hostRoom && window.EventSource) {
      roomEvents = new EventSource(`/api/rooms/${hostRoom.code}/events?playerId=${encodeURIComponent(hostRoom.playerId)}`);
      roomEvents.onmessage = event => {
        try { renderRoom(JSON.parse(event.data)); } catch (_) {}
      };
    }
    // Keep a slow fallback for networks that block server-sent events.
    pollId = setInterval(pollRoom, 10_000);
  }

  $("#btnCreateHostRoom").addEventListener("click", async () => {
    prepareChristmasAudio();
    try {
      $("#createRoomMessage").textContent = "Đang tạo phòng…";
      const snapshot = await request("/api/rooms", "POST", { name: $("#hostName").value.trim() || "Người tổ chức" });
      await renderRoom(snapshot);
      $("#createRoomMessage").textContent = "Đã tạo phòng. Chủ phòng chỉ quan sát; người chơi tham gia bằng mã hoặc QR.";
      startPolling();
    } catch (error) {
      $("#createRoomMessage").textContent = error.message;
    }
  });

  $("#btnStartHostRoom").addEventListener("click", async () => {
    if (!hostRoom) return;
    prepareChristmasAudio();
    try {
      await request(`/api/rooms/${hostRoom.code}/start`, "POST", { playerId: hostRoom.playerId });
      await pollRoom();
    } catch (error) {
      $("#hostRoomStatus").textContent = error.message;
    }
  });

  $("#btnPlayChristmasMusic").addEventListener("click", playChristmasJingle);

  $("#btnEndHostRoom").addEventListener("click", async () => {
    if (!hostRoom) return;
    const button = $("#btnEndHostRoom");
    button.disabled = true;
    button.textContent = "Đang kết thúc trò chơi…";
    try {
      const snapshot = await request(`/api/rooms/${hostRoom.code}/end`, "POST", { playerId: hostRoom.playerId });
      await renderRoom(snapshot);
      $("#createRoomMessage").textContent = "Đã kết thúc trò chơi cho cả phòng và chốt bảng xếp hạng.";
    } catch (error) {
      $("#hostRoomStatus").textContent = error.message;
      button.disabled = false;
      button.textContent = "Kết thúc trò chơi ngay";
    }
  });

  $("#btnExitHostRoom").addEventListener("click", async () => {
    if (hostRoom) {
      try { await request(`/api/rooms/${hostRoom.code}/close`, "POST", { playerId: hostRoom.playerId }); }
      catch (error) { $("#hostRoomStatus").textContent = error.message; return; }
    }
    clearInterval(pollId);
    roomEvents?.close();
    roomEvents = null;
    hostRoom = null;
    saveRoom();
    window.location.assign("/");
  });

  try {
    const saved = JSON.parse(sessionStorage.getItem(ROOM_KEY) || "null");
    if (saved?.host && saved?.code && saved?.playerId) {
      hostRoom = saved;
      request(`/api/rooms/${saved.code}?playerId=${encodeURIComponent(saved.playerId)}`)
        .then(async snapshot => { await renderRoom(snapshot); startPolling(); })
        .catch(() => { hostRoom = null; saveRoom(); });
    }
  } catch (_) {}
})();
