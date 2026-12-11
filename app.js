(() => {
  "use strict";

  // DOM Helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // Screens
  const screens = {
    lobby: $("#screenLobby"),
    quiz: $("#screenQuiz"),
    result: $("#screenResult")
  };

  // State
  let selectedMode = "all";
  let timerEnabled = true;
  let shuffleOptionsEnabled = true;
  let playerName = "";

  let activeQuestions = [];
  let currentIndex = 0;
  let score = 0;
  let streak = 0;
  let maxStreak = 0;
  let currentInflation = 774.7;
  let fiftyLeft = 2;
  let hintLeft = 2;
  let answered = false;
  let timerId = null;
  let timeLeft = 45;
  let history = []; // { question, chosenText, correctText, isCorrect, earned }

  const LB_KEY = "vnr202_doimoi_leaderboard_v1";
  const OPT_LETTERS = ["A", "B", "C", "D"];

  // Init
  function init() {
    bindEvents();
    renderLeaderboard();
  }

  function showScreen(name) {
    Object.values(screens).forEach((el) => el.classList.remove("active"));
    screens[name].classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindEvents() {
    // Mode selection
    $$("#modeGrid .mode-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#modeGrid .mode-card").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        selectedMode = btn.dataset.mode;
      });
    });

    $("#btnStart").addEventListener("click", startGame);
    $("#btnHome").addEventListener("click", confirmExitToLobby);
    $("#btnQuitQuiz").addEventListener("click", confirmExitToLobby);

    $("#btnNext").addEventListener("click", nextQuestion);
    $("#btnFiftyFifty").addEventListener("click", useFiftyFifty);
    $("#btnHint").addEventListener("click", useHint);

    $("#btnPlayAgain").addEventListener("click", startGame);
    $("#btnBackLobby").addEventListener("click", () => showScreen("lobby"));
    $("#btnCopyShare").addEventListener("click", copyShareResult);
    $("#btnClearBoard").addEventListener("click", clearLeaderboard);

    // Review filters
    $$(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        $$(".filter-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        renderReviewList(chip.dataset.filter);
      });
    });

    // Reference modal
    $("#btnReference").addEventListener("click", () => $("#refModal").classList.remove("hidden"));
    $("#btnCloseRef").addEventListener("click", () => $("#refModal").classList.add("hidden"));
    $("#refModal").addEventListener("click", (e) => {
      if (e.target === $("#refModal")) $("#refModal").classList.add("hidden");
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (!$("#refModal").classList.contains("hidden")) {
        if (e.key === "Escape") $("#refModal").classList.add("hidden");
        return;
      }
      if (!screens.quiz.classList.contains("active")) return;

      const key = e.key.toUpperCase();
      if (!answered) {
        const idxMap = { "1": 0, "2": 1, "3": 2, "4": 3, A: 0, B: 1, C: 2, D: 3 };
        if (key in idxMap) {
          const optBtns = $$("#optionsList .option-btn");
          const target = optBtns[idxMap[key]];
          if (target && !target.disabled && !target.classList.contains("eliminated")) {
            target.click();
          }
        }
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        nextQuestion();
      }
    });
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildQuestionPool(mode) {
    let pool = [];
    if (mode === "all") pool = [...QUIZ_QUESTIONS];
    else if (mode === "hard" || mode === "super_hard") {
      pool = QUIZ_QUESTIONS.filter((q) => q.difficulty === mode);
    } else {
      pool = QUIZ_QUESTIONS.filter((q) => q.section === mode);
    }

    // Shuffle question order while keeping a balanced flow
    pool = shuffleArray(pool);

    return pool.map((q) => {
      const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correct }));
      const finalOpts = shuffleOptionsEnabled ? shuffleArray(indexed) : indexed;
      return {
        ...q,
        preparedOptions: finalOpts
      };
    });
  }

  function startGame() {
    playerName = ($("#playerName").value || "").trim() || "Chiến sĩ Đổi Mới";
    timerEnabled = $("#toggleTimer").checked;
    shuffleOptionsEnabled = $("#toggleShuffle").checked;

    activeQuestions = buildQuestionPool(selectedMode);
    currentIndex = 0;
    score = 0;
    streak = 0;
    maxStreak = 0;
    currentInflation = 774.7;
    fiftyLeft = 2;
    hintLeft = 2;
    history = [];

    $("#hudTimerBox").style.display = timerEnabled ? "flex" : "none";
    showScreen("quiz");
    renderQuestion();
  }

  function confirmExitToLobby() {
    if (screens.quiz.classList.contains("active")) {
      clearInterval(timerId);
    }
    showScreen("lobby");
  }

  function renderQuestion() {
    clearInterval(timerId);
    answered = false;

    const q = activeQuestions[currentIndex];
    const total = activeQuestions.length;

    // HUD updates
    $("#hudProgress").textContent = `${currentIndex + 1} / ${total}`;
    $("#hudScore").textContent = score.toLocaleString("vi-VN");
    $("#hudStreak").textContent = `${streak} 🔥`;
    $("#hudInflation").textContent = `${currentInflation.toFixed(1).replace(".", ",")}%`;

    const crisisPct = Math.max(8, ((currentInflation - 12.7) / (774.7 - 12.7)) * 100);
    $("#crisisFill").style.width = `${crisisPct}%`;
    $("#quizProgressFill").style.width = `${(currentIndex / total) * 100}%`;

    // Badges
    $("#qSectionBadge").textContent = q.sectionLabel;
    const diffBadge = $("#qDiffBadge");
    diffBadge.textContent = q.difficultyLabel;
    diffBadge.className = `badge badge-diff ${q.difficulty}`;

    // Lifelines
    $("#countFifty").textContent = fiftyLeft;
    $("#countHint").textContent = hintLeft;
    $("#btnFiftyFifty").disabled = fiftyLeft <= 0;
    $("#btnHint").disabled = hintLeft <= 0;

    // Text & Hint
    $("#qText").textContent = q.question;
    $("#hintBanner").classList.add("hidden");
    $("#hintText").textContent = q.hint;

    // Feedback hidden
    $("#feedbackPanel").classList.add("hidden");

    // Options
    const list = $("#optionsList");
    list.innerHTML = "";
    q.preparedOptions.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.idx = idx;
      btn.innerHTML = `<span class="opt-key">${OPT_LETTERS[idx]}</span><span>${escapeHtml(opt.text)}</span>`;
      btn.addEventListener("click", () => handleAnswer(idx));
      list.appendChild(btn);
    });

    // Timer
    if (timerEnabled) {
      timeLeft = q.difficulty === "super_hard" ? 60 : 45;
      updateTimerDisplay();
      timerId = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
          clearInterval(timerId);
          handleAnswer(-1); // Timeout
        }
      }, 1000);
    }
  }

  function updateTimerDisplay() {
    $("#hudTimer").textContent = `${timeLeft}s`;
    if (timeLeft <= 10) $("#hudTimerBox").classList.add("warning");
    else $("#hudTimerBox").classList.remove("warning");
  }

  function useFiftyFifty() {
    if (answered || fiftyLeft <= 0) return;
    const q = activeQuestions[currentIndex];
    const wrongIndices = q.preparedOptions
      .map((opt, idx) => (!opt.isCorrect ? idx : -1))
      .filter((idx) => idx !== -1);

    const toRemove = shuffleArray(wrongIndices).slice(0, 2);
    const optBtns = $$("#optionsList .option-btn");
    toRemove.forEach((idx) => optBtns[idx].classList.add("eliminated"));

    fiftyLeft--;
    $("#countFifty").textContent = fiftyLeft;
    $("#btnFiftyFifty").disabled = true;
  }

  function useHint() {
    if (answered || hintLeft <= 0) return;
    $("#hintBanner").classList.remove("hidden");
    hintLeft--;
    $("#countHint").textContent = hintLeft;
    $("#btnHint").disabled = true;
  }

  function handleAnswer(chosenIdx) {
    if (answered) return;
    answered = true;
    clearInterval(timerId);
    $("#hudTimerBox").classList.remove("warning");
    $("#btnFiftyFifty").disabled = true;
    $("#btnHint").disabled = true;

    const q = activeQuestions[currentIndex];
    const optBtns = $$("#optionsList .option-btn");
    const correctIdx = q.preparedOptions.findIndex((o) => o.isCorrect);
    const isCorrect = chosenIdx === correctIdx;

    optBtns.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === correctIdx) btn.classList.add("correct");
      else if (idx === chosenIdx) btn.classList.add("wrong");
    });

    let earned = 0;
    if (isCorrect) {
      streak++;
      if (streak > maxStreak) maxStreak = streak;
      const basePts = q.difficulty === "super_hard" ? 180 : 100;
      const streakBonus = Math.min(streak - 1, 5) * 25;
      const speedBonus = timerEnabled ? Math.floor(timeLeft * 1.2) : 0;
      earned = basePts + streakBonus + speedBonus;
      score += earned;

      // Drop inflation proportionally toward 12.7%
      const dropPerCorrect = (774.7 - 12.7) / activeQuestions.length;
      currentInflation = Math.max(12.7, currentInflation - dropPerCorrect);
    } else {
      streak = 0;
      currentInflation = Math.min(774.7, currentInflation + 18.5);
    }

    $("#hudScore").textContent = score.toLocaleString("vi-VN");
    $("#hudStreak").textContent = `${streak} 🔥`;
    $("#hudInflation").textContent = `${currentInflation.toFixed(1).replace(".", ",")}%`;

    history.push({
      question: q,
      chosenText: chosenIdx >= 0 ? q.preparedOptions[chosenIdx].text : "(Hết thời gian)",
      correctText: q.preparedOptions[correctIdx].text,
      isCorrect,
      earned
    });

    // Show feedback
    const fbHeader = $("#feedbackHeader");
    fbHeader.className = `feedback-header ${isCorrect ? "is-correct" : "is-wrong"}`;
    $("#feedbackIcon").textContent = isCorrect ? "✓" : "✕";
    $("#feedbackStatus").textContent =
      chosenIdx === -1 ? "Hết thời gian!" : isCorrect ? "Chính xác!" : "Chưa chính xác!";
    $("#feedbackPoints").textContent = isCorrect ? `+${earned} điểm` : "+0 điểm";
    $("#feedbackExplain").textContent = q.explanation;
    $("#feedbackSource").textContent = `Nguồn: ${q.source}`;

    const isLast = currentIndex === activeQuestions.length - 1;
    $("#btnNextText").textContent = isLast ? "Xem kết quả tổng kết" : "Câu tiếp theo";
    $("#feedbackPanel").classList.remove("hidden");
  }

  function nextQuestion() {
    if (currentIndex < activeQuestions.length - 1) {
      currentIndex++;
      renderQuestion();
    } else {
      finishGame();
    }
  }

  function finishGame() {
    $("#quizProgressFill").style.width = "100%";
    const total = history.length;
    const correctCount = history.filter((h) => h.isCorrect).length;
    const acc = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    let rank = "Người Tìm Đường";
    let sub = "Hãy đọc lại Cẩm nang số liệu và thử thách lại nhé!";
    if (acc >= 90) {
      rank = "Kiến Trúc Sư Đổi Mới";
      sub = "Bản lĩnh lý luận sắc bén và nắm chắc thực tiễn 1982–1996!";
    } else if (acc >= 75) {
      rank = "Nhà Cải Cách Bản Lĩnh";
      sub = "Bạn đã vượt qua phần lớn các câu hỏi bẫy Khó & Siêu khó!";
    } else if (acc >= 50) {
      rank = "Chiến Sĩ Vượt Khủng Hoảng";
      sub = "Nền tảng khá tốt — ôn thêm các mốc Hội nghị để đạt tuyệt đối!";
    }

    $("#resultRankPill").textContent = `${correctCount}/${total} CÂU ĐÚNG • ${playerName.toUpperCase()}`;
    $("#resultRankTitle").textContent = rank;
    $("#resultSubtitle").textContent = sub;

    $("#resScore").textContent = score.toLocaleString("vi-VN");
    $("#resAccuracy").textContent = `${acc}%`;
    $("#resInflation").textContent = `${currentInflation.toFixed(1).replace(".", ",")}%`;
    $("#resMaxStreak").textContent = `${maxStreak} 🔥`;

    renderBreakdown();
    $$(".filter-chip").forEach((c) => c.classList.remove("active"));
    $$(".filter-chip")[0].classList.add("active");
    renderReviewList("all");

    saveLeaderboard({ name: playerName, score, acc, mode: selectedMode, date: Date.now() });
    renderLeaderboard();
    showScreen("result");
  }

  function renderBreakdown() {
    const sections = [
      { key: "ly_luan", title: "1.1. Lý luận (1982–1996)" },
      { key: "thuc_tien", title: "1.2. Thực tiễn & Số liệu" },
      { key: "bai_hoc", title: "1.3. Bài học & Vận dụng" }
    ];

    const grid = $("#breakdownGrid");
    grid.innerHTML = "";
    sections.forEach((sec) => {
      const items = history.filter((h) => h.question.section === sec.key);
      const ok = items.filter((h) => h.isCorrect).length;
      const card = document.createElement("div");
      card.className = "bd-card";
      card.innerHTML = `
        <div class="bd-title">${sec.title}</div>
        <div class="bd-val">${items.length ? `${ok} / ${items.length} đúng` : "Không có trong chế độ"}</div>
      `;
      grid.appendChild(card);
    });
  }

  function renderReviewList(filter) {
    const list = $("#reviewList");
    list.innerHTML = "";
    const filtered = filter === "wrong" ? history.filter((h) => !h.isCorrect) : history;

    if (filtered.length === 0) {
      list.innerHTML = `<p class="empty-note">Tuyệt vời! Bạn không sai câu nào.</p>`;
      return;
    }

    filtered.forEach((item, i) => {
      const div = document.createElement("div");
      div.className = `review-item ${item.isCorrect ? "" : "is-wrong"}`;
      div.innerHTML = `
        <div class="rev-q">${i + 1}. [${item.question.difficultyLabel}] ${escapeHtml(item.question.question)}</div>
        <div class="rev-ans">
          <strong>Bạn chọn:</strong> ${escapeHtml(item.chosenText)}<br/>
          <strong>Đáp án chuẩn:</strong> <span class="accent-emerald">${escapeHtml(item.correctText)}</span>
        </div>
        <div class="rev-exp">
          ${escapeHtml(item.question.explanation)} <em>(${escapeHtml(item.question.source)})</em>
        </div>
      `;
      list.appendChild(div);
    });
  }

  function copyShareResult() {
    const total = history.length;
    const ok = history.filter((h) => h.isCorrect).length;
    const text = `[VNR202 - Hành Trình Đổi Mới 1982–1996]\nNgười chơi: ${playerName}\nKết quả: ${ok}/${total} câu đúng • ${score} điểm • Danh hiệu: ${$("#resultRankTitle").textContent}\nLạm phát cuối kỳ: ${$("#resInflation").textContent}`;
    navigator.clipboard?.writeText(text).then(() => {
      const btn = $("#btnCopyShare");
      const old = btn.textContent;
      btn.textContent = "✓ Đã sao chép!";
      setTimeout(() => (btn.textContent = old), 1800);
    });
  }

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
              <span>${escapeHtml(item.name)} (${item.acc}%)</span>
            </div>
            <span class="lb-score">${item.score.toLocaleString("vi-VN")}đ</span>
          </div>`
        )
        .join("");
    } catch (_) {}
  }

  function clearLeaderboard() {
    localStorage.removeItem(LB_KEY);
    renderLeaderboard();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  init();
})();
