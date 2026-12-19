/* Đọc Kinh Thánh Mỗi Ngày v5.6 — như v5.5, thêm 84 video Giảng đạo từ worship1.watv.org (mỗi tháng 2 video) với lọc Tất cả/Ngắn/Dài/Giảng đạo. */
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
    highlightId: null,
    quoteTopic: "all",
    quoteSituation: "all",
    quoteSearch: "",
    videoFilter: "all"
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
    renderVideos();
    renderReflections();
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
    var curMonth = new Date().getMonth() + 1;
    var list = (DATA.REFLECTIONS_BY_PLAN && DATA.REFLECTIONS_BY_PLAN[state.planCode]) || DATA.REFLECTIONS;
    var lead = $("reflection-lead");
    if (lead) lead.textContent = "Đang hiện " + list.length + " bài suy ngẫm của lộ trình bạn đang chọn, theo từng tháng, kèm link đọc bài gốc trên WATV. Bài của tháng hiện tại được làm nổi bật.";
    $("reflection-grid").innerHTML = list.map(function (r, i) {
      var cur = r.month === curMonth;
      return '<article class="reflection-card' + (cur ? " current-month" : "") + '">' +
        (cur ? '<p class="current-badge">Tháng hiện tại</p>' : "") +
        "<h3>" + esc(r.title) + "</h3>" +
        '<p class="reflection-verse">' + esc(r.verseRef) + "</p><p>" + esc(r.excerpt) + "</p>" +
        '<button type="button" class="btn btn-outline" data-reflection="' + i + '">Đọc bài suy ngẫm</button> ' +
        '<a class="btn btn-ghost" href="' + esc(r.sourceUrl) + '" target="_blank" rel="noopener">Đọc bài gốc trên WATV</a></article>';
    }).join("");
    Array.prototype.forEach.call($("reflection-grid").querySelectorAll("[data-reflection]"), function (btn) {
      btn.addEventListener("click", function () {
        var r = list[Number(btn.getAttribute("data-reflection"))];
        openModal(r.title,
          '<p class="reflection-verse"><strong>Câu gốc chính:</strong> ' + esc(r.verseRef) + "</p>" +
          r.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
          "<p><strong>Câu hỏi tự xét:</strong> " + esc(r.question) + "</p>" +
          "<p><strong>Lời cầu nguyện:</strong> " + esc(r.prayer) + "</p>" +
          '<p><a href="' + esc(r.sourceUrl) + '" target="_blank" rel="noopener">Đọc bài gốc trên WATV</a></p>');
      });
    });
  }
  function renderVideos() {
    var shorts = ((DATA.VIDEOS_BY_PLAN && DATA.VIDEOS_BY_PLAN[state.planCode]) || DATA.VIDEOS || []).map(function (v) {
      return { month: v.month, theme: v.theme, id: v.id, title: v.title, duration: v.duration, kind: "short" };
    });
    var longs = ((DATA.LONG_VIDEOS_BY_PLAN && DATA.LONG_VIDEOS_BY_PLAN[state.planCode]) || []).map(function (v) {
      return { month: v.month, theme: v.theme, id: v.id, title: v.title, duration: v.duration, kind: "long" };
    });
    var sermons = ((DATA.SERMON_VIDEOS_BY_PLAN && DATA.SERMON_VIDEOS_BY_PLAN[state.planCode]) || []).map(function (v) {
      return { month: v.month, theme: v.theme, id: v.id, title: v.title, duration: v.duration, kind: "sermon", sourceUrl: v.sourceUrl };
    });
    var kindOrder = { short: 0, long: 1, sermon: 2 };
    var all = shorts.concat(longs).concat(sermons).sort(function (a, b) {
      return (a.month - b.month) || (kindOrder[a.kind] - kindOrder[b.kind]);
    });
    var list = state.videoFilter === "all" ? all : all.filter(function (v) { return v.kind === state.videoFilter; });
    Array.prototype.forEach.call(document.querySelectorAll("[data-video-filter]"), function (btn) {
      var active = btn.getAttribute("data-video-filter") === state.videoFilter;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    var lead = $("video-lead");
    if (lead) lead.textContent = "Đang hiện " + list.length + " video của lộ trình bạn đang chọn (" + shorts.length + " video ngắn, " + longs.length + " video bài giảng dài, " + sermons.length + " video Giảng đạo), theo từng tháng. Nhấn vào hình để phát (video chỉ tải khi bạn nhấn).";
    $("video-grid").innerHTML = list.map(function (v, i) {
      var kindLabel = v.kind === "long" ? "Dài" : (v.kind === "sermon" ? "Giảng đạo" : "Ngắn");
      return '<article class="video-card">' +
        '<button type="button" class="video-thumb" data-video="' + esc(v.id) + '" data-frame="frame-' + i + '" aria-label="Phát video ' + kindLabel.toLowerCase() + ' Tháng ' + v.month + ": " + esc(v.title) + '">' +
        '<img src="https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg" alt="" loading="lazy">' +
        '<span class="video-play" aria-hidden="true">▶</span>' +
        '<span class="video-kind video-kind-' + v.kind + '">' + kindLabel + "</span>" +
        (v.duration ? '<span class="video-duration">' + esc(v.duration) + "</span>" : "") +
        "</button>" +
        '<div class="video-meta"><p class="video-month">Tháng ' + v.month + " · " + kindLabel + (v.duration ? " · " + esc(v.duration) : "") + (v.theme ? " · " + esc(v.theme) : "") + "</p>" +
        "<h3>" + esc(v.title) + "</h3>" + (v.sourceUrl ? '<p class="video-source"><a href="' + esc(v.sourceUrl) + '" target="_blank" rel="noopener">Xem trên trang Giảng đạo</a></p>' : "") + "</div>" +
        '<div class="video-frame" id="frame-' + i + '"></div></article>';
    }).join("");
    Array.prototype.forEach.call($("video-grid").querySelectorAll("[data-video]"), function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-video");
        $(btn.getAttribute("data-frame")).innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1" title="Video YouTube" loading="lazy" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
        btn.hidden = true;
      });
    });
  }
  function quoteCard(v, personalIdx) {
    var tags = (v.topics || []).concat(v.situations || []);
    if (v.topic && tags.indexOf(v.topic) === -1) tags.push(v.topic);
    var tagHtml = tags.map(function (t) { return '<span class="quote-topic">' + esc(t) + "</span>"; }).join(" ");
    return '<article class="quote-card' + (personalIdx != null ? " personal" : "") + '"><p>“' + esc(v.text) + '”</p>' +
      '<p class="quote-ref">' + esc(v.reference) + (personalIdx == null ? ' · <span class="quote-source">Bản dịch Phan Khôi 1925</span>' : "") + "</p>" +
      (tagHtml ? '<p class="quote-tags">' + tagHtml + "</p>" : "") +
      '<p class="quote-actions"><button type="button" class="btn btn-small btn-outline" data-copy-quote="' + esc(v.reference) + '">Sao chép</button> ' +
      '<button type="button" class="btn btn-small btn-outline" data-share-quote="' + esc(v.reference) + '">Chia sẻ</button>' +
      (personalIdx != null ? ' <button type="button" class="btn btn-small btn-danger-ghost" data-del-quote="' + personalIdx + '">Xóa</button>' : "") +
      '</p><p class="form-note quote-status" aria-live="polite"></p></article>';
  }
  function findQuote(ref) {
    var all = (DATA.QUOTES || []).concat(storeGet("personal_quotes", []));
    for (var i = 0; i < all.length; i++) if (all[i].reference === ref) return all[i];
    return null;
  }
  function copyText(text, statusEl) {
    function done() { if (statusEl) statusEl.textContent = "Đã sao chép trích dẫn."; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }
  function renderQuoteFilters() {
    function fill(id, items, allLabel, current) {
      $(id).innerHTML = '<option value="all">' + allLabel + "</option>" + items.map(function (t) {
        return '<option value="' + esc(t) + '"' + (t === current ? " selected" : "") + ">" + esc(t) + "</option>";
      }).join("");
    }
    fill("quote-topic-filter", DATA.QUOTE_TOPICS || [], "Tất cả chủ đề", state.quoteTopic);
    fill("quote-situation-filter", DATA.QUOTE_SITUATIONS || [], "Tất cả tình trạng", state.quoteSituation);
  }
  function renderQuotes() {
    renderQuoteFilters();
    var q = norm(state.quoteSearch.trim());
    var built = (DATA.QUOTES || []).filter(function (v) {
      if (state.quoteTopic !== "all" && (v.topics || []).indexOf(state.quoteTopic) === -1) return false;
      if (state.quoteSituation !== "all" && (v.situations || []).indexOf(state.quoteSituation) === -1) return false;
      if (q && norm(v.text + " " + v.reference + " " + (v.topics || []).join(" ") + " " + (v.situations || []).join(" ")).indexOf(q) === -1) return false;
      return true;
    });
    var personal = storeGet("personal_quotes", []);
    var showPersonal = state.quoteTopic === "all" && state.quoteSituation === "all" && !q;
    $("quote-count").textContent = built.length + " trích dẫn Phan Khôi 1925" +
      (state.quoteTopic !== "all" ? " · chủ đề: " + state.quoteTopic : "") +
      (state.quoteSituation !== "all" ? " · tình trạng: " + state.quoteSituation : "") + ".";
    $("quote-grid").innerHTML =
      (built.length ? built.map(function (v) { return quoteCard(v, null); }).join("") : '<p class="empty-state">Không có trích dẫn nào khớp bộ lọc/tìm kiếm.</p>') +
      (showPersonal ? personal.map(function (v, i) { return quoteCard(v, i); }).join("") : "");
    Array.prototype.forEach.call($("quote-grid").querySelectorAll("[data-del-quote]"), function (btn) {
      btn.addEventListener("click", function () {
        var arr = storeGet("personal_quotes", []);
        arr.splice(Number(btn.getAttribute("data-del-quote")), 1);
        storeSet("personal_quotes", arr);
        renderQuotes();
      });
    });
    Array.prototype.forEach.call($("quote-grid").querySelectorAll("[data-copy-quote]"), function (btn) {
      btn.addEventListener("click", function () {
        var v = findQuote(btn.getAttribute("data-copy-quote"));
        if (v) copyText("“" + v.text + "” — " + v.reference + " (Bản dịch Phan Khôi 1925)", btn.closest(".quote-card").querySelector(".quote-status"));
      });
    });
    Array.prototype.forEach.call($("quote-grid").querySelectorAll("[data-share-quote]"), function (btn) {
      btn.addEventListener("click", function () {
        var v = findQuote(btn.getAttribute("data-share-quote"));
        if (!v) return;
        var text = "“" + v.text + "” — " + v.reference + " (Bản dịch Phan Khôi 1925)";
        var statusEl = btn.closest(".quote-card").querySelector(".quote-status");
        if (navigator.share) {
          navigator.share({ title: "Trích dẫn Kinh Thánh", text: text }).catch(function () {});
        } else {
          copyText(text, statusEl);
          if (statusEl) statusEl.textContent = "Thiết bị chưa hỗ trợ chia sẻ trực tiếp — đã sao chép để bạn dán gửi.";
        }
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
  $("quote-topic-filter").addEventListener("change", function () { state.quoteTopic = this.value; renderQuotes(); });
  $("quote-situation-filter").addEventListener("change", function () { state.quoteSituation = this.value; renderQuotes(); });
  $("quote-search").addEventListener("input", function () { state.quoteSearch = this.value; renderQuotes(); });
  Array.prototype.forEach.call(document.querySelectorAll("[data-video-filter]"), function (btn) {
    btn.addEventListener("click", function () { state.videoFilter = btn.getAttribute("data-video-filter"); renderVideos(); });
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
