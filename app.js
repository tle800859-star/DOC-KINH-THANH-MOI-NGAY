/* Đọc Kinh Thánh Mỗi Ngày v3 — 5 lộ trình gốc + bài kiểm tra từng tháng. */
(function () {
  "use strict";
  var DATA = window.BIBLE_DATA;
  if (!DATA) return;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  }
  function storeGet(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function storeSet(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* bỏ qua */ }
  }

  var planByCode = {};
  DATA.PLANS.forEach(function (p) { planByCode[p.code] = p; });
  var savedPlan = null;
  try { savedPlan = localStorage.getItem("saved_reading_plan_mode"); } catch (e) {}
  var state = {
    planCode: planByCode[savedPlan] ? savedPlan : DATA.DEFAULT_PLAN,
    month: 1,
    search: "",
    filter: "all",
    quizMonth: 1,
    highlightId: null
  };
  function plan() { return planByCode[state.planCode]; }
  function dayId(month, day) { return "m" + month + "d" + day; }
  function completedSet() {
    return new Set(storeGet("completed_days_" + state.planCode, []));
  }
  function saveCompleted(set) {
    storeSet("completed_days_" + state.planCode, Array.from(set));
  }
  function notesMap() { return storeGet("notes_" + state.planCode, {}); }

  /* ---------- Câu gốc trong ngày ---------- */
  function renderVerse() {
    var now = new Date();
    var start = new Date(now.getFullYear(), 0, 0);
    var doy = Math.floor((now - start) / 86400000);
    var v = DATA.VERSES[doy % DATA.VERSES.length];
    $("verse-text").textContent = "“" + v.text + "”";
    $("verse-reference").textContent = v.reference;
  }

  /* ---------- Bộ chọn 5 lộ trình ---------- */
  function renderPlanCards() {
    $("plan-grid").innerHTML = DATA.PLANS.map(function (p) {
      var total = DATA.planTotalDays(p);
      var done = storeGet("completed_days_" + p.code, []).length;
      var active = p.code === state.planCode;
      return '<button type="button" class="plan-card' + (active ? " active" : "") + '" role="radio" aria-checked="' + active + '" data-plan="' + p.code + '">' +
        '<span class="plan-card-title">' + esc(p.title) + "</span>" +
        '<span class="plan-card-sub">' + esc(p.subtitle) + "</span>" +
        '<span class="plan-card-meta">' + p.months.length + " tháng · " + total + " ngày đọc · đã đọc " + done + "/" + total + "</span>" +
        "</button>";
    }).join("");
    Array.prototype.forEach.call($("plan-grid").querySelectorAll("[data-plan]"), function (btn) {
      btn.addEventListener("click", function () { switchPlan(btn.getAttribute("data-plan")); });
    });
  }

  function switchPlan(code) {
    if (!planByCode[code]) return;
    state.planCode = code;
    state.month = 1;
    state.quizMonth = 1;
    state.search = "";
    $("search-input").value = "";
    try { localStorage.setItem("saved_reading_plan_mode", code); } catch (e) {}
    renderAll();
  }

  /* ---------- Tiến độ ---------- */
  function renderProgress() {
    var p = plan();
    var total = DATA.planTotalDays(p);
    var done = completedSet().size;
    var pct = DATA.progressPercent(done, total);
    $("progress-plan").textContent = p.title;
    $("progress-count").textContent = done + " / " + total;
    $("progress-percent").textContent = String(pct).replace(".", ",") + "%";
    $("progress-fill").style.width = pct + "%";
    $("progress-bar").setAttribute("aria-valuenow", pct);
    $("progress-note").textContent = done === 0
      ? "Chưa có ngày nào được đánh dấu. Hãy bắt đầu với Tháng 1, Ngày 1!"
      : "Tiến độ của lộ trình này được lưu tự động trên trình duyệt này.";
  }

  /* ---------- Tháng + lịch đọc ---------- */
  function renderMonthTabs() {
    $("month-tabs").innerHTML = plan().months.map(function (m) {
      var active = m.month === state.month && !state.search;
      return '<button type="button" role="tab" aria-selected="' + active + '" class="month-tab' + (active ? " active" : "") + '" data-month="' + m.month + '">Tháng ' + m.month + "</button>";
    }).join("");
    Array.prototype.forEach.call($("month-tabs").querySelectorAll("[data-month]"), function (btn) {
      btn.addEventListener("click", function () {
        state.month = Number(btn.getAttribute("data-month"));
        state.search = ""; $("search-input").value = "";
        renderSchedule();
      });
    });
  }

  function renderMonthInfo() {
    var m = plan().months.filter(function (x) { return x.month === state.month; })[0];
    if (!m || state.search) { $("month-info").innerHTML = state.search ? "<p>Đang tìm trong toàn bộ lộ trình.</p>" : ""; return; }
    var core = (m.coreDoc || []).map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("");
    var verses = (m.foundationVerses || []).map(function (v) {
      return "<li><strong>" + esc(v.ref) + ":</strong> “" + esc(v.text) + "”</li>";
    }).join("");
    $("month-info").innerHTML =
      "<h3>" + esc(m.title) + "</h3>" +
      "<p><strong>Sách bao phủ:</strong> " + esc(m.books) + " · <strong>" + m.schedule.length + " ngày đọc</strong> · " + m.totalChapters + " chương</p>" +
      (m.overview ? "<p>" + esc(m.overview) + "</p>" : "") +
      (core ? "<h4>Bản chất cốt lõi</h4><ul>" + core + "</ul>" : "") +
      (verses ? "<h4>Câu gốc nền tảng</h4><ul>" + verses + "</ul>" : "");
  }

  function collectDays() {
    var q = norm(state.search.trim());
    var done = completedSet();
    var out = [];
    plan().months.forEach(function (m) {
      if (!q && m.month !== state.month) return;
      m.schedule.forEach(function (s) {
        var id = dayId(m.month, s.day);
        var isDone = done.has(id);
        if (state.filter === "done" && !isDone) return;
        if (state.filter === "todo" && isDone) return;
        if (q) {
          var hay = norm(s.passage + " " + m.title + " " + m.books + " ngay " + s.day + " thang " + m.month);
          if (hay.indexOf(q) === -1 && String(s.day) !== state.search.trim()) return;
        }
        out.push({ month: m.month, monthTitle: m.title, day: s.day, passage: s.passage, id: id, done: isDone });
      });
    });
    return out;
  }

  function renderSchedule() {
    $("plan-current-title").textContent = plan().title;
    $("plan-current-subtitle").textContent = plan().subtitle;
    renderMonthTabs();
    renderMonthInfo();
    var days = collectDays();
    $("result-count").textContent = days.length + " ngày đọc" + (state.search ? " khớp tìm kiếm trong lộ trình này" : " trong Tháng " + state.month) + ".";
    $("day-empty").hidden = days.length > 0;
    $("day-grid").innerHTML = days.map(function (d) {
      return '<article class="day-card' + (d.done ? " done" : "") + (state.highlightId === d.id ? " highlight" : "") + '" id="card-' + d.id + '">' +
        '<label class="day-check"><input type="checkbox" data-day="' + d.id + '"' + (d.done ? " checked" : "") +
        ' aria-label="Đánh dấu đã đọc Tháng ' + d.month + " Ngày " + d.day + ": " + esc(d.passage) + '"> Đã đọc xong</label>' +
        '<button type="button" class="day-main" data-detail="' + d.id + '" data-month="' + d.month + '" data-daynum="' + d.day + '">' +
        '<span class="day-label">Tháng ' + d.month + " · Ngày " + d.day + "</span>" +
        '<span class="day-passage">' + esc(d.passage) + "</span></button></article>";
    }).join("");
    Array.prototype.forEach.call($("day-grid").querySelectorAll("[data-day]"), function (cb) {
      cb.addEventListener("change", function () {
        var set = completedSet();
        if (cb.checked) set.add(cb.getAttribute("data-day")); else set.delete(cb.getAttribute("data-day"));
        saveCompleted(set);
        renderProgress(); renderPlanCards(); renderSchedule();
      });
    });
    Array.prototype.forEach.call($("day-grid").querySelectorAll("[data-detail]"), function (btn) {
      btn.addEventListener("click", function () {
        openDayDetail(Number(btn.getAttribute("data-month")), Number(btn.getAttribute("data-daynum")));
      });
    });
  }

  function gotoDay(month, day) {
    state.month = month; state.search = ""; $("search-input").value = "";
    state.filter = "all"; $("filter-select").value = "all";
    state.highlightId = dayId(month, day);
    renderSchedule();
    var el = $("card-" + state.highlightId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  /* ---------- Hộp thoại ---------- */
  function openModal(title, bodyHtml) {
    $("modal-title").textContent = title;
    $("modal-body").innerHTML = bodyHtml;
    $("modal-overlay").hidden = false;
    $("modal-close").focus();
  }
  function closeModal() { $("modal-overlay").hidden = true; }
  $("modal-close").addEventListener("click", closeModal);
  $("modal-overlay").addEventListener("click", function (e) { if (e.target === this) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

  function openDayDetail(month, day) {
    var m = plan().months.filter(function (x) { return x.month === month; })[0];
    var s = m.schedule.filter(function (x) { return x.day === day; })[0];
    var id = dayId(month, day);
    var notes = notesMap();
    openModal("Tháng " + month + " · Ngày " + day,
      "<p class='day-passage-big'>" + esc(s.passage) + "</p>" +
      "<p><strong>Chủ đề tháng:</strong> " + esc(m.title) + "</p>" +
      (m.overview ? "<p>" + esc(m.overview) + "</p>" : "") +
      '<div class="field"><label for="note-input">Ghi chú cá nhân của bạn</label>' +
      '<textarea id="note-input" rows="4" placeholder="Viết điều bạn học được hôm nay…">' + esc(notes[id] || "") + "</textarea></div>" +
      '<button type="button" class="btn btn-primary" id="note-save">Lưu ghi chú</button> ' +
      '<span class="form-note" id="note-status" aria-live="polite"></span>');
    $("note-save").addEventListener("click", function () {
      var n = notesMap();
      n[id] = $("note-input").value;
      storeSet("notes_" + state.planCode, n);
      $("note-status").textContent = "Đã lưu ghi chú trên trình duyệt này.";
    });
  }

  /* ---------- Bài kiểm tra ---------- */
  function quizFallbackNote() {
    if (state.planCode === "chronological" && state.quizMonth > 3)
      return "Tháng này dùng ngân hàng câu hỏi chung như bản gốc (lộ trình Lịch Sử có bộ riêng cho Tháng 1–3).";
    if (state.planCode === "fast6")
      return "Lộ trình 6 Tháng Nhanh dùng ngân hàng câu hỏi chung như bản gốc.";
    return "";
  }
  function renderQuizMonths() {
    $("quiz-month-select").innerHTML = plan().months.map(function (m) {
      return '<option value="' + m.month + '"' + (m.month === state.quizMonth ? " selected" : "") + ">Tháng " + m.month + "</option>";
    }).join("");
  }
  function optionRadios(name, options) {
    return options.map(function (o, i) {
      return '<label class="quiz-option"><input type="radio" name="' + name + '" value="' + esc(o.value) + '"> ' + esc(o.label) + "</label>";
    }).join("");
  }
  function renderQuiz() {
    renderQuizMonths();
    var quiz = DATA.resolveQuiz(state.planCode, state.quizMonth);
    $("quiz-status").textContent = "";
    if (!quiz) { $("quiz-list").innerHTML = "<p>Chưa có bài kiểm tra cho tháng này.</p>"; return; }
    var note = quizFallbackNote();
    $("quiz-list").innerHTML =
      "<h3>" + esc(quiz.title) + "</h3>" +
      (note ? '<p class="quiz-note">' + esc(note) + "</p>" : "") +
      '<fieldset class="quiz-q" id="quiz-q1"><legend>Câu 1 (Trắc nghiệm): ' + esc(quiz.q1.question) + "</legend>" +
      optionRadios("q1", quiz.q1.options) + '<div class="quiz-result" id="result-q1" aria-live="polite"></div></fieldset>' +
      '<fieldset class="quiz-q" id="quiz-q2"><legend>Câu 2 (Đúng/Sai): ' + esc(quiz.q2.question) + "</legend>" +
      optionRadios("q2", quiz.q2.options) + '<div class="quiz-result" id="result-q2" aria-live="polite"></div></fieldset>' +
      '<div class="quiz-q" id="quiz-q3"><label for="q3-input"><strong>Câu 3 (Tự luận ngắn):</strong> ' + esc(quiz.q3.prompt) + "</label>" +
      (quiz.q3.guide ? '<p class="quiz-guide">' + esc(quiz.q3.guide) + "</p>" : "") +
      '<textarea id="q3-input" rows="4" placeholder="Viết câu trả lời của bạn…"></textarea>' +
      '<div class="quiz-result" id="result-q3" aria-live="polite"></div></div>' +
      '<button type="button" class="btn btn-primary" id="quiz-submit">Nộp Bài &amp; Xem Đáp Án</button>';
    $("quiz-submit").addEventListener("click", submitQuiz);
  }
  function picked(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : null;
  }
  function correctLabel(q) {
    var o = q.options.filter(function (x) { return x.value === q.correct; })[0];
    return o ? o.label : q.correct;
  }
  function submitQuiz() {
    var quiz = DATA.resolveQuiz(state.planCode, state.quizMonth);
    var a1 = picked("q1"), a2 = picked("q2"), a3 = $("q3-input").value.trim();
    if (!a1 || !a2 || !a3) {
      $("quiz-status").textContent = "Vui lòng trả lời đầy đủ cả 3 câu hỏi trước khi nộp bài!";
      return;
    }
    function verdict(elId, ok, q) {
      $(elId).innerHTML = '<p class="' + (ok ? "ok" : "wrong") + '">' + (ok ? "✅ Chính xác!" : "❌ Chưa đúng.") +
        " Đáp án đúng: <strong>" + esc(correctLabel(q)) + "</strong></p><p>" + esc(q.exp || "") + "</p>";
    }
    verdict("result-q1", a1 === quiz.q1.correct, quiz.q1);
    verdict("result-q2", a2 === quiz.q2.correct, quiz.q2);
    $("result-q3").innerHTML = "<p>📝 Đáp án mẫu / gợi ý đối chiếu:</p><p>" + esc(quiz.q3.guide || "") + "</p>";
    var correctCount = (a1 === quiz.q1.correct ? 1 : 0) + (a2 === quiz.q2.correct ? 1 : 0);
    $("quiz-status").textContent = "Đã nộp bài. Câu khách quan đúng " + correctCount + "/2; câu tự luận hãy đối chiếu đáp án mẫu bên dưới.";
    var results = storeGet("quiz_results", []);
    results.push({ plan: state.planCode, month: state.quizMonth, q1: a1, q2: a2, q3: a3, correct: correctCount, at: new Date().toISOString() });
    storeSet("quiz_results", results);
  }

  /* ---------- Suy ngẫm / Video / Trích dẫn ---------- */
  function renderReflections() {
    $("reflection-grid").innerHTML = DATA.REFLECTIONS.map(function (r, i) {
      return '<article class="reflection-card"><h3>' + esc(r.title) + "</h3><p>" + esc(r.excerpt) + "</p>" +
        '<button type="button" class="btn btn-outline" data-reflection="' + i + '">Đọc bài suy ngẫm</button></article>';
    }).join("");
    Array.prototype.forEach.call($("reflection-grid").querySelectorAll("[data-reflection]"), function (btn) {
      btn.addEventListener("click", function () {
        var r = DATA.REFLECTIONS[Number(btn.getAttribute("data-reflection"))];
        openModal(r.title, r.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join(""));
      });
    });
  }
  function renderVideos() {
    $("video-grid").innerHTML = DATA.VIDEOS.map(function (v) {
      return '<article class="video-card"><h3>' + esc(v.title) + "</h3>" +
        '<button type="button" class="btn btn-primary" data-video="' + esc(v.id) + '" aria-label="Phát video ' + esc(v.title) + '">▶ Phát video</button>' +
        '<div class="video-frame" id="frame-' + esc(v.id) + '"></div></article>';
    }).join("");
    Array.prototype.forEach.call($("video-grid").querySelectorAll("[data-video]"), function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-video");
        $("frame-" + id).innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1" title="Video YouTube" loading="lazy" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
        btn.hidden = true;
      });
    });
  }
  function renderQuotes() {
    var personal = storeGet("personal_quotes", []);
    var built = DATA.VERSES.map(function (v) {
      return '<article class="quote-card"><p>“' + esc(v.text) + '”</p><p class="quote-ref">' + esc(v.reference) +
        (v.topic ? ' · <span class="quote-topic">' + esc(v.topic) + "</span>" : "") + "</p></article>";
    }).join("");
    var mine = personal.map(function (v, i) {
      return '<article class="quote-card personal"><p>“' + esc(v.text) + '”</p><p class="quote-ref">' + esc(v.reference) +
        (v.topic ? ' · <span class="quote-topic">' + esc(v.topic) + "</span>" : "") + "</p>" +
        '<button type="button" class="btn btn-small btn-danger-ghost" data-del-quote="' + i + '">Xóa trích dẫn này</button></article>';
    }).join("");
    $("quote-grid").innerHTML = built + mine;
    Array.prototype.forEach.call($("quote-grid").querySelectorAll("[data-del-quote]"), function (btn) {
      btn.addEventListener("click", function () {
        var arr = storeGet("personal_quotes", []);
        arr.splice(Number(btn.getAttribute("data-del-quote")), 1);
        storeSet("personal_quotes", arr);
        renderQuotes();
      });
    });
  }

  /* ---------- Sự kiện chung ---------- */
  $("search-input").addEventListener("input", function () { state.search = this.value; renderSchedule(); });
  $("filter-select").addEventListener("change", function () { state.filter = this.value; renderSchedule(); });
  $("quiz-month-select").addEventListener("change", function () { state.quizMonth = Number(this.value); renderQuiz(); });
  $("quiz-restart").addEventListener("click", renderQuiz);
  $("reset-btn").addEventListener("click", function () {
    if (window.confirm("Đặt lại toàn bộ tiến độ của lộ trình đang chọn? Các lộ trình khác không bị ảnh hưởng.")) {
      saveCompleted(new Set());
      renderProgress(); renderPlanCards(); renderSchedule();
    }
  });
  $("continue-btn").addEventListener("click", function () {
    var done = completedSet();
    for (var i = 0; i < plan().months.length; i++) {
      var m = plan().months[i];
      for (var j = 0; j < m.schedule.length; j++) {
        if (!done.has(dayId(m.month, m.schedule[j].day))) { gotoDay(m.month, m.schedule[j].day); return; }
      }
    }
    $("progress-note").textContent = "Bạn đã hoàn thành toàn bộ lộ trình này. Chúc mừng!";
  });
  $("today-btn").addEventListener("click", function () {
    var now = new Date();
    var month = Math.min(now.getMonth() + 1, plan().months.length);
    var m = plan().months[month - 1];
    var day = m.schedule[Math.min(now.getDate(), m.schedule.length) - 1].day;
    gotoDay(month, day);
  });
  $("quote-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var arr = storeGet("personal_quotes", []);
    arr.push({ text: $("quote-text").value.trim(), reference: $("quote-reference").value.trim(), topic: $("quote-topic").value.trim() });
    storeSet("personal_quotes", arr);
    this.reset();
    $("quote-form-note").textContent = "Đã thêm trích dẫn của bạn.";
    renderQuotes();
  });

  function renderAll() {
    renderPlanCards();
    renderProgress();
    renderSchedule();
    renderQuiz();
  }
  renderVerse();
  renderAll();
  renderReflections();
  renderVideos();
  renderQuotes();
})();
