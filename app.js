/* Đọc Kinh Thánh Mỗi Ngày v2 — logic giao diện.
   Tiến độ / ghi chú / trích dẫn cá nhân lưu trong localStorage của trình duyệt. */
(function () {
  "use strict";

  var DATA = window.BIBLE_DATA;
  var PLAN = DATA.buildReadingPlan();
  var TOTAL_DAYS = PLAN.length; // 365

  var KEYS = {
    progress: "docKinhThanh.v2.progress",
    notes: "docKinhThanh.v2.notes",
    quotes: "docKinhThanh.v2.quotes"
  };

  function loadJSON(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function saveJSON(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* bỏ qua nếu trình duyệt chặn */ }
  }

  // Trạng thái: không ngày nào được đánh dấu sẵn.
  var doneDays = loadJSON(KEYS.progress, []);          // mảng số ngày đã đọc
  var notes = loadJSON(KEYS.notes, {});                // { "12": "ghi chú..." }
  var userQuotes = loadJSON(KEYS.quotes, []);          // [{text, reference, topic}]
  var currentMonth = 1;
  var quizAnswered = {};                               // { chỉ số câu hỏi: true/false }

  function isDone(day) { return doneDays.indexOf(day) !== -1; }

  function $(id) { return document.getElementById(id); }
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }
  function normalize(text) {
    return String(text || "").toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  }

  /* ---------- Câu gốc trong ngày (xoay vòng theo ngày) ---------- */
  function renderVerseOfDay() {
    var now = new Date();
    var start = new Date(now.getFullYear(), 0, 0);
    var dayOfYear = Math.floor((now - start) / 86400000);
    var verse = DATA.VERSES[dayOfYear % DATA.VERSES.length];
    $("verse-text").textContent = "“" + verse.text + "”";
    $("verse-reference").textContent = "— " + verse.reference;
  }

  /* ---------- Tiến độ ---------- */
  function renderProgress() {
    var completed = doneDays.length;
    var percent = DATA.progressPercent(completed, TOTAL_DAYS);
    $("progress-count").textContent = completed + " / " + TOTAL_DAYS;
    $("progress-percent").textContent = percent.toLocaleString("vi-VN") + "%";
    $("progress-fill").style.width = percent + "%";
    $("progress-bar").setAttribute("aria-valuenow", String(percent));
    var note = $("progress-note");
    if (completed === 0) note.textContent = "Chưa có ngày nào được đánh dấu. Hãy bắt đầu với Ngày 1!";
    else if (completed >= TOTAL_DAYS) note.textContent = "Chúc mừng! Bạn đã đọc trọn 66 sách Kinh Thánh trong 365 ngày.";
    else note.textContent = "Còn " + (TOTAL_DAYS - completed) + " ngày nữa. Tiến độ được lưu tự động trên trình duyệt này.";
  }

  function setDone(day, done) {
    if (done && !isDone(day)) doneDays.push(day);
    if (!done) doneDays = doneDays.filter(function (d) { return d !== day; });
    doneDays.sort(function (a, b) { return a - b; });
    saveJSON(KEYS.progress, doneDays);
    renderProgress();
    renderDays();
  }

  /* ---------- Lộ trình: tab tháng, thông tin tháng, thẻ ngày ---------- */
  function renderMonthTabs() {
    var wrap = $("month-tabs");
    wrap.innerHTML = "";
    DATA.MONTHS.forEach(function (month, i) {
      var btn = el("button", "month-tab", "Tháng " + (i + 1));
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(currentMonth === i + 1));
      btn.addEventListener("click", function () {
        currentMonth = i + 1;
        $("search-input").value = "";
        renderMonthTabs();
        renderMonthInfo();
        renderDays();
      });
      wrap.appendChild(btn);
    });
  }

  function renderMonthInfo() {
    var month = DATA.MONTHS[currentMonth - 1];
    var daysInMonth = PLAN.filter(function (d) { return d.month === currentMonth; });
    var doneInMonth = daysInMonth.filter(function (d) { return isDone(d.day); }).length;
    var box = $("month-info");
    box.innerHTML = "";
    box.appendChild(el("h3", null, "Tháng " + currentMonth + ": " + month.title));
    box.appendChild(el("p", null, month.summary));
    var core = el("p", "core-verse", "“" + month.coreVerse.text + "” — " + month.coreVerse.reference);
    box.appendChild(core);
    box.appendChild(el("p", null,
      "Phạm vi đọc: Ngày " + daysInMonth[0].day + "–" + daysInMonth[daysInMonth.length - 1].day +
      " (" + daysInMonth[0].label.split(",")[0] + " → " +
      daysInMonth[daysInMonth.length - 1].label.split(",").pop().trim() + "). " +
      "Đã đọc " + doneInMonth + "/" + daysInMonth.length + " ngày của tháng này."));
    if (month.corePoints) {
      var details = el("details");
      details.appendChild(el("summary", null, "Bản chất cốt lõi & câu gốc nền tảng (Phan Khôi 1925)"));
      var ul = el("ul");
      month.corePoints.forEach(function (point) { ul.appendChild(el("li", null, point)); });
      details.appendChild(ul);
      (month.foundationVerses || []).forEach(function (v) {
        var p = el("p");
        var strong = el("strong", null, v.reference + ": ");
        p.appendChild(strong);
        p.appendChild(document.createTextNode("“" + v.text + "”"));
        details.appendChild(p);
      });
      box.appendChild(details);
    }
  }

  function visibleDays() {
    var query = normalize($("search-input").value);
    var filter = $("filter-select").value;
    return PLAN.filter(function (d) {
      if (query) {
        var haystack = normalize("ngay " + d.day + " " + d.label + " " + d.books.join(" "));
        var isNumber = /^\d+$/.test(query);
        if (isNumber ? d.day !== Number(query) : haystack.indexOf(query) === -1) return false;
      } else if (d.month !== currentMonth) {
        return false;
      }
      if (filter === "done" && !isDone(d.day)) return false;
      if (filter === "todo" && isDone(d.day)) return false;
      return true;
    });
  }

  function renderDays() {
    var days = visibleDays();
    var grid = $("day-grid");
    grid.innerHTML = "";
    $("day-empty").hidden = days.length > 0;
    var query = $("search-input").value.trim();
    $("result-count").textContent = query
      ? "Tìm thấy " + days.length + " ngày đọc phù hợp với “" + query + "” (trên toàn bộ 365 ngày)."
      : "Hiển thị " + days.length + " ngày của Tháng " + currentMonth + ".";

    days.forEach(function (d) {
      var done = isDone(d.day);
      var card = el("article", "day-card" + (done ? " is-done" : ""));
      card.id = "day-card-" + d.day;

      var top = el("div", "day-card-top");
      top.appendChild(el("span", "day-badge", "Ngày " + d.day));
      top.appendChild(el("span", "day-status", done ? "✓ Đã đọc xong" : "Chưa đọc"));
      card.appendChild(top);

      card.appendChild(el("p", "day-label", d.label));
      card.appendChild(el("p", "day-meta",
        "Tháng " + d.month + " · " + d.chapters.length + " chương" +
        (notes[d.day] ? " · Có ghi chú" : "")));

      var actions = el("div", "day-actions");
      var toggle = el("button", "btn btn-small " + (done ? "btn-outline" : "btn-primary"),
        done ? "Bỏ đánh dấu" : "Đánh dấu đã đọc");
      toggle.type = "button";
      toggle.setAttribute("aria-pressed", String(done));
      toggle.setAttribute("aria-label", (done ? "Bỏ đánh dấu đã đọc" : "Đánh dấu đã đọc") + " Ngày " + d.day + ": " + d.label);
      toggle.addEventListener("click", function () { setDone(d.day, !done); renderMonthInfo(); });
      actions.appendChild(toggle);

      var detail = el("button", "btn btn-small btn-outline", "Chi tiết & ghi chú");
      detail.type = "button";
      detail.addEventListener("click", function () { openDayModal(d); });
      actions.appendChild(detail);

      card.appendChild(actions);
      grid.appendChild(card);
    });
  }

  function goToDay(dayNumber, openDetail) {
    var entry = PLAN[dayNumber - 1];
    if (!entry) return;
    currentMonth = entry.month;
    $("search-input").value = "";
    $("filter-select").value = "all";
    renderMonthTabs();
    renderMonthInfo();
    renderDays();
    var card = $("day-card-" + dayNumber);
    if (card) {
      card.classList.add("is-highlight");
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      var btn = card.querySelector("button");
      if (btn) btn.focus({ preventScroll: true });
      window.setTimeout(function () { card.classList.remove("is-highlight"); }, 3000);
    }
    if (openDetail) openDayModal(entry);
  }

  /* ---------- Hộp thoại (modal) dùng chung ---------- */
  var lastFocused = null;
  function openModal(title, buildBody) {
    lastFocused = document.activeElement;
    $("modal-title").textContent = title;
    var body = $("modal-body");
    body.innerHTML = "";
    buildBody(body);
    $("modal-overlay").hidden = false;
    $("modal-close").focus();
  }
  function closeModal() {
    $("modal-overlay").hidden = true;
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  $("modal-close").addEventListener("click", closeModal);
  $("modal-overlay").addEventListener("click", function (e) {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !$("modal-overlay").hidden) closeModal();
    if (e.key === "Tab" && !$("modal-overlay").hidden) {
      // Giữ tiêu điểm (focus) bên trong hộp thoại.
      var focusables = $("modal").querySelectorAll("button, textarea, input, select, a[href], [tabindex]");
      var list = Array.prototype.filter.call(focusables, function (n) { return !n.disabled; });
      if (!list.length) return;
      var first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  function openDayModal(entry) {
    var month = DATA.MONTHS[entry.month - 1];
    openModal("Ngày " + entry.day + " — " + entry.label, function (body) {
      body.appendChild(el("p", "day-chapters", "Phần đọc hôm nay: " + entry.label +
        " (" + entry.chapters.length + " chương)"));
      body.appendChild(el("p", null, "Chủ đề Tháng " + entry.month + ": " + month.title));
      var core = el("p", null, "Câu gốc của tháng: “" + month.coreVerse.text + "” — " + month.coreVerse.reference);
      core.style.fontStyle = "italic";
      body.appendChild(core);

      var field = el("div", "field note-field");
      var label = el("label", null, "Ghi chú cá nhân cho Ngày " + entry.day);
      label.setAttribute("for", "day-note");
      var textarea = el("textarea");
      textarea.id = "day-note";
      textarea.rows = 4;
      textarea.maxLength = 2000;
      textarea.placeholder = "Điều Chúa nhắc bạn qua phần đọc hôm nay…";
      textarea.value = notes[entry.day] || "";
      field.appendChild(label);
      field.appendChild(textarea);
      body.appendChild(field);

      var actions = el("div", "modal-actions");
      var done = isDone(entry.day);
      var toggle = el("button", "btn " + (done ? "btn-outline" : "btn-primary"),
        done ? "Bỏ đánh dấu đã đọc" : "Đánh dấu đã đọc xong");
      toggle.type = "button";
      toggle.addEventListener("click", function () {
        setDone(entry.day, !isDone(entry.day));
        renderMonthInfo();
        closeModal();
      });
      actions.appendChild(toggle);

      var save = el("button", "btn btn-outline", "Lưu ghi chú");
      save.type = "button";
      save.addEventListener("click", function () {
        var value = textarea.value.trim();
        if (value) notes[entry.day] = value; else delete notes[entry.day];
        saveJSON(KEYS.notes, notes);
        renderDays();
        save.textContent = "Đã lưu ✓";
        window.setTimeout(closeModal, 500);
      });
      actions.appendChild(save);
      body.appendChild(actions);
    });
  }

  /* ---------- Ôn tập ---------- */
  function renderQuiz() {
    var select = $("quiz-month-select");
    var value = select.value;
    var questions = DATA.QUIZ.map(function (q, i) { return { q: q, index: i }; })
      .filter(function (item) { return value === "all" || item.q.month === Number(value); });

    var list = $("quiz-list");
    list.innerHTML = "";
    questions.forEach(function (item, position) {
      var q = item.q;
      var card = el("article", "quiz-card");
      card.appendChild(el("h3", null,
        "Câu " + (position + 1) + " (Tháng " + q.month + "): " + q.question));
      var options = el("div", "quiz-options");
      var feedback = el("div", "quiz-feedback");
      feedback.hidden = true;

      q.options.forEach(function (optionText, optionIndex) {
        var btn = el("button", "quiz-option", String.fromCharCode(65 + optionIndex) + ". " + optionText);
        btn.type = "button";
        btn.addEventListener("click", function () {
          if (item.index in quizAnswered) return;
          var correct = optionIndex === q.answer;
          quizAnswered[item.index] = correct;
          Array.prototype.forEach.call(options.children, function (child, i) {
            child.disabled = true;
            if (i === q.answer) child.classList.add("is-correct");
            else if (i === optionIndex) child.classList.add("is-wrong");
          });
          feedback.hidden = false;
          feedback.className = "quiz-feedback " + (correct ? "correct" : "wrong");
          feedback.innerHTML = "";
          feedback.appendChild(el("p", null, correct ? "✓ Chính xác!" : "✗ Chưa đúng. Đáp án đúng đã được tô xanh."));
          feedback.appendChild(el("p", null, q.explanation));
          feedback.appendChild(el("p", null, "Tham chiếu: " + q.reference));
          renderQuizScore();
        });
        options.appendChild(btn);
      });
      card.appendChild(options);
      card.appendChild(feedback);
      list.appendChild(card);
    });
    renderQuizScore();
  }

  function renderQuizScore() {
    var answered = Object.keys(quizAnswered).length;
    var correct = Object.keys(quizAnswered).filter(function (k) { return quizAnswered[k]; }).length;
    $("quiz-score").textContent = answered === 0
      ? "Chưa trả lời câu nào."
      : "Điểm hiện tại: " + correct + "/" + answered + " câu đúng (tổng " + DATA.QUIZ.length + " câu).";
  }

  function initQuiz() {
    var select = $("quiz-month-select");
    var all = el("option", null, "Tất cả 12 tháng (24 câu)");
    all.value = "all";
    select.appendChild(all);
    DATA.MONTHS.forEach(function (month, i) {
      var opt = el("option", null, "Tháng " + (i + 1) + ": " + month.title);
      opt.value = String(i + 1);
      select.appendChild(opt);
    });
    select.value = "1";
    select.addEventListener("change", renderQuiz);
    $("quiz-restart").addEventListener("click", function () {
      quizAnswered = {};
      renderQuiz();
    });
    renderQuiz();
  }

  /* ---------- Suy ngẫm ---------- */
  function renderReflections() {
    var grid = $("reflection-grid");
    grid.innerHTML = "";
    DATA.REFLECTIONS.forEach(function (article) {
      var card = el("article", "reflection-card");
      card.appendChild(el("h3", null, article.title));
      card.appendChild(el("p", null, article.excerpt));
      var btn = el("button", "btn btn-outline btn-small", "Đọc bài suy ngẫm");
      btn.type = "button";
      btn.addEventListener("click", function () {
        openModal(article.title, function (body) {
          article.body.forEach(function (paragraph) { body.appendChild(el("p", null, paragraph)); });
        });
      });
      card.appendChild(btn);
      grid.appendChild(card);
    });
  }

  /* ---------- Video (chỉ tải khi nhấn phát) ---------- */
  function renderVideos() {
    var grid = $("video-grid");
    grid.innerHTML = "";
    DATA.VIDEOS.forEach(function (video) {
      var card = el("article", "video-card");
      var facade = el("button", "video-facade");
      facade.type = "button";
      facade.setAttribute("aria-label", "Phát video: " + video.title);
      facade.appendChild(el("span", "play-icon", "▶"));
      facade.appendChild(el("span", null, "Nhấn để xem video"));
      facade.addEventListener("click", function () {
        var iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + video.id + "?autoplay=1&rel=0";
        iframe.title = video.title;
        iframe.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture";
        iframe.allowFullscreen = true;
        card.replaceChild(iframe, facade);
      });
      card.appendChild(facade);
      card.appendChild(el("h3", null, video.title));
      grid.appendChild(card);
    });
  }

  /* ---------- Trích dẫn ---------- */
  function renderQuotes() {
    var grid = $("quote-grid");
    grid.innerHTML = "";
    DATA.VERSES.forEach(function (verse) {
      grid.appendChild(quoteCard(verse, false));
    });
    userQuotes.forEach(function (verse, i) {
      grid.appendChild(quoteCard(verse, true, i));
    });
  }

  function quoteCard(verse, isUserQuote, index) {
    var card = el("article", "quote-card");
    if (verse.topic) card.appendChild(el("span", "quote-topic", verse.topic));
    var block = el("blockquote", null, "“" + verse.text + "”");
    card.appendChild(block);
    card.appendChild(el("cite", null, verse.reference));
    if (isUserQuote) {
      var del = el("button", "btn btn-small btn-danger-ghost quote-delete", "Xóa trích dẫn này");
      del.type = "button";
      del.addEventListener("click", function () {
        if (!window.confirm("Bạn chắc chắn muốn xóa trích dẫn này?")) return;
        userQuotes.splice(index, 1);
        saveJSON(KEYS.quotes, userQuotes);
        renderQuotes();
      });
      card.appendChild(del);
    }
    return card;
  }

  function initQuoteForm() {
    $("quote-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var text = $("quote-text").value.trim();
      var reference = $("quote-reference").value.trim();
      var topic = $("quote-topic").value.trim() || "Của tôi";
      if (!text || !reference) return;
      userQuotes.unshift({ text: text, reference: reference, topic: topic });
      saveJSON(KEYS.quotes, userQuotes);
      renderQuotes();
      e.target.reset();
      $("quote-form-note").textContent = "Đã thêm trích dẫn của bạn vào cuối bộ sưu tập (lưu trên trình duyệt này).";
    });
  }

  /* ---------- Nút điều hướng nhanh & đặt lại ---------- */
  function initActions() {
    $("continue-btn").addEventListener("click", function () {
      var next = PLAN.filter(function (d) { return !isDone(d.day); })[0];
      if (!next) {
        window.alert("Bạn đã hoàn thành toàn bộ 365 ngày. Chúc mừng!");
        return;
      }
      goToDay(next.day, false);
    });
    $("today-btn").addEventListener("click", function () {
      var now = new Date();
      var start = new Date(now.getFullYear(), 0, 0);
      var dayOfYear = Math.min(365, Math.floor((now - start) / 86400000));
      goToDay(Math.max(1, dayOfYear), false);
    });
    $("reset-btn").addEventListener("click", function () {
      if (!doneDays.length) {
        window.alert("Tiến độ đang trống, chưa có ngày nào để đặt lại.");
        return;
      }
      if (!window.confirm("Đặt lại toàn bộ tiến độ? " + doneDays.length +
          " ngày đã đánh dấu sẽ bị xóa (ghi chú vẫn được giữ). Hành động này không thể hoàn tác.")) return;
      doneDays = [];
      saveJSON(KEYS.progress, doneDays);
      renderProgress();
      renderMonthInfo();
      renderDays();
    });
    $("search-input").addEventListener("input", renderDays);
    $("filter-select").addEventListener("change", renderDays);
  }

  /* ---------- Khởi tạo ---------- */
  renderVerseOfDay();
  renderProgress();
  renderMonthTabs();
  renderMonthInfo();
  renderDays();
  initQuiz();
  renderReflections();
  renderVideos();
  renderQuotes();
  initQuoteForm();
  initActions();
})();
