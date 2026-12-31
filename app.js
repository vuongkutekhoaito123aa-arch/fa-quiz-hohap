// ============================================================================
// Web Trắc Nghiệm — Multi-Module Application Logic (Hô Hấp & Tiêu Hóa)
// Features:
//  - Unified Multi-Module Registry: Module Hô Hấp (15 files) & Module Tiêu Hóa (17 files)
//  - Identical UI across modules: 7 Subfolders + Trộn đề thi thử (30/60 Q, Đề Leak, Lịch sử)
//  - Persistent Wrong-Answer Bank & Per-Module Mix Exam History (localStorage)
// ============================================================================

(function () {
  "use strict";

  const ACADEMIC_YEARS = [2, 3, 4, 5, 6];
  const MODULES = {
    hohap: {
      id: "hohap",
      year: 2,
      name: "Hô Hấp",
      fullName: "Module Hô Hấp",
      school: "Y THÁI BÌNH",
      eyebrow: "NĂM 2 • Y THÁI BÌNH • HÔ HẤP / LÝ THUYẾT & QUIZ",
      cardColor: "#3F69B8",
      heroStyle: "",
      icon: "lungs",
      hash: "#hohap",
      mixHash: "#mix-exam",
      clinicalExamId: "clinical-mix",
      data: window.HOHAP_DATA || { folders: [], lessons: [] },
      quiz: window.HOHAP_QUIZ || {},
      reviewSets: window.HOHAP_REVIEW_SETS || [],
      leakQuiz: window.HOHAP_LEAK_QUIZ || [],
      midtermIds: ["bai1", "bai2", "bai3", "bai4", "bai5", "bai6", "bai7", "bai8"],
      midtermLabel: "📘 Giữa kỳ (Bài 1–8)",
      secondIds: ["bai9", "bai10", "bai11", "bai12", "bai13", "bai14", "cdha-slides"],
      secondLabel: "📕 Nửa sau (Bài 9–CĐHA)",
      defaultFilterPlaceholder: "Lọc theo tên bài, thư mục, file (bai1.pdf...)",
      leakSubtitle:
        "Tổng hợp toàn bộ kiến thức &amp; câu hỏi trọng tâm từ <strong>56 tài liệu gốc</strong> trong <code>E:\\Hohap\\đề leak</code> (Pretest, đề GHP/KTHP, ghi chú &amp; ảnh chụp phòng thi), chuẩn hóa 4 đáp án A–B–C–D theo chuẩn trắc nghiệm y khoa và đối chiếu giáo trình."
    },
    tieuhoa: {
      id: "tieuhoa",
      year: 2,
      name: "Tiêu Hóa",
      fullName: "Module Tiêu Hóa",
      school: "Y THÁI BÌNH",
      eyebrow: "NĂM 2 • Y THÁI BÌNH • TIÊU HÓA / LÝ THUYẾT & QUIZ",
      cardColor: "#0F8B8D",
      heroStyle: "",
      icon: "stomach",
      hash: "#tieuhoa",
      mixHash: "#mix-exam-tieuhoa",
      clinicalExamId: "clinical-mix-tieuhoa",
      data: window.TIEUHOA_DATA || { folders: [], lessons: [] },
      quiz: window.TIEUHOA_QUIZ || {},
      reviewSets: window.TIEUHOA_REVIEW_SETS || [],
      leakQuiz: window.TIEUHOA_LEAK_QUIZ || [],
      midtermIds: ["th01", "th02", "th03", "th04", "th05", "th06", "th07", "th08"],
      midtermLabel: "📘 Nửa đầu (Bài 1–8)",
      secondIds: ["th09", "th10", "th11", "th12", "th13", "th14", "th15", "th16", "th17"],
      secondLabel: "📕 Nửa sau (Bài 9–17)",
      defaultFilterPlaceholder: "Lọc theo tên bài, thư mục, file (HÓA SINH GAN.pdf, CHI1.pdf...)",
      leakSubtitle:
        "Khu vực <strong>Làm đề leak</strong> dành riêng cho <strong>Module Tiêu Hóa</strong>. Khi bổ sung các file đề leak / Pretest của môn Tiêu Hóa, toàn bộ câu hỏi chuẩn hóa A–B–C–D sẽ tự động sẵn sàng tại đây."
    },
    noitiet: {
      id: "noitiet",
      year: 3,
      name: "Hệ Nội Tiết",
      fullName: "Module Hệ Nội Tiết",
      school: "Y THÁI BÌNH",
      eyebrow: "NĂM 3 • Y THÁI BÌNH • HỆ NỘI TIẾT / LÝ THUYẾT & QUIZ",
      cardColor: "#7C3AED",
      heroStyle: "",
      icon: "endocrine",
      hash: "#noitiet",
      mixHash: "#mix-exam-noitiet",
      clinicalExamId: "clinical-mix-noitiet",
      data: window.NOITIET_DATA || { folders: [], lessons: [] },
      quiz: window.NOITIET_QUIZ || {},
      reviewSets: window.NOITIET_REVIEW_SETS || [],
      leakQuiz: window.NOITIET_LEAK_QUIZ || [],
      midtermIds: ["nt01", "nt02", "nt03", "nt04", "nt05", "nt06", "nt07", "nt08"],
      midtermLabel: "📘 Nửa đầu (Bài 1–8)",
      secondIds: ["nt09", "nt10", "nt11", "nt12", "nt13", "nt14", "nt15", "nt16"],
      secondLabel: "📕 Nửa sau (Bài 9–16)",
      defaultFilterPlaceholder: "Lọc theo tên bài, tuyến (giáp, yên, thượng thận, tụy, insulin...)",
      leakSubtitle:
        "Khu vực <strong>Làm đề leak</strong> dành riêng cho <strong>Module Hệ Nội Tiết</strong>. Khi bổ sung các file đề leak / Pretest của môn Nội Tiết, toàn bộ câu hỏi chuẩn hóa A–B–C–D sẽ tự động sẵn sàng tại đây."
    },
    sinhduc: {
      id: "sinhduc",
      year: 3,
      name: "Sinh Dục – Sinh Sản",
      fullName: "Module Sinh Dục – Sinh Sản",
      school: "Y THÁI BÌNH",
      eyebrow: "NĂM 3 • Y THÁI BÌNH • SINH DỤC – SINH SẢN / LÝ THUYẾT & QUIZ",
      cardColor: "#D9467A",
      heroStyle: "",
      icon: "repro",
      hash: "#sinhduc",
      mixHash: "#mix-exam-sinhduc",
      clinicalExamId: "clinical-mix-sinhduc",
      data: window.SINHDUC_DATA || { folders: [], lessons: [] },
      quiz: window.SINHDUC_QUIZ || {},
      reviewSets: window.SINHDUC_REVIEW_SETS || [],
      leakQuiz: window.SINHDUC_LEAK_QUIZ || [],
      midtermIds: ["sd01", "sd02", "sd03", "sd04", "sd05", "sd06", "sd07", "sd08", "sd09", "sd10", "sd11"],
      midtermLabel: "📘 Nửa đầu (Bài 1–11)",
      secondIds: ["sd12", "sd13", "sd14", "sd15", "sd16", "sd17", "sd18", "sd19", "sd20", "sd21", "sd22", "sd23"],
      secondLabel: "📕 Nửa sau (Bài 12–23)",
      defaultFilterPlaceholder: "Lọc theo tên bài, phôi thai, tử cung, buồng trứng, kinh nguyệt...",
      leakSubtitle:
        "Khu vực <strong>Làm đề leak</strong> dành riêng cho <strong>Module Sinh Dục – Sinh Sản</strong>. Khi bổ sung các file đề leak / Pretest của môn Sinh Dục – Sinh Sản, toàn bộ câu hỏi chuẩn hóa A–B–C–D sẽ tự động sẵn sàng tại đây."
    },
    dichte: {
      id: "dichte",
      year: 3,
      name: "Dịch tễ – XSTK",
      fullName: "Dịch tễ học – Xác suất Thống kê",
      school: "Y THÁI BÌNH",
      eyebrow: "NĂM 3 • Y THÁI BÌNH • DỊCH TỄ – XSTK • TRỘN ĐỀ THI THỬ",
      cardColor: "#C85A17",
      heroStyle: "linear-gradient(135deg, #c2410c 0%, #9a3412 52%, #7c2d12 100%)",
      icon: "stats",
      hash: "#dichte",
      mixHash: "#mix-exam-dichte",
      clinicalExamId: "clinical-mix-dichte",
      onlyMixExam: true,
      data: window.DICHTE_DATA || { folders: [], lessons: [] },
      quiz: window.DICHTE_QUIZ || {},
      reviewSets: [],
      leakQuiz: window.DICHTE_LEAK_QUIZ || [],
      midtermIds: ["dt01", "dt02", "dt03", "dt04", "dt05"],
      midtermLabel: "📘 XSTK Azota (Buổi 1–5)",
      secondIds: ["dt06", "dt07"],
      secondLabel: "🔥 Đề Leak (Ảnh & PDF)",
      defaultFilterPlaceholder: "Tìm kiếm trong Trộn đề thi thử Dịch tễ – XSTK...",
      leakSubtitle:
        "Tổng hợp toàn bộ câu hỏi &amp; ghi chú trọng tâm từ <strong>PDF <code>Chp dịch tễ.pdf</code> và 8 ảnh phòng thi</strong> môn Dịch tễ – XSTK Y Dược Thái Bình, chuẩn hóa 4 đáp án A–B–C–D theo <code>/mcq-quiz-authoring</code> kèm lời giải chi tiết."
    }
  };
  const MODULE_ORDER = ["hohap", "tieuhoa", "noitiet", "sinhduc", "dichte"];

  function getModulesForYear(year) {
    return MODULE_ORDER.map((id) => MODULES[id]).filter((m) => m.year === Number(year));
  }

  function createModuleMap(factoryFn) {
    const out = {};
    MODULE_ORDER.forEach((mid) => {
      out[mid] = factoryFn(mid);
    });
    return out;
  }

  function getModule(modId) {
    return MODULES[modId] || MODULES.hohap;
  }

  function createMixExamState() {
    return {
      subTab: "mix", // "mix" | "leak" | "history"
      phase: "setup", // "setup" | "taking" | "submitted" | "leak-practice"
      examKind: "mix", // "mix" | "leak" | "retry_weak"
      examTitle: "",
      mode: "midterm", // "midterm" (30 câu - độ khó trung bình) | "final" (60 câu - độ khó cao)
      selectedLessonIds: new Set(),
      items: [],
      answers: {},
      expandedExplain: {},
      reviewFilter: "all", // "all" | "wrong" | "correct"
      startedAt: 0,
      elapsedSec: 0,
      recentUids: new Set(),
      leakPracticeMode: "exam", // "exam" | "practice"
      leakCount: 30, // 30 | 60 | 0
      leakSelectedTopics: new Set(),
      leakTopicsInitialized: false,
      recentLeakUids: new Set(),
      expandedHistoryIds: {}
    };
  }

  const AUTH = window.FAQUIZ_AUTH || null;
  const STORAGE_DONE_KEY = "faquiz_hohap_completed_v1";
  const STORAGE_WRONG_KEY = "faquiz_hohap_wrong_v1";
  const STORAGE_AUTOSCROLL_KEY = "faquiz_hohap_autoscroll_v1";
  const STORAGE_MIX_HISTORY_KEY = "faquiz_mix_history_v1";
  const STORAGE_YEAR_KEY = "faquiz_selected_year_v1";
  const STORAGE_THEME_KEY = "faquiz_theme_mode_v1";
  const GP_AUDIT_MIGRATION_KEY = "faquiz_rm_old6docx_20261223h_done";

  function loadAndMigrateWrongBank() {
    const bank = loadJson(STORAGE_WRONG_KEY, {});
    try {
      if (!localStorage.getItem(GP_AUDIT_MIGRATION_KEY)) {
        let changed = false;
        Object.keys(bank).forEach((uid) => {
          if (/^bai\d+_/.test(uid)) {
            delete bank[uid];
            changed = true;
          }
        });
        if (changed) {
          localStorage.setItem(STORAGE_WRONG_KEY, JSON.stringify(bank));
        }
        localStorage.setItem(GP_AUDIT_MIGRATION_KEY, "1");
      }
    } catch {
      // Ignore storage issues
    }
    return bank;
  }

  const savedYearInit = Number(loadJson(STORAGE_YEAR_KEY, 2));
  const savedThemeInit = loadJson(STORAGE_THEME_KEY, "light") === "dark" ? "dark" : "light";
  const state = {
    themeMode: savedThemeInit,
    selectedYear: ACADEMIC_YEARS.includes(savedYearInit) ? savedYearInit : 2,
    activeModuleId: "hohap",
    moduleTab: createModuleMap(() => "folders"),
    moduleQuery: createModuleMap(() => ""),
    folderTab: "lessons", // "lessons" | "quiz" | "retry"
    readerMode: "rewrite", // "rewrite" | "pdf" | "quiz" | "retry"
    darkReader: savedThemeInit === "dark",
    fontSize: 15,
    autoScroll: true,
    completed: new Set(),
    // Map uid -> { count: number, lastPicked: number, updatedAt: number }
    wrongBank: {},
    mixHistory: [],
    authSession: null, // { token, user: { id, username, display_name, role, expires_at }, lastSyncAt }
    serverClockOffsetMs: 0,
    syncStatus: "idle", // "idle" | "syncing" | "online" | "error"
    syncDirty: false,
    adminState: {
      users: [],
      loading: false,
      query: "",
      resetTargetId: null,
      expiryTargetId: null,
      confirmDeleteId: null,
      lastCreatedCred: null // { username, displayName, password, role, expiryLabel, actionLabel }
    },
    quizSessions: {},
    mixExamByModule: createModuleMap(() => createMixExamState())
  };
  let mixTimerInterval = null;
  let expiryTickerInterval = null;
  let expiryRevokeTriggered = false;

  function syncServerClock(serverNowIso) {
    if (!serverNowIso) return;
    const srvMs = Date.parse(serverNowIso);
    if (!Number.isNaN(srvMs)) {
      state.serverClockOffsetMs = srvMs - Date.now();
    }
  }

  function getServerNowMs() {
    return Date.now() + (state.serverClockOffsetMs || 0);
  }

  function computeExpiryState(expiresAtIso, isAdminRole) {
    if (isAdminRole) {
      return { status: "permanent", pillCls: "is-permanent", label: "∞ Vĩnh viễn (Admin)", detail: "Tài khoản quản trị không giới hạn thời gian" };
    }
    if (!expiresAtIso) {
      return { status: "permanent", pillCls: "is-permanent", label: "∞ Vĩnh viễn", detail: "Không giới hạn thời gian sử dụng" };
    }
    const expMs = Date.parse(expiresAtIso);
    if (Number.isNaN(expMs)) {
      return { status: "permanent", pillCls: "is-permanent", label: "∞ Vĩnh viễn", detail: "" };
    }
    const diffMs = expMs - getServerNowMs();
    const expDateStr = formatDateTime(expMs);
    if (diffMs <= 0) {
      return {
        status: "expired",
        pillCls: "is-expired",
        label: "⏰ Đã hết hạn",
        detail: `Hết hạn lúc ${expDateStr} (tài khoản tạm vô hiệu hóa, dữ liệu vẫn giữ nguyên)`
      };
    }
    const totalSec = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const hms = `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    const shortText = days > 0 ? `⏳ Còn ${days} ngày ${hms}` : `⏳ Còn ${hms}`;
    const isSoon = diffMs < 3 * 86400 * 1000;
    return {
      status: isSoon ? "soon" : "active",
      pillCls: isSoon ? "is-soon" : "is-active",
      label: shortText,
      detail: `Hết hạn lúc ${expDateStr}`
    };
  }

  function toDatetimeLocalValue(ms) {
    const d = new Date(ms);
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function stopExpiryTicker() {
    if (expiryTickerInterval) {
      clearInterval(expiryTickerInterval);
      expiryTickerInterval = null;
    }
  }

  function tickExpiryCountdowns() {
    const sess = state.authSession;
    if (sess && sess.user && sess.user.role !== "admin" && sess.user.expires_at) {
      const expMs = Date.parse(sess.user.expires_at);
      if (!Number.isNaN(expMs) && getServerNowMs() >= expMs && !expiryRevokeTriggered) {
        expiryRevokeTriggered = true;
        handleSessionRevoked(
          "Tài khoản của bạn đã hết thời hạn sử dụng và tạm thời bị vô hiệu hóa (dữ liệu học tập vẫn được bảo lưu). Vui lòng liên hệ Quản trị viên để gia hạn."
        );
        return;
      }
    }
    document.querySelectorAll("[data-expiry-countdown]").forEach((el) => {
      const iso = el.getAttribute("data-expiry-countdown");
      if (!iso) return;
      const st = computeExpiryState(iso, false);
      el.textContent = st.label;
      el.classList.remove("is-active", "is-soon", "is-expired", "is-permanent");
      el.classList.add(st.pillCls);
    });
  }

  function startExpiryTicker() {
    stopExpiryTicker();
    expiryRevokeTriggered = false;
    tickExpiryCountdowns();
    expiryTickerInterval = setInterval(tickExpiryCountdowns, 1000);
  }

  function renderQuestionImagesHtml(imgs) {
    if (!Array.isArray(imgs) || !imgs.length) return "";
    return `
      <div class="q-images-wrap">
        ${imgs
          .map(
            (src, i) => `
          <figure class="q-image-card">
            <img src="${escapeHtml(src)}" loading="lazy" alt="Hình minh họa câu hỏi ${i + 1}" />
            <figcaption>🔍 Hình ${imgs.length > 1 ? (i === 0 ? "A" : "B") : "minh họa"} (bấm để phóng to)</figcaption>
          </figure>
        `
          )
          .join("")}
      </div>
    `;
  }

  document.addEventListener("click", (ev) => {
    const imgEl = ev.target && ev.target.closest ? ev.target.closest(".q-image-card img") : null;
    if (!imgEl) return;
    const fig = imgEl.closest(".q-image-card");
    const capEl = fig ? fig.querySelector("figcaption") : null;
    openImgLightbox(imgEl.src, capEl ? capEl.textContent : imgEl.alt);
  });

  function stopMixTimer() {
    if (mixTimerInterval) {
      clearInterval(mixTimerInterval);
      mixTimerInterval = null;
    }
  }

  function formatDuration(totalSec) {
    const s = Math.max(0, Math.floor(totalSec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveCompleted() {
    try {
      localStorage.setItem(STORAGE_DONE_KEY, JSON.stringify([...state.completed]));
    } catch {
      // Ignore storage issues
    }
    updateTopBadges();
    scheduleCloudPush();
  }

  function saveWrongBank() {
    try {
      localStorage.setItem(STORAGE_WRONG_KEY, JSON.stringify(state.wrongBank));
    } catch {
      // Ignore storage issues
    }
    updateTopBadges();
    scheduleCloudPush();
  }

  function recordWrongAnswer(uid, pickedIdx) {
    const prev = state.wrongBank[uid];
    state.wrongBank[uid] = {
      count: prev ? prev.count + 1 : 1,
      lastPicked: pickedIdx,
      updatedAt: Date.now()
    };
    saveWrongBank();
  }

  function removeWrongAnswer(uid) {
    if (state.wrongBank[uid]) {
      delete state.wrongBank[uid];
      saveWrongBank();
    }
  }

  function clearWrongInScope(uids) {
    uids.forEach((uid) => {
      delete state.wrongBank[uid];
    });
    saveWrongBank();
  }

  function getWrongCountAll() {
    return Object.keys(state.wrongBank).length;
  }

  function getWrongQuestionsForLesson(lessonId) {
    return getLessonQuiz(lessonId).filter((q) => Boolean(state.wrongBank[q.uid]));
  }

  function getWrongQuestionsForFolder(folder) {
    return getFolderQuiz(folder).filter((q) => Boolean(state.wrongBank[q.uid]));
  }

  function getWrongQuestionsForModule(modId) {
    const mod = getModule(modId);
    const all = [];
    getSortedModuleLessons(mod.id).forEach((l) => {
      all.push(...getWrongQuestionsForLesson(l.id));
    });
    mod.reviewSets.forEach((st) => {
      all.push(...getWrongQuestionsForReviewSet(st.id));
    });
    all.push(...getWrongQuestionsForLeak(mod.id));
    // Sort most-missed / most-recent first
    all.sort((a, b) => {
      const wa = state.wrongBank[a.uid] || { count: 0, updatedAt: 0 };
      const wb = state.wrongBank[b.uid] || { count: 0, updatedAt: 0 };
      if (wb.count !== wa.count) return wb.count - wa.count;
      return wb.updatedAt - wa.updatedAt;
    });
    return all;
  }

  function getWrongQuestionsAll() {
    return getWrongQuestionsForModule(state.activeModuleId || "hohap");
  }

  function toggleLessonDone(lessonId) {
    if (state.completed.has(lessonId)) {
      state.completed.delete(lessonId);
      showToast("Đã bỏ đánh dấu hoàn thành bài học.");
    } else {
      state.completed.add(lessonId);
      showToast("Tuyệt vời! Đã đánh dấu hoàn thành bài học.");
    }
    saveCompleted();
    render();
  }

  function updateTopBadges() {
    const badge = document.getElementById("nav-progress-badge");
    if (badge) {
      const totalAll = getAllLessonsAllModules().length;
      badge.textContent = `${state.completed.size}/${totalAll}`;
    }
    const wrongCount = getWrongCountAll();
    const wBadge = document.getElementById("nav-wrong-badge");
    const wPill = document.getElementById("nav-wrong-pill");
    if (wBadge) wBadge.textContent = String(wrongCount);
    if (wPill) {
      wPill.classList.toggle("is-zero", wrongCount === 0);
      const curMod = getModule(state.activeModuleId || "hohap");
      const curWrong = getWrongQuestionsForModule(curMod.id).length;
      if (curWrong > 0 || wrongCount === 0) {
        wPill.setAttribute("href", `${curMod.hash}/retry`);
      } else {
        const other = MODULE_ORDER.find((mid) => getWrongQuestionsForModule(mid).length > 0) || curMod.id;
        wPill.setAttribute("href", `${getModule(other).hash}/retry`);
      }
    }
  }

  // --------------------------------------------------------------------------
  // Quiz Data Helpers (Multi-Module Aware)
  // --------------------------------------------------------------------------
  function getLessonQuiz(lessonId) {
    const mod = getLessonModule(lessonId);
    const raw = (mod.quiz && mod.quiz[lessonId]) || [];
    const lesson = getLessonById(lessonId);
    return raw.map((item, idx) => ({
      uid: `${lessonId}_${idx}`,
      lessonId,
      moduleId: mod.id,
      lessonCode: lesson ? lesson.code : lessonId,
      q: item.q,
      opts: item.opts,
      ans: item.ans,
      imgs: Array.isArray(item.imgs) ? item.imgs : [],
      source: item.source,
      exp: item.exp || "",
      quote: item.quote || "",
      ref: item.ref || "",
      refLid: item.refLid || lessonId,
      cs: typeof item.cs === "number" ? item.cs : item.isClinical ? 70 : 0,
      tag: item.tag || (item.isClinical ? "clinical" : "core"),
      ds: typeof item.ds === "number" ? item.ds : item.difficulty === "hard" ? 65 : item.difficulty === "easy" ? 15 : 35,
      diff: item.diff || item.difficulty || "medium",
      finalPick: Boolean(item.finalPick)
    }));
  }

  function getFolderQuiz(folder) {
    const list = [];
    folder.lessonIds.forEach((lid) => {
      list.push(...getLessonQuiz(lid));
    });
    return list;
  }

  function getAllLessonQuiz(modId) {
    const list = [];
    getSortedModuleLessons(modId || "hohap").forEach((l) => {
      list.push(...getLessonQuiz(l.id));
    });
    return list;
  }

  function getModuleQuizCount(modId) {
    const mod = getModule(modId);
    const lessonTotal = mod.data.lessons.reduce((sum, l) => sum + ((mod.quiz[l.id] || []).length), 0);
    const reviewTotal = mod.reviewSets.reduce((sum, st) => sum + ((st.items || []).length), 0);
    return lessonTotal + reviewTotal;
  }

  function getReviewSetById(setId) {
    for (const mid of MODULE_ORDER) {
      const found = MODULES[mid].reviewSets.find((st) => st.id === setId);
      if (found) return found;
    }
    return null;
  }

  function getReviewSetModule(setId) {
    for (const mid of MODULE_ORDER) {
      if (MODULES[mid].reviewSets.some((st) => st.id === setId)) return MODULES[mid];
    }
    return MODULES.hohap;
  }

  function getReviewSetQuiz(setId) {
    const st = getReviewSetById(setId);
    if (!st) return [];
    const mod = getReviewSetModule(setId);
    const fallbackLid = (mod.data.lessons[0] && mod.data.lessons[0].id) || "bai1";
    return (st.items || []).map((item, idx) => ({
      uid: `exam_${setId}_${idx}`,
      lessonId: item.refLid || fallbackLid,
      moduleId: mod.id,
      lessonCode: st.title,
      q: item.q,
      opts: item.opts,
      ans: item.ans,
      source: item.source,
      exp: item.exp || "",
      quote: item.quote || "",
      ref: item.ref || "",
      refLid: item.refLid || fallbackLid,
      cs: typeof item.cs === "number" ? item.cs : 0,
      tag: item.tag || "core",
      ds: typeof item.ds === "number" ? item.ds : 25,
      diff: item.diff || "medium"
    }));
  }

  function getWrongQuestionsForReviewSet(setId) {
    return getReviewSetQuiz(setId).filter((q) => Boolean(state.wrongBank[q.uid]));
  }

  // --------------------------------------------------------------------------
  // Leak Exam Bank & Mix Exam History Helpers (Per Module)
  // --------------------------------------------------------------------------
  function getLeakQuiz(modId) {
    const mod = getModule(modId || "hohap");
    const fallbackLid = (mod.data.lessons[0] && mod.data.lessons[0].id) || "bai1";
    return mod.leakQuiz.map((item, idx) => {
      const lesson = getLessonById(item.lessonId);
      return {
        uid: item.uid || `${mod.id}_leak_${idx + 1}`,
        lessonId: item.lessonId || fallbackLid,
        moduleId: mod.id,
        lessonCode: lesson ? lesson.code : item.topic || "Đề Leak",
        topic: item.topic || (lesson ? lesson.code : "Đề Leak"),
        q: item.q,
        opts: item.opts,
        ans: item.ans,
        source: item.source || `Đề leak ${mod.fullName}`,
        exp: item.exp || "",
        quote: item.quote || "",
        ref: item.ref || "",
        refLid: item.lessonId || fallbackLid,
        cs: item.tag === "case" ? 85 : item.tag === "clinical" ? 65 : 40,
        tag: item.tag || "core",
        ds: typeof item.ds === "number" ? item.ds : 52,
        diff: item.diff || "medium",
        isLeak: true
      };
    });
  }

  function getWrongQuestionsForLeak(modId) {
    return getLeakQuiz(modId).filter((q) => Boolean(state.wrongBank[q.uid]));
  }

  function getLeakTopicsSummary(modId) {
    const order = [
      "Phôi thai & Mô học",
      "Giải phẫu",
      "Sinh lý",
      "Sinh lý bệnh",
      "Hóa sinh",
      "Giải phẫu bệnh",
      "Dược lý",
      "Chẩn đoán hình ảnh"
    ];
    const map = new Map();
    order.forEach((t) => map.set(t, 0));
    getLeakQuiz(modId).forEach((it) => {
      map.set(it.topic, (map.get(it.topic) || 0) + 1);
    });
    return [...map.entries()]
      .filter(([, cnt]) => cnt > 0)
      .map(([name, count]) => ({ name, count }));
  }

  function ensureLeakTopicsInitialized(modId) {
    if (!state.mixExamByModule[modId]) {
      state.mixExamByModule[modId] = createMixExamState();
    }
    const mx = state.mixExamByModule[modId];
    if (!mx.leakTopicsInitialized) {
      getLeakTopicsSummary(modId).forEach((t) => mx.leakSelectedTopics.add(t.name));
      mx.leakTopicsInitialized = true;
    }
  }

  function buildLeakExamQuestions(modId, selectedTopics, targetCount, recentSet) {
    const all = getLeakQuiz(modId).filter((it) => selectedTopics.has(it.topic));
    if (!all.length) return [];
    const count = targetCount && targetCount > 0 ? Math.min(targetCount, all.length) : all.length;
    const recent = recentSet instanceof Set ? recentSet : new Set();

    // Stratify evenly across selected topics, prioritizing unseen & previously missed questions
    const byTopic = new Map();
    all.forEach((it) => {
      if (!byTopic.has(it.topic)) byTopic.set(it.topic, []);
      byTopic.get(it.topic).push(it);
    });

    const buckets = [];
    byTopic.forEach((arr) => {
      const ranked = arr
        .map((it) => {
          let score = (it.ds || 50) * 0.4 + Math.random() * 26;
          if (state.wrongBank[it.uid]) score += 16;
          if (recent.has(it.uid)) score -= 35;
          return { it, score };
        })
        .sort((a, b) => b.score - a.score)
        .map((x) => x.it);
      buckets.push({ list: ranked, cursor: 0 });
    });

    shuffleInPlace(buckets);
    const picked = [];
    const pickedUids = new Set();
    let safety = 0;
    while (picked.length < count && safety < count * 6) {
      let progressed = false;
      for (let i = 0; i < buckets.length && picked.length < count; i++) {
        const bk = buckets[i];
        if (bk.cursor < bk.list.length) {
          const cand = bk.list[bk.cursor++];
          if (!pickedUids.has(cand.uid)) {
            picked.push(cand);
            pickedUids.add(cand.uid);
            progressed = true;
          }
        }
      }
      if (!progressed) break;
      safety++;
    }

    picked.forEach((it) => recent.add(it.uid));
    if (recent.size >= Math.max(count * 2, Math.floor(all.length * 0.7))) {
      recent.clear();
      picked.forEach((it) => recent.add(it.uid));
    }

    shuffleInPlace(picked);
    return picked;
  }

  function getModuleMixHistory(modId) {
    const targetMod = modId || "hohap";
    return state.mixHistory.filter((r) => (r.moduleId || "hohap") === targetMod);
  }

  function saveMixHistory() {
    try {
      localStorage.setItem(STORAGE_MIX_HISTORY_KEY, JSON.stringify(state.mixHistory.slice(0, 80)));
    } catch {
      // Ignore storage issues
    }
    scheduleCloudPush();
  }

  function addMixHistoryRecord(record) {
    state.mixHistory.unshift(record);
    if (state.mixHistory.length > 80) {
      state.mixHistory = state.mixHistory.slice(0, 80);
    }
    saveMixHistory();
  }

  function deleteMixHistoryRecord(id) {
    state.mixHistory = state.mixHistory.filter((r) => r.id !== id);
    saveMixHistory();
  }

  function clearModuleMixHistory(modId) {
    const targetMod = modId || "hohap";
    state.mixHistory = state.mixHistory.filter((r) => (r.moduleId || "hohap") !== targetMod);
    saveMixHistory();
  }

  function formatDateTime(ts) {
    try {
      const d = new Date(ts);
      const dd = String(d.getDate()).padStart(2, "0");
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const yyyy = d.getFullYear();
      const hh = String(d.getHours()).padStart(2, "0");
      const min = String(d.getMinutes()).padStart(2, "0");
      return `${dd}/${mm}/${yyyy} • ${hh}:${min}`;
    } catch {
      return "";
    }
  }

  function computeWeakLessonHistoryStats(modId) {
    const map = new Map();
    const missedByUid = new Map();

    getModuleMixHistory(modId).forEach((rec) => {
      (rec.lessonStats || []).forEach((ls) => {
        const lid = ls.lessonId || "other";
        const lObj = getLessonById(lid);
        const label = lObj ? `${lObj.code}: ${lObj.title}` : ls.label || lid;
        if (!map.has(lid)) {
          map.set(lid, { lessonId: lid, label, total: 0, correct: 0, wrong: 0, blank: 0 });
        }
        const agg = map.get(lid);
        agg.total += ls.total || 0;
        agg.correct += ls.correct || 0;
        agg.wrong += ls.wrong || 0;
        agg.blank += ls.blank || 0;
      });

      (rec.missedItems || []).forEach((mi) => {
        if (!mi || !mi.uid) return;
        const prev = missedByUid.get(mi.uid);
        if (!prev) {
          missedByUid.set(mi.uid, { ...mi, missCount: 1, blankCount: mi.isBlank ? 1 : 0 });
        } else {
          prev.missCount++;
          if (mi.isBlank) prev.blankCount++;
        }
      });
    });

    const lessons = [...map.values()]
      .map((x) => {
        const errors = x.wrong + x.blank;
        const errRate = x.total > 0 ? Math.round((errors / x.total) * 100) : 0;
        return { ...x, errors, errRate };
      })
      .filter((x) => x.errors > 0)
      .sort((a, b) => {
        if (b.errors !== a.errors) return b.errors - a.errors;
        return b.errRate - a.errRate;
      });

    const uniqueMissed = [...missedByUid.values()].sort((a, b) => b.missCount - a.missCount);
    return { lessons, uniqueMissed };
  }

  // --------------------------------------------------------------------------
  // Clinical & High-Yield Curated Random Exam Picker + 10-Point Grading Engine
  // --------------------------------------------------------------------------
  function buildCuratedClinicalExam(baseItems, targetCount, recentSet) {
    const count = Math.min(Math.max(1, targetCount), baseItems.length);
    if (!baseItems.length) return [];

    const recent = recentSet instanceof Set ? recentSet : new Set();

    // Effective priority score: clinical value + slight boost for missed items - penalty if just asked
    const scoreItem = (it) => {
      let s = typeof it.cs === "number" ? it.cs : 0;
      if (it.tag === "case") s += 16;
      else if (it.tag === "clinical") s += 10;
      else if (it.tag === "mechanism") s += 4;
      if (state.wrongBank[it.uid]) s += 6;
      if (recent.has(it.uid)) s -= 32;
      return s;
    };

    // Check if pool spans multiple lessons (Subfolder or Full Module) -> stratify across every lesson!
    const byLesson = new Map();
    baseItems.forEach((it) => {
      const lid = it.lessonId || "single";
      if (!byLesson.has(lid)) byLesson.set(lid, []);
      byLesson.get(lid).push(it);
    });

    const picked = [];
    const pickedUids = new Set();

    if (byLesson.size > 1) {
      // Sort each lesson's pool by clinical score with gentle random jitter so top clinical questions lead
      const buckets = [];
      byLesson.forEach((arr) => {
        const ranked = arr
          .map((it) => ({ it, eff: scoreItem(it) + Math.random() * 10 }))
          .sort((a, b) => b.eff - a.eff)
          .map((x) => x.it);
        buckets.push({ list: ranked, cursor: 0 });
      });
      // Shuffle bucket traversal order so tie-break seats are fair across lessons
      shuffleInPlace(buckets);

      let safety = 0;
      while (picked.length < count && safety < count * 5) {
        let progressed = false;
        for (let b = 0; b < buckets.length && picked.length < count; b++) {
          const bk = buckets[b];
          if (bk.cursor < bk.list.length) {
            const candidate = bk.list[bk.cursor++];
            if (!pickedUids.has(candidate.uid)) {
              picked.push(candidate);
              pickedUids.add(candidate.uid);
              progressed = true;
            }
          }
        }
        if (!progressed) break;
        safety++;
      }
    } else {
      // Single lesson / single review set: weighted sampling from top clinical/high-yield tier
      const ranked = baseItems
        .map((it) => ({ it, eff: scoreItem(it) }))
        .sort((a, b) => b.eff - a.eff);

      // Focus candidate pool on the top high-yield slice (min 1.7x count so repeated runs stay fresh & clinical)
      const sliceLen = Math.min(ranked.length, Math.max(Math.ceil(count * 1.75), count + 12));
      const candidates = ranked.slice(0, sliceLen);

      while (picked.length < count && candidates.length > 0) {
        let totalW = 0;
        const weights = candidates.map((c) => {
          const w = Math.pow(Math.max(4, c.eff + 20), 1.85);
          totalW += w;
          return w;
        });
        let r = Math.random() * totalW;
        let chosenIdx = 0;
        for (let i = 0; i < weights.length; i++) {
          r -= weights[i];
          if (r <= 0) {
            chosenIdx = i;
            break;
          }
        }
        const chosen = candidates.splice(chosenIdx, 1)[0].it;
        if (!pickedUids.has(chosen.uid)) {
          picked.push(chosen);
          pickedUids.add(chosen.uid);
        }
      }
    }

    // Track recently asked UIDs for rotation; reset when most high-yield questions have been rotated
    picked.forEach((it) => recent.add(it.uid));
    if (recent.size >= Math.max(count * 2, Math.floor(baseItems.length * 0.65))) {
      recent.clear();
      picked.forEach((it) => recent.add(it.uid));
    }

    // Final random order for realistic exam flow
    shuffleInPlace(picked);
    return picked;
  }

  // Difficulty-aware balanced Theory + Clinical exam builder for "Trộn đề thi thử":
  // - Chọn lọc CẢ câu lý thuyết trọng tâm HAY NHẤT (cơ chế, phân biệt, bẫy thi, thông số)
  //   VÀ câu lâm sàng giá trị — không bó buộc chỉ lấy lâm sàng!
  // - mode === "midterm": 30 câu, độ khó Trung bình – Khá
  // - mode === "final"  : 60 câu, độ khó Khó & Chuyên sâu hơn rõ rệt
  const HIGH_YIELD_THEORY_RE =
    /(cơ chế|phân biệt|đặc điểm|tương quan|vai trò|chức năng|nguyên nhân|giai đoạn|cấu trúc|biểu mô|đối chiếu|giới hạn|tỷ số|công thức|thông số|biến chứng|tổn thương|ngoại trừ|không đúng|bù trừ|thận|phổi|màng|sụn|thần kinh|động mạch|tĩnh mạch|enzym|thụ thể|receptor|chỉ định|tác dụng không mong muốn|adr|tương tác)/i;

  function computeQuestionQuality(it) {
    const qText = (it.q || "").trim();
    const expLen = (it.exp || "").trim().length;
    const avgOptLen =
      Array.isArray(it.opts) && it.opts.length
        ? it.opts.reduce((s, o) => s + String(o || "").length, 0) / it.opts.length
        : 0;

    let qScore = 0;
    if (it.tag === "mechanism") qScore += 18;
    else if (it.tag === "case") qScore += 20;
    else if (it.tag === "clinical") qScore += 16;
    else qScore += 10; // core theory

    // Reward substantive, well-formed questions (not ultra-short trivial recall)
    if (qText.length >= 45 && qText.length <= 240) qScore += 12;
    else if (qText.length >= 30) qScore += 6;
    if (avgOptLen >= 16) qScore += 7;
    if (expLen >= 40) qScore += 6;
    if (HIGH_YIELD_THEORY_RE.test(qText)) qScore += 11;
    if (/\d/.test(qText)) qScore += 5; // quantitative / formula / clinical values
    if (/ngoại trừ|không đúng|sai\b|khác nhau|phân biệt/i.test(qText)) qScore += 8;

    return qScore;
  }

  function buildMixExamQuestions(selectedLessonIds, mode, recentSet) {
    const targetCount = mode === "final" ? 60 : 30;
    const ids = [...selectedLessonIds];
    if (!ids.length) return [];

    const recent = recentSet instanceof Set ? recentSet : new Set();

    const scoreForMode = (it) => {
      const ds = typeof it.ds === "number" ? it.ds : 30;
      const qual = computeQuestionQuality(it);
      let s = qual;

      if (mode === "final") {
        // 60 câu Kết thúc học phần: chỉ lấy Trung bình & Khó, ưu tiên tối đa các câu tuyển chọn (finalPick) thật hay từng bài
        s += ds * 1.1;
        if (it.finalPick) s += 55;
        if (it.diff === "hard") s += 32;
        else if (it.diff === "medium") s += 18;
        else s -= 65; // Tránh câu Dễ trong đề cuối học phần
      } else {
        // 30 câu Giữa học phần: tập trung câu mức Dễ & Trung bình
        if (it.diff === "medium") s += 30;
        else if (it.diff === "easy") s += 24;
        else s -= 55; // Tránh câu Khó trong đề giữa học phần
        const distFromMid = Math.abs(ds - 38);
        s += Math.max(-10, 18 - distFromMid * 0.5);
      }

      if (state.wrongBank[it.uid]) s += 7;
      if (recent.has(it.uid)) s -= 36;
      return s;
    };

    const buckets = [];
    let totalAvail = 0;
    ids.forEach((lid) => {
      const arr = getLessonQuiz(lid);
      if (!arr.length) return;
      totalAvail += arr.length;

      // Split into Great Theory (core + mechanism) & Great Clinical (case + clinical)
      // then interleave ~55% theory / ~45% clinical so both shine naturally!
      const theoryPool = arr
        .filter((it) => it.tag !== "case" && it.tag !== "clinical")
        .map((it) => ({ it, eff: scoreForMode(it) + Math.random() * 9 }))
        .sort((a, b) => b.eff - a.eff)
        .map((x) => x.it);

      const clinPool = arr
        .filter((it) => it.tag === "case" || it.tag === "clinical")
        .map((it) => ({ it, eff: scoreForMode(it) + Math.random() * 9 }))
        .sort((a, b) => b.eff - a.eff)
        .map((x) => x.it);

      const interleaved = [];
      let ti = 0;
      let ci = 0;
      let turn = Math.random() < 0.55 ? 0 : 1; // gentle randomized start
      while (ti < theoryPool.length || ci < clinPool.length) {
        // Pattern: 3 theory : 2 clinical (~55/45 balance, gracefully falling back if one pool exhausts)
        const preferTheory = turn % 5 !== 1 && turn % 5 !== 3;
        if (preferTheory && ti < theoryPool.length) {
          interleaved.push(theoryPool[ti++]);
        } else if (!preferTheory && ci < clinPool.length) {
          interleaved.push(clinPool[ci++]);
        } else if (ti < theoryPool.length) {
          interleaved.push(theoryPool[ti++]);
        } else if (ci < clinPool.length) {
          interleaved.push(clinPool[ci++]);
        }
        turn++;
      }

      buckets.push({ list: interleaved, cursor: 0 });
    });

    const count = Math.min(targetCount, totalAvail);
    shuffleInPlace(buckets);

    const picked = [];
    const pickedUids = new Set();
    let safety = 0;
    while (picked.length < count && safety < count * 6) {
      let progressed = false;
      for (let i = 0; i < buckets.length && picked.length < count; i++) {
        const bk = buckets[i];
        if (bk.cursor < bk.list.length) {
          const cand = bk.list[bk.cursor++];
          if (!pickedUids.has(cand.uid)) {
            picked.push(cand);
            pickedUids.add(cand.uid);
            progressed = true;
          }
        }
      }
      if (!progressed) break;
      safety++;
    }

    picked.forEach((it) => recent.add(it.uid));
    if (recent.size >= Math.max(count * 2, Math.floor(totalAvail * 0.65))) {
      recent.clear();
      picked.forEach((it) => recent.add(it.uid));
    }

    shuffleInPlace(picked);
    return picked;
  }

  function getGradeInfo(score10) {
    if (score10 >= 9.0) {
      return {
        label: "Xuất sắc (A+)",
        emoji: "🏆",
        cls: "grade-excellent",
        color: "#059669",
        note: "Làm chủ kiến thức lý thuyết và tư duy lâm sàng xuất sắc!"
      };
    }
    if (score10 >= 8.0) {
      return {
        label: "Giỏi (A)",
        emoji: "🌟",
        cls: "grade-good",
        color: "#16a34a",
        note: "Nắm chắc trọng tâm lâm sàng, chỉ cần rà lại vài câu sai là đạt tối đa."
      };
    }
    if (score10 >= 7.0) {
      return {
        label: "Khá (B)",
        emoji: "👍",
        cls: "grade-fair",
        color: "#2563eb",
        note: "Nền tảng khá vững! Hãy đọc trích dẫn sách ở các câu sai để bứt phá lên 8.5+."
      };
    }
    if (score10 >= 5.5) {
      return {
        label: "Trung bình (C)",
        emoji: "📘",
        cls: "grade-avg",
        color: "#d97706",
        note: "Đạt mức cơ bản — nên vào ngay phần Làm lại quiz sai để củng cố kiến thức."
      };
    }
    if (score10 >= 4.0) {
      return {
        label: "Trung bình yếu (D)",
        emoji: "⚠️",
        cls: "grade-weak",
        color: "#ea580c",
        note: "Cần ôn kỹ lại lý thuyết trọng tâm và thực hành thêm các câu lâm sàng."
      };
    }
    return {
      label: "Chưa đạt (F)",
      emoji: "🚨",
      cls: "grade-fail",
      color: "#dc2626",
      note: "Đừng nản! Hãy xem lại tóm tắt bài giảng kèm trích dẫn sách ở các câu sai rồi thử lại."
    };
  }

  function computeQuizStats(pool, answers) {
    const total = pool.length;
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    let clinTotal = 0;
    let clinCorrect = 0;
    let caseTotal = 0;
    let caseCorrect = 0;
    const lessonMap = new Map();

    pool.forEach((it) => {
      const p = answers[it.uid];
      const isAns = p !== undefined;
      const isCor = isAns && p === it.ans;
      if (isAns) {
        answered++;
        if (isCor) correct++;
        else wrong++;
      }
      const isCase = it.tag === "case";
      const isClin = isCase || it.tag === "clinical";
      if (isCase) {
        caseTotal++;
        if (isCor) caseCorrect++;
      }
      if (isClin) {
        clinTotal++;
        if (isCor) clinCorrect++;
      }
      const lid = it.lessonId || "other";
      const lObj = getLessonById(lid);
      const lLabel = lObj ? `${lObj.code}: ${lObj.title}` : it.lessonCode || lid;
      if (!lessonMap.has(lid)) {
        lessonMap.set(lid, { id: lid, label: lLabel, total: 0, answered: 0, correct: 0 });
      }
      const rec = lessonMap.get(lid);
      rec.total++;
      if (isAns) {
        rec.answered++;
        if (isCor) rec.correct++;
      }
    });

    const unanswered = total - answered;
    const score10Total = total > 0 ? (correct / total) * 10 : 0;
    const score10Answered = answered > 0 ? (correct / answered) * 10 : 0;
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const byLesson = [...lessonMap.values()].sort((a, b) => {
      const ra = a.total > 0 ? a.correct / a.total : 1;
      const rb = b.total > 0 ? b.correct / b.total : 1;
      return ra - rb;
    });

    return {
      total,
      answered,
      correct,
      wrong,
      unanswered,
      accuracy,
      score10Total,
      score10Answered,
      clinTotal,
      clinCorrect,
      caseTotal,
      caseCorrect,
      byLesson
    };
  }

  function getOrCreateQuizSession(scopeKey, baseQuestions, isRetry, defaultMockCount) {
    if (!state.quizSessions[scopeKey]) {
      const initMockCount = defaultMockCount
        ? Math.min(defaultMockCount, baseQuestions.length)
        : Math.min(20, baseQuestions.length);
      state.quizSessions[scopeKey] = {
        items: baseQuestions.slice(),
        answers: {}, // uid -> selected option index
        expandedExplain: {}, // uid -> boolean (manual toggle on right answers)
        masteredInSession: {}, // uid -> true (for retry mode)
        revealAll: false,
        filterLesson: "all",
        onlyWrong: false,
        mockMode: Boolean(defaultMockCount),
        mockCount: initMockCount,
        mockItems: defaultMockCount ? buildCuratedClinicalExam(baseQuestions, initMockCount, new Set()) : null,
        recentMockUids: new Set(),
        resultAutoShown: false,
        query: "",
        page: 1,
        perPage: 20
      };
      if (defaultMockCount && state.quizSessions[scopeKey].mockItems) {
        state.quizSessions[scopeKey].mockItems.forEach((it) => state.quizSessions[scopeKey].recentMockUids.add(it.uid));
      }
    } else if (isRetry) {
      // In retry mode, merge any newly missed questions into the active retry session
      const existingSet = new Set(state.quizSessions[scopeKey].items.map((x) => x.uid));
      baseQuestions.forEach((bq) => {
        if (!existingSet.has(bq.uid)) {
          state.quizSessions[scopeKey].items.unshift(bq);
        }
      });
    }
    return state.quizSessions[scopeKey];
  }

  function resetRetrySession(scopeKey, freshQuestions) {
    delete state.quizSessions[scopeKey];
    return getOrCreateQuizSession(scopeKey, freshQuestions, true);
  }

  // --------------------------------------------------------------------------
  // Crisp White Line-Art SVG Icon Library
  // --------------------------------------------------------------------------
  const ICONS = {
    lungs: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M64 16v34"/>
        <path d="M56 24h16M56 34h16"/>
        <path d="M64 50L44 64M64 50L84 64"/>
        <path d="M44 64c-6 5-10 13-11 22M84 64c6 5 10 13 11 22"/>
        <path d="M48 40c-14 0-28 14-31 37-2 16 3 31 16 31 11 0 19-6 21-15V50c0-6-2-10-6-10Z"/>
        <path d="M80 40c14 0 28 14 31 37 2 16-3 31-16 31-11 0-19-6-21-15V50c0-6 2-10 6-10Z"/>
      </svg>`,
    stomach: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M54 16v18c0 6-3 10-8 12"/>
        <path d="M66 16v15c0 8 4 12 11 11 16-2 27 11 27 29 0 22-17 38-41 38-18 0-30-9-34-21-3-9-9-11-15-9"/>
        <path d="M46 46c-12 5-19 16-19 30 0 7 2 12 4 17"/>
        <path d="M56 62c6-4 15-4 21 2 5 5 6 14 1 20-5 6-15 8-23 5"/>
        <path d="M22 93c-4 4-6 10-4 17"/>
      </svg>`,
    endocrine: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M64 16v28"/>
        <path d="M56 24h16M56 34h16"/>
        <path d="M64 90v22"/>
        <path d="M56 100h16"/>
        <path d="M54 74h20"/>
        <path d="M54 58c-5-14-20-20-28-10-8 10-7 32 4 44 8 8 20 5 24-8V58Z"/>
        <path d="M74 58c5-14 20-20 28-10 8 10 7 32-4 44-8 8-20 5-24-8V58Z"/>
        <circle cx="38" cy="64" r="3" fill="currentColor" stroke="none"/>
        <circle cx="90" cy="64" r="3" fill="currentColor" stroke="none"/>
        <circle cx="39" cy="80" r="3" fill="currentColor" stroke="none"/>
        <circle cx="89" cy="80" r="3" fill="currentColor" stroke="none"/>
      </svg>`,
    repro: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M48 44c0-8 7-14 16-14s16 6 16 14c0 14-6 26-10 38v28H58V82c-4-12-10-24-10-38Z"/>
        <path d="M48 44c-14-10-30-6-32 10-1 8 3 15 10 17"/>
        <path d="M80 44c14-10 30-6 32 10 1 8-3 15-10 17"/>
        <ellipse cx="30" cy="70" rx="8" ry="6"/>
        <ellipse cx="98" cy="70" rx="8" ry="6"/>
        <path d="M56 54c4 5 12 5 16 0"/>
      </svg>`,
    stats: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="24" y="24" width="80" height="80" rx="18"/>
        <circle cx="46" cy="46" r="5" fill="currentColor" stroke="none"/>
        <circle cx="82" cy="46" r="5" fill="currentColor" stroke="none"/>
        <circle cx="64" cy="64" r="5" fill="currentColor" stroke="none"/>
        <circle cx="46" cy="82" r="5" fill="currentColor" stroke="none"/>
        <circle cx="82" cy="82" r="5" fill="currentColor" stroke="none"/>
      </svg>`,
    parasite: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M45 34c9-10 24-12 31-5 6 6 2 16-7 22-8 5-16 14-14 28 2 13 11 20 19 26 7 5 4 14-4 14-12 0-27-14-30-35-3-19 2-38 5-50Z"/>
        <path d="M22 65c8-8 20-5 22 4 2 8-5 16-14 14-9-2-14-12-8-18Z"/>
        <path d="M85 60c9-6 21-2 22 8 1 11-9 23-20 22-9-1-12-12-7-20 2-4 3-8 5-10Z"/>
        <circle cx="62" cy="36" r="2.5" fill="currentColor" stroke="none"/>
        <circle cx="54" cy="64" r="2.5" fill="currentColor" stroke="none"/>
        <circle cx="58" cy="86" r="2.5" fill="currentColor" stroke="none"/>
        <circle cx="94" cy="72" r="2.5" fill="currentColor" stroke="none"/>
        <circle cx="32" cy="73" r="2.5" fill="currentColor" stroke="none"/>
      </svg>`,
    genetics: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="66" cy="62" r="40" stroke-dasharray="10 6"/>
        <circle cx="66" cy="62" r="34"/>
        <path d="M26 106c9-11 17-12 22-20 4-6 10-12 16-16"/>
        <ellipse cx="72" cy="60" rx="8" ry="12" transform="rotate(38 72 60)"/>
      </svg>`,
    scanner: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="84" cy="68" r="28"/>
        <circle cx="84" cy="68" r="14"/>
        <path d="M18 82h58v12H18z"/>
        <path d="M24 76c4-6 12-7 18-4l22 10"/>
        <circle cx="28" cy="66" r="6"/>
        <path d="M28 94v16M68 94v16M16 110h96"/>
        <circle cx="44" cy="34" r="14"/>
        <circle cx="44" cy="34" r="3" fill="currentColor" stroke="none"/>
        <path d="M44 20v7M32 41l6-4M56 41l-6-4"/>
      </svg>`,
    dice: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="26" y="34" width="76" height="72" rx="14"/>
        <path d="M32 36l10-14h44l10 14"/>
        <circle cx="46" cy="54" r="5" fill="currentColor" stroke="none"/>
        <circle cx="82" cy="54" r="5" fill="currentColor" stroke="none"/>
        <circle cx="64" cy="70" r="5" fill="currentColor" stroke="none"/>
        <circle cx="46" cy="86" r="5" fill="currentColor" stroke="none"/>
        <circle cx="82" cy="86" r="5" fill="currentColor" stroke="none"/>
      </svg>`,
    heartbrain: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M64 104S24 79 24 49c0-14 11-25 24-25 8 0 13 4 16 10 3-6 8-10 16-10 13 0 24 11 24 25 0 30-40 55-40 55Z"/>
        <path d="M42 58h11l6-14 10 26 7-12h10"/>
      </svg>`,
    stethoscope: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M36 22v26c0 16 12 28 26 28s26-12 26-28V22"/>
        <path d="M30 22h12M82 22h12"/>
        <path d="M62 76v14c0 12 10 20 22 20s20-8 20-20V68"/>
        <circle cx="104" cy="58" r="10"/>
      </svg>`,
    microscope: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M52 22l18 8-16 36-18-8 16-36Z"/>
        <path d="M64 46c22 4 36 22 36 44 0 7-2 14-5 20"/>
        <path d="M30 82h42M24 110h80"/>
        <circle cx="64" cy="48" r="6"/>
      </svg>`,
    wind: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 48h58c10 0 16-6 16-14s-6-14-14-14c-7 0-12 4-14 10"/>
        <path d="M18 68h78c10 0 16 6 16 14s-6 14-14 14c-7 0-12-4-14-10"/>
        <path d="M18 88h42c8 0 14 5 14 12s-6 12-12 12"/>
      </svg>`,
    activity: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="16" y="24" width="96" height="80" rx="16"/>
        <path d="M26 66h18l11-26 16 48 11-22h20"/>
      </svg>`,
    flask: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M46 20h36"/>
        <path d="M52 20v30L26 94c-4 7 1 16 10 16h56c9 0 14-9 10-16L76 50V20"/>
        <path d="M38 78h52"/>
        <circle cx="56" cy="94" r="3" fill="currentColor" stroke="none"/>
        <circle cx="74" cy="90" r="4" fill="currentColor" stroke="none"/>
      </svg>`,
    pill: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M42 86l44-44a22 22 0 1 0-31-31L26 40a22 22 0 1 0 31 31"/>
        <rect x="26" y="42" width="76" height="44" rx="22" transform="rotate(-45 64 64)"/>
        <path d="M49 49l30 30"/>
      </svg>`,
    xray: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="20" y="18" width="88" height="92" rx="14"/>
        <path d="M64 34v60"/>
        <path d="M44 44c8 4 32 4 40 0M40 58c10 4 38 4 48 0M42 72c9 4 35 4 44 0M48 86c7 3 25 3 32 0"/>
      </svg>`,
    mix: `
      <svg viewBox="0 0 128 128" fill="none" stroke="currentColor" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="24" y="20" width="80" height="92" rx="14"/>
        <path d="M46 20v-4a6 6 0 0 1 6-6h24a6 6 0 0 1 6 6v4"/>
        <path d="M40 48l7 7 13-14"/>
        <path d="M68 48h22"/>
        <path d="M40 72l7 7 13-14"/>
        <path d="M68 72h22"/>
        <path d="M42 94h48"/>
      </svg>`
  };

  function getFolderById(folderId) {
    for (const mid of MODULE_ORDER) {
      const found = MODULES[mid].data.folders.find((f) => f.id === folderId);
      if (found) return found;
    }
    return null;
  }

  function getFolderModule(folderId) {
    for (const mid of MODULE_ORDER) {
      if (MODULES[mid].data.folders.some((f) => f.id === folderId)) return MODULES[mid];
    }
    return MODULES.hohap;
  }

  function getLessonById(lessonId) {
    for (const mid of MODULE_ORDER) {
      const found = MODULES[mid].data.lessons.find((l) => l.id === lessonId);
      if (found) return found;
    }
    return null;
  }

  function getLessonModule(lessonId) {
    for (const mid of MODULE_ORDER) {
      if (MODULES[mid].data.lessons.some((l) => l.id === lessonId)) return MODULES[mid];
    }
    return MODULES.hohap;
  }

  function getLessonsInFolder(folder) {
    return folder.lessonIds.map(getLessonById).filter(Boolean);
  }

  function getSortedModuleLessons(modId) {
    return [...getModule(modId).data.lessons].sort((a, b) => a.order - b.order);
  }

  function getAllLessonsAllModules() {
    const out = [];
    MODULE_ORDER.forEach((mid) => {
      if (MODULES[mid] && MODULES[mid].onlyMixExam) return;
      out.push(...getSortedModuleLessons(mid));
    });
    return out;
  }

  // --------------------------------------------------------------------------
  // Router
  // --------------------------------------------------------------------------
  function parseRoute() {
    const hash = (window.location.hash || "#home").replace(/^#/, "");
    const parts = hash.split("/").filter(Boolean);
    if (!parts.length || parts[0] === "home") return { view: "home" };
    if (MODULES[parts[0]]) {
      return { view: "module", modId: parts[0], sub: parts[1] || null };
    }
    const mixMod = MODULE_ORDER.map((id) => MODULES[id]).find((m) => m.mixHash === `#${parts[0]}`);
    if (mixMod) {
      return { view: "mix-exam", modId: mixMod.id, sub: parts[1] || null };
    }
    if (parts[0] === "exam" && parts[1]) {
      return { view: "exam", id: parts[1], sub: parts[2] || "quiz" };
    }
    if (parts[0] === "folder" && parts[1]) {
      return { view: "folder", id: parts[1], sub: parts[2] || "lessons" };
    }
    if (parts[0] === "lesson" && parts[1]) {
      return { view: "lesson", id: parts[1], sub: parts[2] || null };
    }
    return { view: "home" };
  }

  function navigate(hash) {
    if (window.location.hash === hash) {
      render();
    } else {
      window.location.hash = hash;
    }
  }

  // --------------------------------------------------------------------------
  // Views Rendering
  // --------------------------------------------------------------------------
  function render() {
    const root = document.getElementById("app-root");
    if (!state.authSession) {
      stopMixTimer();
      if (root) root.innerHTML = "";
      return;
    }
    const route = parseRoute();

    // Resolve active module & sync selected year cleanly
    if (route.view === "module" || route.view === "mix-exam") {
      state.activeModuleId = route.modId;
      state.selectedYear = getModule(route.modId).year;
    } else if (route.view === "folder") {
      const m = getFolderModule(route.id);
      state.activeModuleId = m.id;
      state.selectedYear = m.year;
    } else if (route.view === "lesson") {
      const m = getLessonModule(route.id);
      state.activeModuleId = m.id;
      state.selectedYear = m.year;
    } else if (route.view === "exam") {
      const clinMod = MODULE_ORDER.map((id) => MODULES[id]).find((m) => m.clinicalExamId === route.id);
      const m = clinMod || getReviewSetModule(route.id);
      state.activeModuleId = m.id;
      state.selectedYear = m.year;
    }

    updateTopBadges();
    updateYearSelectorUI();

    if (route.view !== "mix-exam") {
      stopMixTimer();
    }

    if (route.view === "home") {
      renderHome(root);
    } else if (route.view === "module") {
      const mid = route.modId;
      if (route.sub === "retry") state.moduleTab[mid] = "retry";
      else if (route.sub === "all") state.moduleTab[mid] = "all";
      else if ((state.moduleTab[mid] === "retry" || state.moduleTab[mid] === "exams") || route.sub === "exams") {
        state.moduleTab[mid] = "folders";
      }
      renderModuleView(root, mid);
    } else if (route.view === "mix-exam") {
      const mx = state.mixExamByModule[route.modId];
      if (route.sub === "leak") {
        mx.subTab = "leak";
        if (mx.phase === "taking" || mx.phase === "submitted") {
          stopMixTimer();
          mx.phase = "setup";
        }
      } else if (route.sub === "history") {
        mx.subTab = "history";
        if (mx.phase !== "setup") {
          stopMixTimer();
          mx.phase = "setup";
        }
      } else if (route.sub === "mix") {
        mx.subTab = "mix";
        if (mx.phase !== "setup") {
          stopMixTimer();
          mx.phase = "setup";
        }
      }
      renderMixExamView(root, route.modId);
    } else if (route.view === "exam") {
      renderExamSet(root, route.id, route.sub);
    } else if (route.view === "folder") {
      if (route.sub === "quiz") state.folderTab = "quiz";
      else if (route.sub === "retry") state.folderTab = "retry";
      else state.folderTab = "lessons";
      renderFolder(root, route.id);
    } else if (route.view === "lesson") {
      if (route.sub === "quiz") state.readerMode = "quiz";
      else if (route.sub === "retry") state.readerMode = "retry";
      else if (route.sub === "pdf") state.readerMode = "pdf";
      else state.readerMode = "rewrite";
      renderLesson(root, route.id);
    }

    window.scrollTo({ top: 0, behavior: "instant" });
    if (window.UIUpgrade) {
      const subTab =
        route.view === "mix-exam" && state.mixExamByModule[route.modId]
          ? state.mixExamByModule[route.modId].subTab
          : route.sub;
      window.UIUpgrade.onViewRendered(root, { view: route.view, modId: route.modId, subTab });
    }
  }

  function renderHome(root) {
    const yearMods = getModulesForYear(state.selectedYear);

    if (!yearMods.length) {
      const quickBtns = ACADEMIC_YEARS.filter((y) => getModulesForYear(y).length > 0)
        .map(
          (y) =>
            `<button type="button" class="action-btn is-primary" data-jump-year="${y}">🎓 Xem Năm ${y} (${getModulesForYear(y).length} môn) →</button>`
        )
        .join("");

      root.innerHTML = `
        <section class="year-empty-card" aria-label="Chưa có môn học">
          <h2>🎓 Năm ${state.selectedYear} — Sắp cập nhật</h2>
          <p>Hiện chưa có tài liệu môn học nào trong mục <strong>Năm ${state.selectedYear}</strong>. Bạn có thể chuyển nhanh sang các năm học đã có đầy đủ tài liệu &amp; trắc nghiệm bên dưới hoặc chọn từ mục <strong>Năm học</strong> trên thanh công cụ.</p>
          <div class="year-empty-actions">${quickBtns}</div>
        </section>
      `;
      root.querySelectorAll("[data-jump-year]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectAcademicYear(Number(btn.getAttribute("data-jump-year")));
        });
      });
      return;
    }

    const cardsHtml = yearMods
      .map((mod) => {
        const lessons = mod.data.lessons || [];
        const folders = mod.data.folders || [];
        const totalQuiz = getModuleQuizCount(mod.id);
        const wrongMod = getWrongQuestionsForModule(mod.id).length;
        const doneCount = lessons.filter((l) => state.completed.has(l.id)).length;

        let footerLabel = mod.onlyMixExam
          ? `${totalQuiz} câu Quiz • Trộn đề thi thử →`
          : `${folders.length} thư mục • ${totalQuiz} câu Trắc nghiệm →`;
        if (wrongMod > 0) {
          footerLabel = `${totalQuiz} câu Quiz • 🔁 ${wrongMod} câu sai →`;
        } else if (!mod.onlyMixExam && doneCount > 0) {
          footerLabel = `Đã học ${doneCount}/${lessons.length} • ${totalQuiz} câu Quiz →`;
        }
        const badgeText = mod.onlyMixExam ? "Trộn đề & Đề Leak" : `${lessons.length} tài liệu + Quiz`;

        return `
          <article
            class="subject-card is-featured"
            style="background-color: ${mod.cardColor};"
            data-subject-id="${mod.id}"
            tabindex="0"
            role="button"
            aria-label="${mod.name} — Năm ${mod.year} — ${mod.school}"
          >
            <span class="card-badge-live"><span class="live-dot"></span>${badgeText}</span>
            <div class="subject-school">${mod.school}</div>
            <h2 class="subject-title">${mod.name}</h2>
            <div class="subject-icon" aria-hidden="true">${ICONS[mod.icon] || ICONS.lungs}</div>
            <div class="subject-footer-pill">${footerLabel}</div>
          </article>
        `;
      })
      .join("");

    const gridModCls = yearMods.length === 1 ? " single-card" : yearMods.length === 2 ? " two-cards" : "";
    root.innerHTML = `<section class="subject-grid${gridModCls}" aria-label="Danh sách môn học Năm ${state.selectedYear}">${cardsHtml}</section>`;

    root.querySelectorAll(".subject-card").forEach((card) => {
      const handler = () => {
        const id = card.getAttribute("data-subject-id");
        navigate(getModule(id).hash);
      };
      card.addEventListener("click", handler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handler();
        }
      });
    });
  }

  function renderModuleView(root, modId) {
    const mod = getModule(modId);
    const activeTab = state.moduleTab[mod.id] || "folders";
    const queryStr = state.moduleQuery[mod.id] || "";
    const lessonsAll = mod.data.lessons || [];
    const foldersAll = mod.onlyMixExam ? [] : (mod.data.folders || []);
    const totalLessons = lessonsAll.length;
    const totalFolders = foldersAll.length;
    const totalQuiz = getModuleQuizCount(mod.id);
    const wrongList = getWrongQuestionsForModule(mod.id);
    const doneCount = lessonsAll.filter((l) => state.completed.has(l.id)).length;
    const examTabCount = mod.reviewSets.length > 0 ? mod.reviewSets.length : 1;
    const modHistCount = getModuleMixHistory(mod.id).length;
    const q = queryStr.trim().toLowerCase();

    const heroDescHtml = mod.onlyMixExam
      ? `Ngân hàng <strong>${totalQuiz.toLocaleString("vi-VN")} câu Trắc nghiệm chuẩn hóa</strong> (5 buổi Azota/Pretest + Đề Leak Ảnh &amp; PDF). Tạm thời mở mục <strong>Trộn đề thi thử</strong> &amp; <strong>Làm đề Leak</strong> — tài liệu lý thuyết sẽ được bổ sung sau.`
      : `Tổng hợp <strong>${totalLessons} tài liệu Lý thuyết</strong> và <strong>${totalQuiz.toLocaleString("vi-VN")} câu Trắc nghiệm chuẩn hóa</strong>. Chọn sai sẽ tự động hiện <strong>giải thích + trích dẫn sách giáo trình</strong> và lưu vào mục <strong>Làm lại quiz sai</strong> ở mọi phân môn &amp; bài học.`;

    root.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#home">Trang chủ</a>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">${escapeHtml(mod.name)}</span>
      </nav>

      <section class="module-hero"${mod.heroStyle ? ` style="background:${mod.heroStyle};"` : ""}>
        <div class="module-hero-left">
          <div class="module-hero-icon" aria-hidden="true">${ICONS[mod.icon] || ICONS.lungs}</div>
          <div>
            <span class="module-eyebrow">${mod.eyebrow}</span>
            <h1>${escapeHtml(mod.fullName)}</h1>
            <p>${heroDescHtml}</p>
          </div>
        </div>
        <div class="module-hero-stats">
          <div class="stat-chip">
            <strong>${totalFolders + 1}</strong>
            <span>Thư mục con</span>
          </div>
          <div class="stat-chip">
            <strong>${totalQuiz}</strong>
            <span>Câu Quiz</span>
          </div>
          <div class="stat-chip">
            <strong>${wrongList.length}</strong>
            <span>Quiz cần ôn lại</span>
          </div>
          <div class="stat-chip">
            <strong>${mod.onlyMixExam ? (mod.leakQuiz || []).length : `${doneCount}/${totalLessons}`}</strong>
            <span>${mod.onlyMixExam ? "Câu Đề Leak" : "Đã học"}</span>
          </div>
        </div>
      </section>

      <div class="hohap-toolbar">
        <div class="segmented-control" role="tablist" aria-label="Chế độ hiển thị">
          <button type="button" class="seg-btn ${activeTab === "folders" ? "active" : ""}" data-tab="folders">
            📁 Thư mục con (${totalFolders + 1})
          </button>
          ${
            !mod.onlyMixExam
              ? `<button type="button" class="seg-btn ${activeTab === "all" ? "active" : ""}" data-tab="all">
                  📄 Tất cả bài học (${totalLessons})
                </button>`
              : ""
          }
          <button type="button" class="seg-btn is-retry-tab ${activeTab === "retry" ? "active" : ""}" data-tab="retry">
            🔁 Làm lại quiz sai (${wrongList.length})
          </button>
        </div>

        ${
          activeTab !== "retry"
            ? `
          <div class="inline-search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="7.5"/>
              <path d="M20 20L16.5 16.5"/>
            </svg>
            <input
              type="text"
              id="hohap-filter-input"
              placeholder="${escapeHtml(mod.defaultFilterPlaceholder)}"
              value="${escapeHtml(queryStr)}"
            />
          </div>
        `
            : ""
        }
      </div>

      <div id="hohap-body-slot"></div>
    `;

    root.querySelectorAll(".seg-btn[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = btn.getAttribute("data-tab");
        state.moduleTab[mod.id] = t;
        if (t === "retry") navigate(`${mod.hash}/retry`);
        else if (t === "exams") navigate(`${mod.hash}/exams`);
        else if (t === "all") navigate(`${mod.hash}/all`);
        else navigate(mod.hash);
      });
    });

    const filterInput = document.getElementById("hohap-filter-input");
    if (filterInput) {
      filterInput.addEventListener("input", (e) => {
        state.moduleQuery[mod.id] = e.target.value;
        const pos = filterInput.selectionStart;
        renderModuleView(root, mod.id);
        const refreshed = document.getElementById("hohap-filter-input");
        if (refreshed) {
          refreshed.focus();
          refreshed.setSelectionRange(pos, pos);
        }
      });
    }

    const slot = document.getElementById("hohap-body-slot");
    const firstFolderId = (foldersAll[0] && foldersAll[0].id) || "giai-phau-mo-phoi";

    if (activeTab === "retry") {
      renderRetryWorkspace(slot, {
        scopeKey: `retry:${mod.id}`,
        scopeTitle: `Toàn bộ ${mod.fullName}`,
        getFreshWrong: () => getWrongQuestionsForModule(mod.id),
        fallbackQuizHash: `#folder/${firstFolderId}/quiz`,
        onWrongBankChange: () => {
          const retryTab = document.querySelector('.seg-btn[data-tab="retry"]');
          if (retryTab) retryTab.textContent = `🔁 Làm lại quiz sai (${getWrongQuestionsForModule(mod.id).length})`;
        },
        lessonFilters: getSortedModuleLessons(mod.id)
          .map((l) => ({ id: l.id, count: getWrongQuestionsForLesson(l.id).length, code: l.code }))
          .filter((x) => x.count > 0)
          .map((x) => ({ id: x.id, label: `${x.code} (${x.count})` }))
      });
      return;
    }

    if (activeTab === "exams") {
      const matchedSets = mod.reviewSets.filter((st) => {
        if (!q) return true;
        return st.title.toLowerCase().includes(q) || st.group.toLowerCase().includes(q);
      });
      const showClinicalFeatured =
        !q || `đề thi thử lâm sàng tổng hợp ${mod.name.toLowerCase()} hay nhất`.includes(q);
      const featuredCardHtml = showClinicalFeatured
        ? `
          <div class="exam-group-block">
            <h2 class="exam-group-heading">🩺 Đề chọn lọc câu hay &amp; có ý nghĩa lâm sàng nhất</h2>
            <div class="exam-set-grid">
              <article class="exam-set-card is-clinical-featured" data-exam-id="${mod.clinicalExamId}" tabindex="0" role="button">
                <div class="exam-set-top">
                  <span class="exam-group-pill">✨ ĐỀ LÂM SÀNG TỔNG HỢP</span>
                  <span class="exam-count-pill">🩺 40 câu chọn lọc</span>
                </div>
                <h3 class="exam-set-title">Thi thử Lâm sàng ${escapeHtml(mod.name)} (40 câu hay nhất toàn Module)</h3>
                <div class="exam-set-foot">
                  <span>Chọn lọc cân bằng từ ${totalLessons} bài • Thang điểm 10</span>
                  <span class="exam-go-link">Bắt đầu ngay →</span>
                </div>
              </article>
            </div>
          </div>
        `
        : "";

      if (!matchedSets.length && !showClinicalFeatured) {
        slot.innerHTML = `<div class="empty-state">Không tìm thấy đề ôn tập nào khớp với “${escapeHtml(queryStr)}”.</div>`;
      } else {
        const groups = ["Đề thi tổng hợp", "Ôn tập phân môn"];
        slot.innerHTML =
          featuredCardHtml +
          groups
            .map((gName) => {
              const gItems = matchedSets.filter((st) => st.group === gName);
              if (!gItems.length) return "";
              const cards = gItems
                .map((st) => {
                  const wCnt = getWrongQuestionsForReviewSet(st.id).length;
                  return `
                    <article class="exam-set-card" data-exam-id="${st.id}" tabindex="0" role="button">
                      <div class="exam-set-top">
                        <span class="exam-group-pill">${escapeHtml(st.group)}</span>
                        <span class="exam-count-pill">📝 ${st.count} câu</span>
                      </div>
                      <h3 class="exam-set-title">${escapeHtml(st.title)}</h3>
                      <div class="exam-set-foot">
                        <span>Nguồn: faquiz-y-thai-binh</span>
                        ${wCnt > 0 ? `<span class="exam-wrong-pill">🔁 ${wCnt} câu sai</span>` : `<span class="exam-go-link">Làm bài →</span>`}
                      </div>
                    </article>
                  `;
                })
                .join("");
              return `
                <div class="exam-group-block">
                  <h2 class="exam-group-heading">${gName === "Đề thi tổng hợp" ? "🏆" : "📚"} ${escapeHtml(gName)} (${gItems.length} đề)</h2>
                  <div class="exam-set-grid">${cards}</div>
                </div>
              `;
            })
            .join("");

        slot.querySelectorAll(".exam-set-card").forEach((card) => {
          const go = () => navigate(`#exam/${card.getAttribute("data-exam-id")}`);
          card.addEventListener("click", go);
          card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              go();
            }
          });
        });
      }
      return;
    }

    if (activeTab === "folders") {
      const showMixFolder =
        !q ||
        "trộn đề thi thử giữa học phần kết thúc học phần 30 câu 60 câu lý thuyết lâm sàng ẩn đáp án đề leak lịch sử".includes(q);
      const matchedFolders = foldersAll.filter((folder) => {
        if (!q) return true;
        const lessons = getLessonsInFolder(folder);
        return (
          folder.name.toLowerCase().includes(q) ||
          folder.description.toLowerCase().includes(q) ||
          lessons.some(
            (l) =>
              l.title.toLowerCase().includes(q) ||
              l.fileName.toLowerCase().includes(q) ||
              l.summary.toLowerCase().includes(q)
          )
        );
      });

      const leakLen = mod.leakQuiz.length;
      const mixBadgeText =
        leakLen > 0 ? `🎯 30/60 câu • 🔥 ${leakLen} câu Leak` : `🎯 30/60 câu • 📊 Lịch sử`;
      const mixLeakChip =
        leakLen > 0
          ? `<span class="file-chip" style="background: rgba(251, 146, 60, 0.42); color: #fff7ed;">🔥 Làm đề leak (${leakLen})</span>`
          : `<span class="file-chip" style="background: rgba(251, 146, 60, 0.34); color: #fff7ed;">🔥 Làm đề leak</span>`;

      const mixCardHtml = showMixFolder
        ? `
          <article
            class="folder-card is-mix-featured"
            data-mix-folder="1"
            tabindex="0"
            role="button"
            aria-label="Thư mục Trộn đề thi thử ${escapeHtml(mod.name)} — trộn đề 30 hoặc 60 câu, Làm đề leak và Lịch sử làm bài"
          >
            <div class="folder-top-row">
              <div class="folder-icon-wrap" aria-hidden="true">${ICONS.mix}</div>
              <span class="folder-count-badge">${mixBadgeText}</span>
            </div>
            <div class="folder-eyebrow">THI THỬ CHỌN BÀI • LÝ THUYẾT HAY + LÂM SÀNG • ĐỀ LEAK</div>
            <h2 class="folder-title">Trộn đề thi thử</h2>
            <p class="folder-desc">Tick chọn các bài muốn kiểm tra để trộn đề 30 câu (Giữa HP) / 60 câu (Cuối HP) gồm cả lý thuyết trọng tâm HAY NHẤT và câu lâm sàng, tích hợp chế độ <strong>Làm đề leak${leakLen > 0 ? ` (${leakLen} câu)` : ""}</strong> và <strong>Lịch sử làm bài</strong> thống kê bài hay quên, hay sai.</p>
            <div class="folder-files-preview">
              <span class="file-chip" style="background: rgba(255, 255, 255, 0.22); color: #ffffff;">📘 30 câu / 🏆 60 câu</span>
              ${mixLeakChip}
              <span class="file-chip" style="background: rgba(253, 224, 71, 0.28); color: #fef08a;">📊 Lịch sử (${modHistCount})</span>
            </div>
            <div class="folder-progress-bar" title="Chọn bài bất kỳ, làm đề leak hoặc xem lịch sử ôn tập">
              <div class="folder-progress-fill" style="width: 100%; background: rgba(253, 224, 71, 0.85);"></div>
            </div>
          </article>
        `
        : "";

      if (!matchedFolders.length && !showMixFolder) {
        slot.innerHTML = `<div class="empty-state">Không tìm thấy thư mục nào khớp với “${escapeHtml(queryStr)}”.</div>`;
      } else {
        slot.innerHTML = `<div class="folder-grid">${mixCardHtml}${matchedFolders
          .map((folder) => {
            const lessons = getLessonsInFolder(folder);
            const folderQuizCount = getFolderQuiz(folder).length;
            const folderWrongCount = getWrongQuestionsForFolder(folder).length;
            const doneInFolder = lessons.filter((l) => state.completed.has(l.id)).length;
            const pct = Math.round((doneInFolder / Math.max(lessons.length, 1)) * 100);
            const chips = lessons
              .map((l) => `<span class="file-chip" title="${escapeHtml(l.title)}">${escapeHtml(l.fileName)}</span>`)
              .join("");

            return `
              <article
                class="folder-card"
                style="background-color: ${folder.color};"
                data-folder-id="${folder.id}"
                tabindex="0"
                role="button"
                aria-label="Thư mục ${folder.name} gồm ${lessons.length} tài liệu và ${folderQuizCount} câu trắc nghiệm"
              >
                <div class="folder-top-row">
                  <div class="folder-icon-wrap" aria-hidden="true">${ICONS[folder.icon] || ICONS[mod.icon] || ICONS.lungs}</div>
                  <span class="folder-count-badge">📁 ${lessons.length} bài • 📝 ${folderQuizCount} câu</span>
                </div>
                <div class="folder-eyebrow">${folder.eyebrow}</div>
                <h2 class="folder-title">${folder.name}</h2>
                <p class="folder-desc">${folder.description}</p>
                <div class="folder-files-preview">
                  ${chips}
                  <span class="file-chip" style="background: rgba(253, 224, 71, 0.25); color: #fef08a;">📝 Trắc nghiệm (${folderQuizCount})</span>
                  ${
                    folderWrongCount > 0
                      ? `<span class="file-chip" style="background: rgba(239, 68, 68, 0.85); color: #ffffff;">🔁 Câu sai (${folderWrongCount})</span>`
                      : ""
                  }
                </div>
                <div class="folder-progress-bar" title="Đã học ${doneInFolder}/${lessons.length} bài">
                  <div class="folder-progress-fill" style="width: ${pct}%"></div>
                </div>
              </article>
            `;
          })
          .join("")}</div>`;
      }

      slot.querySelectorAll(".folder-card").forEach((card) => {
        const isMix = card.getAttribute("data-mix-folder") === "1";
        const go = () => navigate(isMix ? mod.mixHash : `#folder/${card.getAttribute("data-folder-id")}`);
        card.addEventListener("click", go);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            go();
          }
        });
      });
    } else {
      const matchedLessons = getSortedModuleLessons(mod.id).filter((l) => {
        if (!q) return true;
        const folder = getFolderById(l.folderId);
        return (
          l.title.toLowerCase().includes(q) ||
          l.fileName.toLowerCase().includes(q) ||
          l.code.toLowerCase().includes(q) ||
          l.summary.toLowerCase().includes(q) ||
          (folder && folder.name.toLowerCase().includes(q))
        );
      });

      if (!matchedLessons.length) {
        slot.innerHTML = `<div class="empty-state">Không tìm thấy bài học nào khớp với “${escapeHtml(queryStr)}”.</div>`;
      } else {
        slot.innerHTML = `<div class="lesson-grid">${matchedLessons
          .map((lesson) => renderLessonCard(lesson, true))
          .join("")}</div>`;
      }
      bindLessonCardClicks(slot);
    }
  }

  // --------------------------------------------------------------------------
  // --------------------------------------------------------------------------
  // Subfolder "Trộn đề thi thử" — Custom Mix Exam, Làm Đề Leak & Lịch Sử Làm Bài
  // --------------------------------------------------------------------------
  function renderMixTopShell(mod, activeSubTab, heroStatsHtml, subtitleHtml) {
    const histCount = getModuleMixHistory(mod.id).length;
    const leakCount = mod.leakQuiz.length;
    return `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#home">Trang chủ</a>
        <span class="breadcrumb-sep">/</span>
        <a href="${mod.hash}">${escapeHtml(mod.name)}</a>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">Trộn đề thi thử</span>
      </nav>

      <section class="module-hero" style="background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 48%, #0f766e 100%);">
        <div class="module-hero-left">
          <div class="module-hero-icon" aria-hidden="true">${ICONS.mix}</div>
          <div>
            <span class="module-eyebrow">${escapeHtml(mod.name.toUpperCase())} • TRỘN ĐỀ THI THỬ • ĐỀ LEAK • LỊCH SỬ</span>
            <h1>Trộn đề thi thử (${escapeHtml(mod.name)})</h1>
            <p>${subtitleHtml}</p>
          </div>
        </div>
        <div class="module-hero-stats">${heroStatsHtml}</div>
      </section>

      <div class="hohap-toolbar">
        <div class="segmented-control" role="tablist" aria-label="Chế độ trong Trộn đề thi thử">
          <button type="button" class="seg-btn ${activeSubTab === "mix" ? "active" : ""}" data-mix-subtab="mix" role="tab">
            ⚙️ Trộn đề theo bài (30 / 60 câu)
          </button>
          <button type="button" class="seg-btn is-leak-tab ${activeSubTab === "leak" ? "active" : ""}" data-mix-subtab="leak" role="tab">
            🔥 Làm đề leak (${leakCount} câu)
          </button>
          <button type="button" class="seg-btn is-history-tab ${activeSubTab === "history" ? "active" : ""}" data-mix-subtab="history" role="tab">
            📊 Lịch sử làm bài (${histCount})
          </button>
        </div>
        <a href="${mod.hash}" class="action-btn">← Quay lại thư mục ${escapeHtml(mod.name)}</a>
      </div>
    `;
  }

  function bindMixSubTabButtons(root, modId) {
    const mx = state.mixExamByModule[modId];
    root.querySelectorAll(".seg-btn[data-mix-subtab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTab = btn.getAttribute("data-mix-subtab");
        mx.subTab = nextTab;
        mx.phase = "setup";
        stopMixTimer();
        renderMixExamView(root, modId);
      });
    });
  }

  function renderMixExamView(root, modId) {
    const mod = getModule(modId || "hohap");
    const mx = state.mixExamByModule[mod.id];
    ensureLeakTopicsInitialized(mod.id);

    // ========================================================================
    // Phase D: Leak Instant-Explanation Practice Mode ("leak-practice")
    // ========================================================================
    if (mx.phase === "leak-practice") {
      stopMixTimer();
      const pool = getLeakQuiz(mod.id).filter((it) => mx.leakSelectedTopics.has(it.topic));
      root.innerHTML = `
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#home">Trang chủ</a>
          <span class="breadcrumb-sep">/</span>
          <a href="${mod.hash}">${escapeHtml(mod.name)}</a>
          <span class="breadcrumb-sep">/</span>
          <a href="${mod.mixHash}/leak" id="leak-bc-back">Trộn đề thi thử / Làm đề leak</a>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">Ôn luyện giải thích ngay (${pool.length} câu)</span>
        </nav>

        <div class="hohap-toolbar">
          <div class="segmented-control">
            <button type="button" class="seg-btn is-leak-tab active">🔥 Ôn luyện Đề Leak (${pool.length} câu)</button>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="action-btn is-primary" id="leak-switch-blind-btn">🔒 Chuyển sang Thi thử ẩn đáp án</button>
            <button type="button" class="action-btn" id="leak-practice-back-btn">← Quay lại thiết lập Đề Leak</button>
          </div>
        </div>

        <div id="leak-practice-workspace"></div>
      `;

      const backToLeak = () => {
        mx.phase = "setup";
        mx.subTab = "leak";
        renderMixExamView(root, mod.id);
      };
      const bcBack = document.getElementById("leak-bc-back");
      if (bcBack) {
        bcBack.addEventListener("click", (e) => {
          e.preventDefault();
          backToLeak();
        });
      }
      document.getElementById("leak-practice-back-btn").addEventListener("click", backToLeak);
      document.getElementById("leak-switch-blind-btn").addEventListener("click", () => {
        mx.leakPracticeMode = "exam";
        startLeakExamRun(root, mod.id);
      });

      const ws = document.getElementById("leak-practice-workspace");
      renderQuizWorkspace(ws, {
        scopeKey: `leak_practice_${mod.id}_${[...mx.leakSelectedTopics].sort().join("|")}`,
        title: `Ôn luyện Đề Leak ${mod.name} (${pool.length} câu)`,
        questions: pool,
        isRetry: false,
        showLessonFilter: true,
        lessonsForFilter: mod.data.lessons.filter((l) => pool.some((q) => q.lessonId === l.id)),
        onWrongChanged: () => {}
      });
      return;
    }

    // ========================================================================
    // Phase A: Setup & Sub-Tabs ("mix" | "leak" | "history")
    // ========================================================================
    if (mx.phase === "setup") {
      stopMixTimer();

      // ----------------------------------------------------------------------
      // Sub-tab 2: 🔥 Làm đề leak
      // ----------------------------------------------------------------------
      if (mx.subTab === "leak") {
        if (!mod.leakQuiz.length) {
          const heroStats = `
            <div class="stat-chip">
              <strong>0</strong>
              <span>Câu Đề Leak</span>
            </div>
            <div class="stat-chip">
              <strong>${mod.data.lessons.length}</strong>
              <span>Bài lý thuyết</span>
            </div>
            <div class="stat-chip">
              <strong>${getModuleQuizCount(mod.id)}</strong>
              <span>Câu Quiz sẵn sàng</span>
            </div>
          `;
          root.innerHTML = `
            ${renderMixTopShell(mod, "leak", heroStats, mod.leakSubtitle)}
            <div class="retry-empty-state" style="background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%); border-color: #fdba74;">
              <h3 style="color:#9a3412;">🔥 Chưa có bộ câu hỏi Đề Leak cho ${escapeHtml(mod.fullName)}</h3>
              <p>Giao diện <strong>Làm đề leak</strong> của <strong>${escapeHtml(mod.fullName)}</strong> đã được dựng sẵn y hệt Module Hô Hấp. Khi bạn gửi các file đề leak / Pretest / ghi chú phòng thi của môn ${escapeHtml(mod.name)}, hệ thống sẽ tự động chuẩn hóa 4 đáp án A–B–C–D theo giáo trình và hiển thị ngay tại đây.</p>
              <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
                <button type="button" class="action-btn is-primary" id="leak-empty-go-mix">⚙️ Trộn đề thi thử 30 / 60 câu ngay →</button>
              </div>
            </div>
          `;
          bindMixSubTabButtons(root, mod.id);
          const goMix = document.getElementById("leak-empty-go-mix");
          if (goMix) {
            goMix.addEventListener("click", () => {
              mx.subTab = "mix";
              renderMixExamView(root, mod.id);
            });
          }
          return;
        }

        const topics = getLeakTopicsSummary(mod.id);
        const availPool = getLeakQuiz(mod.id).filter((it) => mx.leakSelectedTopics.has(it.topic));
        const availCount = availPool.length;
        const targetCount = mx.leakCount === 0 ? availCount : Math.min(mx.leakCount, availCount);

        const heroStats = `
          <div class="stat-chip">
            <strong>${mod.leakQuiz.length}</strong>
            <span>Câu Đề Leak</span>
          </div>
          <div class="stat-chip">
            <strong>${mx.leakSelectedTopics.size}/${topics.length}</strong>
            <span>Phân môn chọn</span>
          </div>
          <div class="stat-chip">
            <strong>${availCount}</strong>
            <span>Câu khả dụng</span>
          </div>
        `;
        const subtitle = mod.leakSubtitle;

        const topicChecksHtml = topics
          .map((tp) => {
            const checked = mx.leakSelectedTopics.has(tp.name);
            return `
              <label class="leak-topic-check ${checked ? "is-checked" : ""}">
                <input type="checkbox" value="${escapeHtml(tp.name)}" ${checked ? "checked" : ""} />
                <div class="leak-topic-meta">
                  <strong>${escapeHtml(tp.name)}</strong>
                  <span>🔥 ${tp.count} câu hỏi đề leak</span>
                </div>
              </label>
            `;
          })
          .join("");

        root.innerHTML = `
          ${renderMixTopShell(mod, "leak", heroStats, subtitle)}

          <div class="mix-setup-wrap">
            <div class="leak-intro-banner">
              <div>
                <h3>🔥 Bộ câu hỏi Đề Leak ${escapeHtml(mod.fullName)} — Chuẩn hóa từ tài liệu thực chiến</h3>
                <p>Mọi chi tiết từng xuất hiện trong các bản ghi chú, ảnh chụp đề thi và Pretest chính thức đều đã được biên soạn thành câu hỏi 4 lựa chọn cân bằng độ dài, phương án nhiễu chặt chẽ, kèm giải thích chi tiết và trích dẫn giáo trình gốc.</p>
              </div>
              <span class="q-leak-badge" style="font-size:12.5px; padding:6px 12px;">✓ Đã đối chiếu ${mod.data.lessons.length} bài giáo trình</span>
            </div>

            <section class="mix-section-card">
              <div class="mix-section-head">
                <div>
                  <h2>1. Chọn hình thức làm Đề Leak</h2>
                  <p>Bạn có thể thi thử ẩn đáp án để chấm điểm thang 10 + lưu lịch sử, hoặc ôn luyện hiện giải thích ngay từng câu.</p>
                </div>
              </div>
              <div class="mix-mode-grid">
                <button type="button" class="mix-mode-card is-hard ${mx.leakPracticeMode === "exam" ? "active" : ""}" data-leak-pmode="exam">
                  <div class="mix-mode-top">
                    <span class="mix-mode-title">🔒 Thi thử Đề Leak (Ẩn đáp án)</span>
                    <span class="mix-diff-badge is-hard">Lưu vào Lịch sử</span>
                  </div>
                  <p class="mix-mode-desc">Giấu toàn bộ đáp án cho đến khi bạn xác nhận nộp bài. Tự động phân bổ đều các phân môn đã chọn, chấm thang điểm 10 và ghi nhận các bài sai/quên vào Lịch sử làm bài.</p>
                  <div class="leak-size-row" id="leak-size-selector">
                    <span class="leak-size-btn ${mx.leakCount === 30 ? "active" : ""}" data-leak-size="30">30 câu (Giữa HP)</span>
                    <span class="leak-size-btn ${mx.leakCount === 60 ? "active" : ""}" data-leak-size="60">60 câu (Cuối HP)</span>
                    <span class="leak-size-btn ${mx.leakCount === 0 ? "active" : ""}" data-leak-size="0">Toàn bộ (${availCount} câu)</span>
                  </div>
                </button>

                <button type="button" class="mix-mode-card ${mx.leakPracticeMode === "practice" ? "active" : ""}" data-leak-pmode="practice">
                  <div class="mix-mode-top">
                    <span class="mix-mode-title">📖 Ôn luyện Đề Leak (Giải thích ngay)</span>
                    <span class="mix-diff-badge is-medium">Học thuộc từng câu</span>
                  </div>
                  <p class="mix-mode-desc">Chọn đáp án xong xem ngay đúng/sai, giải thích chi tiết cơ chế, nguồn file đề leak và trích dẫn sách giáo trình. Tự cuộn xuống câu dưới và lưu câu sai để làm lại.</p>
                  <div class="mix-mode-meta">
                    <span>📚 ${availCount} câu theo bộ lọc</span>
                    <span>•</span>
                    <span>🔒 Khóa đáp án sau khi chọn</span>
                    <span>•</span>
                    <span>⬇ Tự cuộn mượt</span>
                  </div>
                </button>
              </div>
            </section>

            <section class="mix-section-card">
              <div class="mix-section-head">
                <div>
                  <h2>2. Chọn phân môn Đề Leak muốn ôn / thi</h2>
                  <p>Mặc định chọn đầy đủ cả ${topics.length} phân môn của ${escapeHtml(mod.fullName)}.</p>
                </div>
                <div class="mix-quick-bar">
                  <button type="button" class="action-btn is-primary" id="leak-topics-all">✓ Chọn tất cả (${topics.length})</button>
                  <button type="button" class="action-btn" id="leak-topics-clear">✕ Bỏ chọn hết</button>
                </div>
              </div>
              <div class="leak-topic-grid">${topicChecksHtml}</div>
            </section>

            <div class="mix-launch-bar">
              <div class="mix-launch-summary">
                <strong>
                  ${
                    availCount === 0
                      ? "Chưa chọn phân môn nào — hãy tick ít nhất 1 phân môn ở trên"
                      : mx.leakPracticeMode === "exam"
                        ? `Thi thử Đề Leak ẩn đáp án: ${targetCount} câu (từ ${mx.leakSelectedTopics.size} phân môn)`
                        : `Ôn luyện Đề Leak giải thích ngay: ${availCount} câu (từ ${mx.leakSelectedTopics.size} phân môn)`
                  }
                </strong>
                <span>
                  ${
                    availCount === 0
                      ? `Bấm “Chọn tất cả” để luyện toàn bộ ${mod.leakQuiz.length} câu Đề Leak chuẩn hóa.`
                      : mx.leakPracticeMode === "exam"
                        ? "Đáp án ẩn hoàn toàn tới khi bạn xác nhận nộp bài; điểm số và các bài sai/quên sẽ tự động lưu vào Lịch sử làm bài."
                        : "Hiển thị đầy đủ giải thích, trích dẫn sách gốc và tên tài liệu leak cho từng câu hỏi."
                  }
                </span>
              </div>
              <button type="button" class="mix-start-btn is-leak-btn" id="leak-start-btn" ${availCount === 0 ? "disabled" : ""}>
                ${
                  mx.leakPracticeMode === "exam"
                    ? `🔥 Bắt đầu Thi Đề Leak (${targetCount} câu) →`
                    : `📖 Bắt đầu Ôn Đề Leak (${availCount} câu) →`
                }
              </button>
            </div>
          </div>
        `;

        bindMixSubTabButtons(root, mod.id);

        root.querySelectorAll(".mix-mode-card[data-leak-pmode]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            if (e.target.closest(".leak-size-btn")) return;
            mx.leakPracticeMode = btn.getAttribute("data-leak-pmode");
            renderMixExamView(root, mod.id);
          });
        });

        root.querySelectorAll(".leak-size-btn[data-leak-size]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            mx.leakPracticeMode = "exam";
            mx.leakCount = parseInt(btn.getAttribute("data-leak-size"), 10);
            renderMixExamView(root, mod.id);
          });
        });

        root.querySelectorAll('.leak-topic-check input[type="checkbox"]').forEach((cb) => {
          cb.addEventListener("change", () => {
            if (cb.checked) mx.leakSelectedTopics.add(cb.value);
            else mx.leakSelectedTopics.delete(cb.value);
            renderMixExamView(root, mod.id);
          });
        });

        document.getElementById("leak-topics-all").addEventListener("click", () => {
          topics.forEach((t) => mx.leakSelectedTopics.add(t.name));
          renderMixExamView(root, mod.id);
        });
        document.getElementById("leak-topics-clear").addEventListener("click", () => {
          mx.leakSelectedTopics.clear();
          renderMixExamView(root, mod.id);
        });

        document.getElementById("leak-start-btn").addEventListener("click", () => {
          if (availCount === 0) return;
          if (mx.leakPracticeMode === "practice") {
            mx.phase = "leak-practice";
            renderMixExamView(root, mod.id);
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            startLeakExamRun(root, mod.id);
          }
        });
        return;
      }

      // ----------------------------------------------------------------------
      // Sub-tab 3: 📊 Lịch sử làm bài (Thống kê bài hay quên & hay sai)
      // ----------------------------------------------------------------------
      if (mx.subTab === "history") {
        const hist = getModuleMixHistory(mod.id);
        const weakData = computeWeakLessonHistoryStats(mod.id);
        const totalRuns = hist.length;
        const avgScore =
          totalRuns > 0 ? hist.reduce((s, r) => s + (Number(r.score10) || 0), 0) / totalRuns : 0;
        const bestScore =
          totalRuns > 0 ? Math.max(...hist.map((r) => Number(r.score10) || 0)) : 0;
        const sumWrong = hist.reduce((s, r) => s + (r.wrong || 0), 0);
        const sumBlank = hist.reduce((s, r) => s + (r.blank || 0), 0);

        const heroStats = `
          <div class="stat-chip">
            <strong>${totalRuns}</strong>
            <span>Đề đã thi</span>
          </div>
          <div class="stat-chip">
            <strong>${totalRuns > 0 ? avgScore.toFixed(1) : "—"}</strong>
            <span>Điểm TB /10</span>
          </div>
          <div class="stat-chip">
            <strong>${weakData.lessons.length}</strong>
            <span>Bài cần ôn</span>
          </div>
        `;
        const subtitle =
          "Theo dõi toàn bộ các bài thi đã nộp trong mục <strong>Trộn đề thi thử</strong> &amp; <strong>Làm đề leak</strong>, tự động thống kê chi tiết những bài bạn <strong>hay sai</strong> và <strong>hay quên (bỏ trống)</strong> nhất để ôn trúng đích.";

        let bodyHtml = "";
        if (!totalRuns) {
          bodyHtml = `
            <div class="retry-empty-state" style="background: linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%); border-color: #c7d2fe;">
              <h3 style="color:#312e81;">📊 Chưa có lịch sử làm bài nào</h3>
              <p>Hãy tạo một đề thi thử (30 câu Giữa HP, 60 câu Kết thúc HP) hoặc làm thử một đề trong mục <strong>Làm đề leak</strong>. Sau khi bạn xác nhận nộp bài, hệ thống sẽ tự động lưu điểm số và thống kê các bài bạn hay quên, hay sai tại đây.</p>
              <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
                <button type="button" class="action-btn is-primary" id="hist-go-mix-btn">⚙️ Trộn đề thi thử ngay</button>
                <button type="button" class="action-btn" id="hist-go-leak-btn" style="border-color:#fdba74; color:#c2410c;">🔥 Làm đề leak ngay</button>
              </div>
            </div>
          `;
        } else {
          const weakListHtml = weakData.lessons.length
            ? weakData.lessons
                .map((wl) => {
                  const wrongPct = wl.total > 0 ? Math.round((wl.wrong / wl.total) * 100) : 0;
                  const blankPct = wl.total > 0 ? Math.round((wl.blank / wl.total) * 100) : 0;
                  return `
                    <div class="weak-lesson-row">
                      <div class="weak-lesson-top">
                        <span class="weak-lesson-name">${escapeHtml(wl.label)}</span>
                        <div class="weak-lesson-pills">
                          <span class="weak-pill is-wrong">✕ Sai: ${wl.wrong} câu</span>
                          <span class="weak-pill is-blank">○ Quên (bỏ trống): ${wl.blank} câu</span>
                          <span class="weak-pill is-rate">Lỗi ${wl.errors}/${wl.total} câu (${wl.errRate}%)</span>
                        </div>
                      </div>
                      <div class="weak-bar-track" title="Đỏ: chọn sai • Vàng: bỏ trống/quên">
                        <div class="weak-bar-wrong" style="width:${wrongPct}%;"></div>
                        <div class="weak-bar-blank" style="width:${blankPct}%;"></div>
                      </div>
                    </div>
                  `;
                })
                .join("")
            : `<div class="empty-state" style="padding:20px;">🎉 Xuất sắc! Bạn chưa có bài nào bị sai hay bỏ trống trong lịch sử thi thử.</div>`;

          const letters = ["A", "B", "C", "D", "E"];
          const attemptsHtml = hist
            .map((rec) => {
              const g = getGradeInfo(Number(rec.score10) || 0);
              const isExp = Boolean(mx.expandedHistoryIds[rec.id]);
              const missed = rec.missedItems || [];
              const weakTags = (rec.lessonStats || [])
                .filter((ls) => (ls.wrong || 0) + (ls.blank || 0) > 0)
                .sort((a, b) => (b.wrong + b.blank) - (a.wrong + a.blank))
                .slice(0, 4)
                .map(
                  (ls) =>
                    `<span class="weak-pill ${ls.blank > ls.wrong ? "is-blank" : "is-wrong"}">${escapeHtml(
                      ls.code || ls.label.split(":")[0]
                    )}: ${ls.wrong > 0 ? `${ls.wrong} sai` : ""}${ls.wrong > 0 && ls.blank > 0 ? ", " : ""}${
                      ls.blank > 0 ? `${ls.blank} quên` : ""
                    }</span>`
                )
                .join("");

              const missedDetailHtml =
                isExp && missed.length
                  ? `
                    <div class="hist-missed-box">
                      ${missed
                        .map((mi, idx) => {
                          const corL = letters[mi.ans] || String(mi.ans + 1);
                          const corTxt = (mi.opts && mi.opts[mi.ans]) || "";
                          const pickTxt =
                            mi.isBlank || mi.picked === undefined
                              ? `<strong style="color:#b45309;">Bỏ trống (quên chưa chọn)</strong>`
                              : `<strong style="color:#dc2626;">${letters[mi.picked] || mi.picked + 1}. ${escapeHtml(
                                  (mi.opts && mi.opts[mi.picked]) || ""
                                )}</strong>`;
                          return `
                            <div class="hist-missed-item ${mi.isBlank ? "is-blank-item" : ""}">
                              <div class="hist-missed-q">
                                ${idx + 1}. [${escapeHtml(mi.lessonCode || mi.lessonId)}] ${escapeHtml(mi.q)}
                              </div>
                              <div class="hist-missed-ans">
                                • Bạn chọn: ${pickTxt} &nbsp;|&nbsp; Đáp án đúng: <strong style="color:#15803d;">${corL}. ${escapeHtml(
                            corTxt
                          )}</strong>
                                ${mi.exp ? `<div style="margin-top:4px; color:#475569;">💡 ${escapeHtml(mi.exp)}</div>` : ""}
                              </div>
                            </div>
                          `;
                        })
                        .join("")}
                    </div>
                  `
                  : "";

              return `
                <article class="hist-attempt-card">
                  <div class="hist-attempt-head">
                    <div class="hist-attempt-left">
                      <div class="hist-score-box" style="background:${g.color};">
                        <strong>${Number(rec.score10 || 0).toFixed(2)}</strong>
                        <span>/ 10 điểm</span>
                      </div>
                      <div>
                        <div class="hist-attempt-title">${g.emoji} ${escapeHtml(rec.modeLabel)}</div>
                        <div class="hist-attempt-sub">
                          🗓 ${escapeHtml(formatDateTime(rec.timestamp))} &nbsp;•&nbsp; ⏱ ${formatDuration(rec.elapsedSec)} &nbsp;•&nbsp; ${g.label}
                        </div>
                      </div>
                    </div>
                    <div class="hist-attempt-pills">
                      <span class="metric-pill good">✓ Đúng ${rec.correct}/${rec.total}</span>
                      ${rec.wrong > 0 ? `<span class="metric-pill bad">✕ Sai ${rec.wrong}</span>` : ""}
                      ${rec.blank > 0 ? `<span class="weak-pill is-blank">○ Quên ${rec.blank}</span>` : ""}
                      ${
                        missed.length > 0
                          ? `<button type="button" class="action-btn" data-hist-toggle="${rec.id}">
                               ${isExp ? "▲ Ẩn câu sai/quên" : `👁 Xem ${missed.length} câu sai/quên`}
                             </button>`
                          : ""
                      }
                      <button type="button" class="action-btn" data-hist-del="${rec.id}" title="Xóa lần thi này">✕</button>
                    </div>
                  </div>
                  ${weakTags ? `<div class="weak-lesson-pills"><span style="font-size:12px; color:var(--text-muted); font-weight:700;">Bài hay nhầm trong đề:</span> ${weakTags}</div>` : ""}
                  ${missedDetailHtml}
                </article>
              `;
            })
            .join("");

          bodyHtml = `
            <div class="mix-setup-wrap">
              <div class="hist-kpi-grid">
                <div class="hist-kpi-card is-accent">
                  <strong>${totalRuns}</strong>
                  <span>Tổng số đề đã thi</span>
                </div>
                <div class="hist-kpi-card">
                  <strong>${avgScore.toFixed(2)}</strong>
                  <span>Điểm trung bình (/10)</span>
                </div>
                <div class="hist-kpi-card is-good">
                  <strong>${bestScore.toFixed(2)}</strong>
                  <span>Điểm cao nhất (/10)</span>
                </div>
                <div class="hist-kpi-card is-wrong">
                  <strong>${sumWrong}</strong>
                  <span>Tổng lượt chọn sai</span>
                </div>
                <div class="hist-kpi-card is-blank">
                  <strong>${sumBlank}</strong>
                  <span>Tổng lượt quên (bỏ trống)</span>
                </div>
              </div>

              <div id="history-echarts-slot" data-mod-id="${mod.id}"></div>

              <section class="mix-section-card">
                <div class="mix-section-head">
                  <div>
                    <h2>🎯 Thống kê các bài học hay QUÊN &amp; hay SAI</h2>
                    <p>Sắp xếp từ bài có nhiều câu sai và bỏ trống nhất qua tất cả các lần thi thử để bạn tập trung ôn lại.</p>
                  </div>
                  <div class="mix-quick-bar">
                    ${
                      weakData.lessons.length > 0
                        ? `<button type="button" class="action-btn is-primary" id="hist-practice-weak-lessons-btn">
                             🎯 Chọn &amp; Trộn đề các bài hay sai/quên (${Math.min(8, weakData.lessons.length)} bài)
                           </button>`
                        : ""
                    }
                    ${
                      weakData.uniqueMissed.length > 0
                        ? `<button type="button" class="action-btn" id="hist-retry-missed-btn" style="border-color:#fca5a5; color:#b91c1c;">
                             🔁 Làm lại ngay ${weakData.uniqueMissed.length} câu từng sai &amp; quên
                           </button>`
                        : ""
                    }
                  </div>
                </div>
                <div class="weak-lessons-list">${weakListHtml}</div>
              </section>

              <section class="mix-section-card">
                <div class="mix-section-head">
                  <div>
                    <h2>📜 Lịch sử từng lần làm bài (${totalRuns} đề gần nhất)</h2>
                    <p>Bấm “Xem câu sai/quên” để rà soát lại chính xác câu bạn đã nhầm hoặc bỏ trống trong từng đề.</p>
                  </div>
                  <button type="button" class="action-btn" id="hist-clear-all-btn" style="color:#b91c1c;">🗑 Xóa toàn bộ lịch sử</button>
                </div>
                <div class="hist-attempt-list">${attemptsHtml}</div>
              </section>
            </div>
          `;
        }

        root.innerHTML = `${renderMixTopShell(mod, "history", heroStats, subtitle)}${bodyHtml}`;
        bindMixSubTabButtons(root, mod.id);

        const goMixBtn = document.getElementById("hist-go-mix-btn");
        if (goMixBtn) {
          goMixBtn.addEventListener("click", () => {
            mx.subTab = "mix";
            renderMixExamView(root, mod.id);
          });
        }
        const goLeakBtn = document.getElementById("hist-go-leak-btn");
        if (goLeakBtn) {
          goLeakBtn.addEventListener("click", () => {
            mx.subTab = "leak";
            renderMixExamView(root, mod.id);
          });
        }

        const weakLessonsBtn = document.getElementById("hist-practice-weak-lessons-btn");
        if (weakLessonsBtn) {
          weakLessonsBtn.addEventListener("click", () => {
            mx.selectedLessonIds.clear();
            weakData.lessons
              .slice(0, 8)
              .filter((x) => Boolean(getLessonById(x.lessonId)))
              .forEach((x) => mx.selectedLessonIds.add(x.lessonId));
            mx.subTab = "mix";
            mx.phase = "setup";
            showToast(`Đã tự động tick ${mx.selectedLessonIds.size} bài bạn hay sai/quên nhất!`);
            renderMixExamView(root, mod.id);
          });
        }

        const retryMissedBtn = document.getElementById("hist-retry-missed-btn");
        if (retryMissedBtn) {
          retryMissedBtn.addEventListener("click", () => {
            const fallbackLid = (mod.data.lessons[0] && mod.data.lessons[0].id) || "bai1";
            const retryItems = weakData.uniqueMissed
              .filter((mi) => Array.isArray(mi.opts) && mi.opts.length >= 2)
              .map((mi) => ({
                uid: mi.uid,
                lessonId: mi.lessonId || fallbackLid,
                lessonCode: mi.lessonCode || mi.lessonId || "Ôn tập",
                q: mi.q,
                opts: mi.opts,
                ans: mi.ans,
                source: mi.source || "Lịch sử sai & quên",
                exp: mi.exp || "",
                quote: mi.quote || "",
                ref: mi.ref || "",
                refLid: mi.lessonId || fallbackLid,
                tag: mi.tag || "core",
                diff: mi.diff || "hard",
                isLeak: Boolean(mi.isLeak)
              }));
            if (!retryItems.length) {
              showToast("Không có câu sai/quên nào để làm lại.");
              return;
            }
            shuffleInPlace(retryItems);
            mx.examKind = "retry_weak";
            mx.examTitle = `Ôn lại các câu hay sai & quên (${mod.name}) — ${retryItems.length} câu`;
            mx.items = retryItems;
            mx.answers = {};
            mx.expandedExplain = {};
            mx.reviewFilter = "all";
            mx.startedAt = Date.now();
            mx.elapsedSec = 0;
            mx.phase = "taking";
            showToast(`Bắt đầu làm lại ${retryItems.length} câu bạn từng sai hoặc bỏ trống!`);
            renderMixExamView(root, mod.id);
            window.scrollTo({ top: 0, behavior: "smooth" });
          });
        }

        root.querySelectorAll("[data-hist-toggle]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-hist-toggle");
            mx.expandedHistoryIds[id] = !mx.expandedHistoryIds[id];
            renderMixExamView(root, mod.id);
          });
        });

        root.querySelectorAll("[data-hist-del]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-hist-del");
            deleteMixHistoryRecord(id);
            showToast("Đã xóa 1 bản ghi khỏi lịch sử làm bài.");
            renderMixExamView(root, mod.id);
          });
        });

        const clearAllBtn = document.getElementById("hist-clear-all-btn");
        if (clearAllBtn) {
          clearAllBtn.addEventListener("click", () => {
            clearModuleMixHistory(mod.id);
            mx.expandedHistoryIds = {};
            showToast(`Đã xóa toàn bộ lịch sử làm bài của ${mod.fullName}.`);
            renderMixExamView(root, mod.id);
          });
        }
        return;
      }

      // ----------------------------------------------------------------------
      // Sub-tab 1: ⚙️ Trộn đề theo bài (30 câu Giữa HP / 60 câu Kết thúc HP)
      // ----------------------------------------------------------------------
      const allLessons = getSortedModuleLessons(mod.id);
      const selectedIds = mx.selectedLessonIds;
      const targetCount = mx.mode === "final" ? 60 : 30;
      const weakHist = computeWeakLessonHistoryStats(mod.id);
      const weakByLessonId = new Map(weakHist.lessons.map((w) => [w.lessonId, w]));

      let availTotal = 0;
      let availClin = 0;
      let availTheory = 0;
      let availHard = 0;
      selectedIds.forEach((lid) => {
        const qs = getLessonQuiz(lid);
        availTotal += qs.length;
        qs.forEach((it) => {
          if (it.tag === "case" || it.tag === "clinical") availClin++;
          else availTheory++;
          if (it.diff === "hard") availHard++;
        });
      });

      const actualCount = Math.min(targetCount, availTotal);
      const isShortPool = selectedIds.size > 0 && availTotal < targetCount;

      const groupsHtml = mod.data.folders
        .map((folder) => {
          const lessons = getLessonsInFolder(folder);
          const allChecked = lessons.length > 0 && lessons.every((l) => selectedIds.has(l.id));
          const checksHtml = lessons
            .map((l) => {
              const qs = getLessonQuiz(l.id);
              const clinCnt = qs.filter((x) => x.tag === "case" || x.tag === "clinical").length;
              const theoryCnt = qs.length - clinCnt;
              const hardCnt = qs.filter((x) => x.diff === "hard").length;
              const checked = selectedIds.has(l.id);
              const wk = weakByLessonId.get(l.id);
              const weakHint = wk
                ? ` • <span style="color:#b91c1c; font-weight:700;">⚠️ ${wk.wrong} sai / ${wk.blank} quên</span>`
                : "";
              return `
                <label class="mix-lesson-check ${checked ? "is-checked" : ""}" data-mix-lid="${l.id}">
                  <input type="checkbox" value="${l.id}" ${checked ? "checked" : ""} />
                  <div class="mix-lesson-check-body">
                    <span class="mix-lesson-check-title">${escapeHtml(l.code)}: ${escapeHtml(l.title)}</span>
                    <span class="mix-lesson-check-meta">📝 ${qs.length} câu • 📚 ${theoryCnt} lý thuyết • 🩺 ${clinCnt} lâm sàng • 🔥 ${hardCnt} khó${weakHint}</span>
                  </div>
                </label>
              `;
            })
            .join("");

          return `
            <div class="mix-folder-group">
              <div class="mix-folder-group-head">
                <div class="mix-folder-group-title">
                  <span class="mix-folder-dot" style="background:${folder.color};"></span>
                  <span>${escapeHtml(folder.name)} (${lessons.length} bài)</span>
                </div>
                <button type="button" class="mix-group-toggle-btn" data-toggle-group="${folder.id}">
                  ${allChecked ? "✕ Bỏ chọn phân môn" : "✓ Chọn cả phân môn"}
                </button>
              </div>
              <div class="mix-lesson-grid">${checksHtml}</div>
            </div>
          `;
        })
        .join("");

      const heroStats = `
        <div class="stat-chip">
          <strong id="mix-hero-selected">${selectedIds.size}/${allLessons.length}</strong>
          <span>Bài đã tick</span>
        </div>
        <div class="stat-chip">
          <strong id="mix-hero-target">${targetCount}</strong>
          <span>Số câu đề</span>
        </div>
        <div class="stat-chip">
          <strong id="mix-hero-avail">${availTotal}</strong>
          <span>Câu khả dụng</span>
        </div>
      `;
      const subtitle =
        "Tick chọn các bài học bạn muốn kiểm tra. Hệ thống tự động tuyển chọn cân bằng <strong>cả câu lý thuyết trọng tâm HAY NHẤT lẫn câu lâm sàng giá trị</strong>, chỉ mở đáp án sau khi xác nhận nộp bài và tự động lưu <strong>Lịch sử làm bài</strong>.";

      root.innerHTML = `
        ${renderMixTopShell(mod, "mix", heroStats, subtitle)}

        <div class="mix-setup-wrap">
          <section class="mix-section-card">
            <div class="mix-section-head">
              <div>
                <h2>1. Chọn chế độ &amp; độ khó đề thi</h2>
                <p>Mỗi đề kết hợp hài hòa giữa <strong>câu lý thuyết HAY NHẤT</strong> (cơ chế, phân biệt, bẫy thi, thông số) và <strong>câu lâm sàng</strong> theo đúng độ khó mục tiêu.</p>
              </div>
            </div>
            <div class="mix-mode-grid">
              <button type="button" class="mix-mode-card ${mx.mode === "midterm" ? "active" : ""}" data-mix-mode="midterm">
                <div class="mix-mode-top">
                  <span class="mix-mode-title">📘 Thi Giữa Học Phần (30 câu)</span>
                  <span class="mix-diff-badge is-medium">Độ khó: Dễ – Trung bình</span>
                </div>
                <p class="mix-mode-desc">Tuyển chọn 30 câu mức <strong>Dễ &amp; Trung bình</strong> nắm chắc kiến thức nền tảng và trọng tâm cốt lõi, phân bổ đều giữa các bài bạn đã tick. Phù hợp ôn thi giữa học phần.</p>
                <div class="mix-mode-meta">
                  <span>🎯 30 câu Dễ – Trung bình</span>
                  <span>•</span>
                  <span>🔒 Ẩn đáp án tới khi nộp</span>
                  <span>•</span>
                  <span>📊 Lưu lịch sử &amp; điểm /10</span>
                </div>
              </button>

              <button type="button" class="mix-mode-card is-hard ${mx.mode === "final" ? "active" : ""}" data-mix-mode="final">
                <div class="mix-mode-top">
                  <span class="mix-mode-title">🏆 Kết Thúc Học Phần (60 câu)</span>
                  <span class="mix-diff-badge is-hard">Độ khó: Trung bình – Khó</span>
                </div>
                <p class="mix-mode-desc">Chỉ chọn câu mức <strong>Trung bình &amp; Khó</strong>, ưu tiên tối đa các <strong>câu tuyển chọn hay nhất</strong> của từng bài (cơ chế chuyên sâu, ca bệnh lâm sàng, phân biệt GPB/CĐHA, dược lý, bẫy ngoại trừ).</p>
                <div class="mix-mode-meta">
                  <span>🔥 60 câu tuyển chọn cuối kỳ</span>
                  <span>•</span>
                  <span>🔒 Ẩn đáp án tới khi nộp</span>
                  <span>•</span>
                  <span>📊 Lưu lịch sử &amp; điểm /10</span>
                </div>
              </button>
            </div>
          </section>

          <section class="mix-section-card">
            <div class="mix-section-head">
              <div>
                <h2>2. Tick chọn các bài học muốn đưa vào đề</h2>
                <p>Bạn có thể chọn 1 bài, vài bài theo nhóm phân môn, các bài hay sai/quên trong lịch sử, hoặc toàn bộ ${allLessons.length} bài học.</p>
              </div>
              <div class="mix-quick-bar">
                <button type="button" class="action-btn is-primary" id="mix-select-all">✓ Chọn tất cả (${allLessons.length} bài)</button>
                <button type="button" class="action-btn" id="mix-select-midterm">${escapeHtml(mod.midtermLabel)}</button>
                <button type="button" class="action-btn" id="mix-select-second">${escapeHtml(mod.secondLabel)}</button>
                ${
                  weakHist.lessons.length > 0
                    ? `<button type="button" class="action-btn" id="mix-select-weak" style="border-color:#fca5a5; color:#b91c1c;">⚠️ Bài hay sai/quên (${weakHist.lessons.length})</button>`
                    : ""
                }
                <button type="button" class="action-btn" id="mix-clear-all">✕ Bỏ chọn hết</button>
              </div>
            </div>
            <div class="mix-groups-list">${groupsHtml}</div>
          </section>

          <div id="mix-json-dropzone-slot"></div>

          <div class="mix-launch-bar">
            <div class="mix-launch-summary">
              <strong id="mix-summary-main">
                ${
                  selectedIds.size === 0
                    ? "Chưa chọn bài học nào — hãy tick ít nhất 1 bài ở trên để tạo đề"
                    : `Đã chọn ${selectedIds.size} bài • Đề ${mx.mode === "final" ? "Kết thúc học phần (Khó)" : "Giữa học phần (Trung bình)"}: ${actualCount} câu`
                }
              </strong>
              <span id="mix-summary-sub" class="${isShortPool ? "mix-launch-warn" : ""}">
                ${
                  selectedIds.size === 0
                    ? `Gợi ý: Bấm “${mod.midtermLabel.replace(/^[^\s]+\s/, "")}” hoặc “Chọn tất cả (${allLessons.length} bài)” để bắt đầu nhanh.`
                    : isShortPool
                      ? `Lưu ý: Các bài đã tick có tổng ${availTotal} câu (ít hơn ${targetCount}), hệ thống sẽ lấy toàn bộ ${actualCount} câu hay nhất hiện có.`
                      : `Nguồn khả dụng: ${availTotal} câu (gồm ${availTheory} câu lý thuyết, ${availClin} câu lâm sàng & ${availHard} câu khó) — đáp án ẩn hoàn toàn tới khi nộp bài.`
                }
              </span>
            </div>
            <button type="button" class="mix-start-btn" id="mix-start-exam-btn" ${selectedIds.size === 0 ? "disabled" : ""}>
              🚀 Tạo đề ${actualCount || targetCount} câu &amp; Bắt đầu thi →
            </button>
          </div>
        </div>
      `;

      bindMixSubTabButtons(root, mod.id);

      root.querySelectorAll(".mix-mode-card[data-mix-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mx.mode = btn.getAttribute("data-mix-mode");
          renderMixExamView(root, mod.id);
        });
      });

      root.querySelectorAll('.mix-lesson-check input[type="checkbox"]').forEach((cb) => {
        cb.addEventListener("change", () => {
          const lid = cb.value;
          if (cb.checked) selectedIds.add(lid);
          else selectedIds.delete(lid);
          renderMixExamView(root, mod.id);
        });
      });

      root.querySelectorAll(".mix-group-toggle-btn[data-toggle-group]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const folder = getFolderById(btn.getAttribute("data-toggle-group"));
          if (!folder) return;
          const lessons = getLessonsInFolder(folder);
          const allChecked = lessons.every((l) => selectedIds.has(l.id));
          lessons.forEach((l) => {
            if (allChecked) selectedIds.delete(l.id);
            else selectedIds.add(l.id);
          });
          renderMixExamView(root, mod.id);
        });
      });

      document.getElementById("mix-select-all").addEventListener("click", () => {
        allLessons.forEach((l) => selectedIds.add(l.id));
        renderMixExamView(root, mod.id);
      });
      document.getElementById("mix-select-midterm").addEventListener("click", () => {
        selectedIds.clear();
        mod.midtermIds.forEach((id) => selectedIds.add(id));
        mx.mode = "midterm";
        renderMixExamView(root, mod.id);
      });
      document.getElementById("mix-select-second").addEventListener("click", () => {
        selectedIds.clear();
        mod.secondIds.forEach((id) => selectedIds.add(id));
        renderMixExamView(root, mod.id);
      });
      const selWeakBtn = document.getElementById("mix-select-weak");
      if (selWeakBtn) {
        selWeakBtn.addEventListener("click", () => {
          selectedIds.clear();
          weakHist.lessons
            .filter((x) => Boolean(getLessonById(x.lessonId)))
            .forEach((x) => selectedIds.add(x.lessonId));
          renderMixExamView(root, mod.id);
        });
      }
      document.getElementById("mix-clear-all").addEventListener("click", () => {
        selectedIds.clear();
        renderMixExamView(root, mod.id);
      });

      document.getElementById("mix-start-exam-btn").addEventListener("click", () => {
        if (selectedIds.size === 0) return;
        startMixExamRun(root, mod.id);
      });
      return;
    }

    // ========================================================================
    // Phase B ("taking" — Hidden Answers) & Phase C ("submitted" — Full Review)
    // Supports: Mix Exam (30/60), Leak Exam (30/60/All), and Retry Weak Exam
    // ========================================================================
    const isSubmitted = mx.phase === "submitted";
    const isLeakRun = mx.examKind === "leak";
    const isRetryWeakRun = mx.examKind === "retry_weak";
    const isFinalMode = !isLeakRun && !isRetryWeakRun && mx.mode === "final";

    const modeTitle =
      mx.examTitle ||
      (isFinalMode
        ? `Kết thúc học phần — ${mx.items.length} câu (Độ khó: Trung bình – Khó • Câu hay tuyển chọn)`
        : `Thi giữa học phần — ${mx.items.length} câu (Độ khó: Dễ – Trung bình)`);

    const pillLabel = isLeakRun
      ? `🔥 Đề Leak • ${mx.items.length} câu`
      : isRetryWeakRun
        ? `🔁 Ôn lại sai & quên • ${mx.items.length} câu`
        : isFinalMode
          ? "🏆 Cuối HP • Độ khó: Khó"
          : "📘 Giữa HP • Độ khó: Trung bình";

    const crumbCurrent = isLeakRun
      ? `Làm đề leak (${mx.items.length} câu)`
      : isRetryWeakRun
        ? `Làm lại câu sai & quên (${mx.items.length} câu)`
        : isFinalMode
          ? "Kết thúc học phần (60 câu)"
          : "Giữa học phần (30 câu)";

    const stats = computeQuizStats(mx.items, mx.answers);
    const letters = ["A", "B", "C", "D", "E"];

    if (!isSubmitted) {
      stopMixTimer();
      mixTimerInterval = setInterval(() => {
        const el = document.getElementById("mix-live-timer");
        if (!el) {
          stopMixTimer();
          return;
        }
        mx.elapsedSec = Math.floor((Date.now() - mx.startedAt) / 1000);
        el.textContent = `⏱ ${formatDuration(mx.elapsedSec)}`;
      }, 1000);
    } else {
      stopMixTimer();
    }

    const visibleItems = mx.items
      .map((item, idx) => ({ item, num: idx + 1 }))
      .filter(({ item }) => {
        if (!isSubmitted) return true;
        const picked = mx.answers[item.uid];
        const isRight = picked !== undefined && picked === item.ans;
        if (mx.reviewFilter === "wrong") return !isRight;
        if (mx.reviewFilter === "correct") return isRight;
        return true;
      });

    const navButtonsHtml = mx.items
      .map((item, idx) => {
        const picked = mx.answers[item.uid];
        let cls = "";
        if (!isSubmitted) {
          if (picked !== undefined) cls = "is-picked";
        } else if (picked === undefined) {
          cls = "is-blank";
        } else if (picked === item.ans) {
          cls = "is-right";
        } else {
          cls = "is-wrong";
        }
        return `<button type="button" class="mix-nav-btn ${cls}" data-mix-jump="${item.uid}" title="Câu ${idx + 1}">${idx + 1}</button>`;
      })
      .join("");

    const cardsHtml = visibleItems.length
      ? visibleItems
          .map(({ item, num }) => {
            const picked = mx.answers[item.uid];
            const isPicked = picked !== undefined;
            const isRight = isSubmitted && isPicked && picked === item.ans;
            const isWrong = isSubmitted && isPicked && picked !== item.ans;
            const isBlank = isSubmitted && !isPicked;

            let cardCls = "";
            if (!isSubmitted && isPicked) cardCls = "is-picked";
            else if (isRight) cardCls = "is-correct";
            else if (isWrong) cardCls = "is-wrong";
            else if (isBlank) cardCls = "is-blank-review";

            const typeBadge = item.isLeak
              ? `<span class="q-leak-badge">🔥 Đề Leak</span>`
              : item.tag === "case"
                ? `<span class="q-clin-badge is-case">🩺 Ca lâm sàng</span>`
                : item.tag === "clinical"
                  ? `<span class="q-clin-badge is-clinical">⭐ Lâm sàng</span>`
                  : `<span class="q-theory-badge">📚 Lý thuyết hay</span>`;

            const diffBadge =
              item.diff === "hard"
                ? `<span class="q-diff-tag is-hard">🔥 Khó</span>`
                : item.diff === "medium"
                  ? `<span class="q-diff-tag is-medium">📘 Trung bình</span>`
                  : "";

            const optsHtml = item.opts
              .map((optText, oi) => {
                let optCls = "";
                if (!isSubmitted) {
                  if (isPicked && oi === picked) optCls = "opt-selected";
                } else {
                  if (oi === item.ans) optCls = "opt-correct";
                  else if (isWrong && oi === picked) optCls = "opt-wrong";
                }
                return `
                  <button
                    type="button"
                    class="q-option-btn ${optCls}"
                    data-mix-uid="${item.uid}"
                    data-mix-opt="${oi}"
                    ${isSubmitted ? "disabled" : ""}
                  >
                    <span class="q-opt-letter">${letters[oi] || oi + 1}</span>
                    <span>${escapeHtml(optText)}</span>
                  </button>
                `;
              })
              .join("");

            let explainSlotHtml = "";
            if (isSubmitted) {
              const showExp = isWrong || isBlank || Boolean(mx.expandedExplain[item.uid]);
              if (showExp) {
                if (isBlank) {
                  const correctLetter = letters[item.ans] || String(item.ans + 1);
                  const correctText = item.opts[item.ans] || "";
                  explainSlotHtml = `
                    <div class="q-explain-box is-wrong-exp">
                      <div class="q-explain-head">
                        <span class="q-explain-title">○ Quên / Bỏ trống chưa chọn — Đáp án đúng là ${correctLetter}</span>
                      </div>
                      <p class="q-explain-text">Đáp án chính xác là <strong>${correctLetter}. ${escapeHtml(correctText)}</strong>. ${escapeHtml(item.exp)}</p>
                      <div class="q-book-quote">
                        <div class="q-book-ref">
                          <span>📚 Trích dẫn sách: ${escapeHtml(item.ref || `Giáo trình ${mod.fullName}`)}</span>
                          <a href="#lesson/${escapeHtml(item.refLid || item.lessonId)}/summary" class="q-open-book-link">📖 Xem bài giảng gốc →</a>
                        </div>
                        <blockquote>“${escapeHtml(item.quote || "Tham khảo nội dung chi tiết trong bài giảng tương ứng.")}”</blockquote>
                      </div>
                    </div>
                  `;
                } else {
                  explainSlotHtml = renderExplanationBox(item, picked, isWrong, false);
                }
              } else {
                explainSlotHtml = `
                  <div class="q-explain-toggle-row">
                    <button type="button" class="q-explain-toggle-btn" data-mix-toggle-exp="${item.uid}">
                      💡 Xem giải thích &amp; trích dẫn sách
                    </button>
                  </div>
                `;
              }
            }

            return `
              <article class="q-card ${cardCls}" data-mix-card="${item.uid}">
                <div class="q-card-head">
                  <div class="q-card-badges" style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span class="q-number-badge">Câu ${num}</span>
                    ${typeBadge}
                    ${diffBadge}
                    <span class="q-source-tag" style="color:var(--brand-purple); font-weight:700;">${escapeHtml(item.lessonCode)}</span>
                    ${isBlank ? `<span class="retry-pill-badge">○ Quên / Bỏ trống</span>` : ""}
                  </div>
                  <span class="q-source-tag">${isSubmitted ? `Nguồn: ${escapeHtml(item.source)}` : "🔒 Đáp án đang ẩn"}</span>
                </div>
                <div class="q-text">${escapeHtml(item.q)}</div>
                ${renderQuestionImagesHtml(item.imgs)}
                <div class="q-options">${optsHtml}</div>
                <div class="q-explain-slot" data-mix-exp-slot="${item.uid}">${explainSlotHtml}</div>
              </article>
            `;
          })
          .join("")
      : `<div class="empty-state">Không có câu hỏi nào trong bộ lọc này.</div>`;

    const gradeAfterSubmit = isSubmitted ? getGradeInfo(stats.score10Total) : null;
    const submittedBannerHtml = isSubmitted
      ? `
        <div class="quiz-finish-banner">
          <div class="quiz-finish-banner-left">
            <div class="quiz-finish-mini-score" style="background:${gradeAfterSubmit.color};">
              <strong>${stats.score10Total.toFixed(2)}</strong>
              <span>/ 10 điểm</span>
            </div>
            <div class="quiz-finish-banner-text">
              <h4>${gradeAfterSubmit.emoji} Kết quả: ${gradeAfterSubmit.label} • ⏱ ${formatDuration(mx.elapsedSec)}</h4>
              <p>Đúng <strong>${stats.correct}/${stats.total}</strong> câu • Sai <strong>${stats.wrong}</strong>${stats.unanswered > 0 ? ` • Quên/bỏ trống <strong>${stats.unanswered}</strong>` : ""} • Đã tự động lưu vào <strong>Lịch sử làm bài</strong>.</p>
            </div>
          </div>
          <div class="quiz-finish-banner-actions">
            <button type="button" class="action-btn is-primary" id="mix-reopen-score-btn">📊 Bảng điểm (/10)</button>
            <button type="button" class="action-btn" id="mix-goto-history-btn">📜 Lịch sử &amp; thống kê</button>
            <button type="button" class="action-btn" id="mix-reshuffle-new-btn">🔄 Trộn đề mới</button>
            <button type="button" class="action-btn" id="mix-back-setup-btn2">⚙️ Thiết lập</button>
          </div>
        </div>
      `
      : "";

    const reviewFiltersHtml = isSubmitted
      ? `
        <div class="quiz-subfilters">
          <button type="button" class="chip-filter ${mx.reviewFilter === "all" ? "active" : ""}" data-mix-rfilter="all">
            Tất cả (${stats.total})
          </button>
          <button type="button" class="chip-filter ${mx.reviewFilter === "wrong" ? "active" : ""}" data-mix-rfilter="wrong">
            ❌ Sai &amp; quên (${stats.wrong + stats.unanswered})
          </button>
          <button type="button" class="chip-filter ${mx.reviewFilter === "correct" ? "active" : ""}" data-mix-rfilter="correct">
            ✓ Câu đúng (${stats.correct})
          </button>
        </div>
      `
      : "";

    const navScopeLabel = isLeakRun
      ? `${mx.items.length} câu Đề Leak từ ${mx.leakSelectedTopics.size} phân môn`
      : isRetryWeakRun
        ? `${mx.items.length} câu sai & quên từ Lịch sử`
        : `${mx.items.length} câu từ ${mx.selectedLessonIds.size} bài đã chọn`;

    root.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#home">Trang chủ</a>
        <span class="breadcrumb-sep">/</span>
        <a href="${mod.hash}">${escapeHtml(mod.name)}</a>
        <span class="breadcrumb-sep">/</span>
        <a href="${mod.mixHash}" id="mix-bc-setup">Trộn đề thi thử</a>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">${escapeHtml(crumbCurrent)}</span>
      </nav>

      <div class="quiz-workspace">
        <div class="quiz-stats-bar">
          <div class="quiz-metrics">
            <span class="metric-pill accent">${escapeHtml(pillLabel)}</span>
            <span class="metric-pill" id="mix-progress-pill">
              ${isSubmitted ? `✓ Đúng: ${stats.correct}/${stats.total}` : `Đã chọn: ${stats.answered}/${stats.total}`}
            </span>
            ${isSubmitted ? `<span class="metric-pill score10">🏆 ${stats.score10Total.toFixed(2)}/10</span>` : ""}
            <span class="metric-pill" id="mix-live-timer">⏱ ${formatDuration(mx.elapsedSec)}</span>
          </div>

          <div class="quiz-controls">
            ${
              !isSubmitted
                ? `
                  <button type="button" class="action-btn ${state.autoScroll ? "is-primary" : ""}" id="mix-autoscroll-btn">
                    ${state.autoScroll ? "⬇ Tự cuộn: Bật" : "⬇ Tự cuộn: Tắt"}
                  </button>
                  <button type="button" class="action-btn" id="mix-back-setup-btn">⚙️ Quay lại thiết lập</button>
                  <button type="button" class="mix-submit-btn" id="mix-submit-top-btn">✅ Xác nhận nộp bài</button>
                `
                : `
                  <button type="button" class="action-btn is-primary" id="mix-score-top-btn">📊 Bảng điểm (/10)</button>
                  <button type="button" class="action-btn" id="mix-history-top-btn">📜 Lịch sử</button>
                  <button type="button" class="action-btn" id="mix-new-top-btn">🔄 Đề mới</button>
                  <button type="button" class="action-btn" id="mix-back-setup-btn">⚙️ Thiết lập</button>
                `
            }
          </div>
        </div>

        ${
          !isSubmitted
            ? `<div class="mix-exam-notice">
                 <span>🔒</span>
                 <span><strong>Chế độ thi thử nghiêm túc:</strong> Đáp án đúng/sai và giải thích sách đang được ẩn hoàn toàn. Bạn có thể chọn và thay đổi phương án thoải mái trước khi bấm <strong>“Xác nhận nộp bài”</strong>.</span>
               </div>`
            : submittedBannerHtml
        }

        <div class="mix-nav-panel">
          <div class="mix-nav-head">
            <span>📋 Phiếu trả lời nhanh (${escapeHtml(navScopeLabel)})</span>
            <span>${isSubmitted ? "🟢 Đúng • 🔴 Sai • ⚪ Quên/bỏ trống" : "🟣 Đã chọn • ⚪ Chưa chọn — bấm số câu để nhảy nhanh"}</span>
          </div>
          <div class="mix-nav-grid" id="mix-nav-grid">${navButtonsHtml}</div>
        </div>

        ${reviewFiltersHtml}

        <div class="quiz-list" id="mix-quiz-list">${cardsHtml}</div>

        ${
          !isSubmitted
            ? `
              <div class="mix-submit-footer">
                <div>
                  <strong id="mix-footer-progress">Tiến độ bài thi: đã chọn ${stats.answered} / ${stats.total} câu</strong>
                  <span>Chỉ khi bạn bấm xác nhận nộp bài, hệ thống mới mở đáp án, hiện giải thích trích dẫn sách, chấm điểm thang 10 và lưu Lịch sử làm bài.</span>
                </div>
                <button type="button" class="mix-submit-btn" id="mix-submit-bottom-btn">✅ Xác nhận hoàn thành &amp; Xem đáp án</button>
              </div>
            `
            : ""
        }
      </div>
    `;

    const goBackSetup = () => {
      stopMixTimer();
      mx.phase = "setup";
      if (isLeakRun) mx.subTab = "leak";
      else if (isRetryWeakRun) mx.subTab = "history";
      else mx.subTab = "mix";
      renderMixExamView(root, mod.id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const goHistoryTab = () => {
      stopMixTimer();
      mx.phase = "setup";
      mx.subTab = "history";
      renderMixExamView(root, mod.id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const startFreshSameMode = () => {
      if (isLeakRun) startLeakExamRun(root, mod.id);
      else if (isRetryWeakRun) goHistoryTab();
      else startMixExamRun(root, mod.id);
    };

    const bcSetup = document.getElementById("mix-bc-setup");
    if (bcSetup) {
      bcSetup.addEventListener("click", (e) => {
        e.preventDefault();
        goBackSetup();
      });
    }
    const backBtn = document.getElementById("mix-back-setup-btn");
    if (backBtn) backBtn.addEventListener("click", goBackSetup);
    const backBtn2 = document.getElementById("mix-back-setup-btn2");
    if (backBtn2) backBtn2.addEventListener("click", goBackSetup);

    root.querySelectorAll(".mix-nav-btn[data-mix-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.getAttribute("data-mix-jump");
        const target = root.querySelector(`.q-card[data-mix-card="${uid}"]`);
        if (target) {
          const topbar = document.querySelector(".topbar");
          const offset = (topbar ? topbar.offsetHeight : 70) + 16;
          const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
          window.scrollTo({ top: y, behavior: "smooth" });
          target.classList.add("is-next-focus");
          setTimeout(() => target.classList.remove("is-next-focus"), 900);
        } else if (isSubmitted && mx.reviewFilter !== "all") {
          mx.reviewFilter = "all";
          renderMixExamView(root, mod.id);
          setTimeout(() => {
            const t2 = root.querySelector(`.q-card[data-mix-card="${uid}"]`);
            if (t2) t2.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 30);
        }
      });
    });

    if (!isSubmitted) {
      const asBtn = document.getElementById("mix-autoscroll-btn");
      if (asBtn) {
        asBtn.addEventListener("click", () => {
          state.autoScroll = !state.autoScroll;
          try {
            localStorage.setItem(STORAGE_AUTOSCROLL_KEY, JSON.stringify(state.autoScroll));
          } catch {
            // Ignore storage issues
          }
          scheduleCloudPush();
          asBtn.classList.toggle("is-primary", state.autoScroll);
          asBtn.textContent = state.autoScroll ? "⬇ Tự cuộn: Bật" : "⬇ Tự cuộn: Tắt";
        });
      }

      root.querySelectorAll(".q-option-btn[data-mix-uid]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const uid = btn.getAttribute("data-mix-uid");
          const optIdx = parseInt(btn.getAttribute("data-mix-opt"), 10);
          mx.answers[uid] = optIdx;

          const card = root.querySelector(`.q-card[data-mix-card="${uid}"]`);
          if (card) {
            card.classList.add("is-picked");
            card.querySelectorAll(".q-option-btn").forEach((ob) => {
              const oi = parseInt(ob.getAttribute("data-mix-opt"), 10);
              ob.classList.toggle("opt-selected", oi === optIdx);
            });
          }

          const navBtn = root.querySelector(`.mix-nav-btn[data-mix-jump="${uid}"]`);
          if (navBtn) navBtn.classList.add("is-picked");

          const ansCount = Object.keys(mx.answers).length;
          const progPill = document.getElementById("mix-progress-pill");
          if (progPill) progPill.textContent = `Đã chọn: ${ansCount}/${mx.items.length}`;
          const footProg = document.getElementById("mix-footer-progress");
          if (footProg) footProg.textContent = `Tiến độ bài thi: đã chọn ${ansCount} / ${mx.items.length} câu`;

          if (state.autoScroll && card) {
            if (window.__faQuizAutoScrollTimer) clearTimeout(window.__faQuizAutoScrollTimer);
            const nextCard =
              card.nextElementSibling && card.nextElementSibling.classList.contains("q-card")
                ? card.nextElementSibling
                : null;
            const submitFooter = root.querySelector(".mix-submit-footer");
            window.__faQuizAutoScrollTimer = setTimeout(() => {
              const topbar = document.querySelector(".topbar");
              const offset = (topbar ? topbar.offsetHeight : 70) + 16;
              const target = nextCard || submitFooter;
              if (target) {
                const y = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
                window.scrollTo({ top: y, behavior: "smooth" });
              }
              if (nextCard) {
                root.querySelectorAll(".q-card.is-next-focus").forEach((el) => el.classList.remove("is-next-focus"));
                nextCard.classList.add("is-next-focus");
                setTimeout(() => nextCard.classList.remove("is-next-focus"), 900);
              }
            }, 240);
          }
        });
      });

      const requestSubmitConfirm = () => {
        const curAns = Object.keys(mx.answers).length;
        const blankCnt = mx.items.length - curAns;
        openMixConfirmModal(curAns, mx.items.length, blankCnt, () => {
          finalizeMixExamSubmission(root, mod.id, modeTitle);
        });
      };

      const subTop = document.getElementById("mix-submit-top-btn");
      const subBot = document.getElementById("mix-submit-bottom-btn");
      if (subTop) subTop.addEventListener("click", requestSubmitConfirm);
      if (subBot) subBot.addEventListener("click", requestSubmitConfirm);
    } else {
      const openMixScore = () => {
        const st = computeQuizStats(mx.items, mx.answers);
        openQuizResultModal(modeTitle, st, {
          isMock: true,
          canNewMock: !isRetryWeakRun,
          elapsedSec: mx.elapsedSec,
          newMockLabel: isLeakRun ? "🔥 Trộn đề Leak mới" : "🔄 Trộn đề mới",
          secondaryBtnLabel: "📜 Xem Lịch sử làm bài",
          onReviewWrong: () => {
            mx.reviewFilter = "wrong";
            renderMixExamView(root, mod.id);
          },
          onNewMock: startFreshSameMode,
          onSecondary: goHistoryTab
        });
      };

      const reopen1 = document.getElementById("mix-reopen-score-btn");
      const reopen2 = document.getElementById("mix-score-top-btn");
      if (reopen1) reopen1.addEventListener("click", openMixScore);
      if (reopen2) reopen2.addEventListener("click", openMixScore);

      const histBtn1 = document.getElementById("mix-goto-history-btn");
      const histBtn2 = document.getElementById("mix-history-top-btn");
      if (histBtn1) histBtn1.addEventListener("click", goHistoryTab);
      if (histBtn2) histBtn2.addEventListener("click", goHistoryTab);

      const new1 = document.getElementById("mix-reshuffle-new-btn");
      const new2 = document.getElementById("mix-new-top-btn");
      if (new1) new1.addEventListener("click", startFreshSameMode);
      if (new2) new2.addEventListener("click", startFreshSameMode);

      root.querySelectorAll(".chip-filter[data-mix-rfilter]").forEach((chip) => {
        chip.addEventListener("click", () => {
          mx.reviewFilter = chip.getAttribute("data-mix-rfilter");
          renderMixExamView(root, mod.id);
        });
      });

      function bindMixExpToggle(slotEl, uid) {
        const tBtn = slotEl.querySelector(".q-explain-toggle-btn[data-mix-toggle-exp]");
        if (!tBtn) return;
        tBtn.addEventListener("click", () => {
          mx.expandedExplain[uid] = !mx.expandedExplain[uid];
          const item = mx.items.find((x) => x.uid === uid);
          if (!item) return;
          if (mx.expandedExplain[uid]) {
            slotEl.innerHTML = renderExplanationBox(item, mx.answers[uid], false, false);
          } else {
            slotEl.innerHTML = `
              <div class="q-explain-toggle-row">
                <button type="button" class="q-explain-toggle-btn" data-mix-toggle-exp="${uid}">
                  💡 Xem giải thích &amp; trích dẫn sách
                </button>
              </div>
            `;
            bindMixExpToggle(slotEl, uid);
          }
        });
      }
      root.querySelectorAll(".q-explain-slot[data-mix-exp-slot]").forEach((slotEl) => {
        bindMixExpToggle(slotEl, slotEl.getAttribute("data-mix-exp-slot"));
      });
    }
  }

  function startMixExamRun(root, modId) {
    const mod = getModule(modId || "hohap");
    const mx = state.mixExamByModule[mod.id];
    const picked = buildMixExamQuestions(mx.selectedLessonIds, mx.mode, mx.recentUids);
    if (!picked.length) {
      showToast("Không có câu hỏi nào trong các bài đã chọn.");
      return;
    }
    mx.examKind = "mix";
    mx.examTitle =
      mx.mode === "final"
        ? `Kết thúc học phần ${mod.name} — ${picked.length} câu (Độ khó: Trung bình – Khó • Câu hay tuyển chọn)`
        : `Thi giữa học phần ${mod.name} — ${picked.length} câu (Độ khó: Dễ – Trung bình)`;
    mx.items = picked;
    mx.answers = {};
    mx.expandedExplain = {};
    mx.reviewFilter = "all";
    mx.startedAt = Date.now();
    mx.elapsedSec = 0;
    mx.phase = "taking";
    const clinCnt = picked.filter((x) => x.tag === "case" || x.tag === "clinical").length;
    const theoryCnt = picked.length - clinCnt;
    const hardCnt = picked.filter((x) => x.diff === "hard").length;
    showToast(
      mx.mode === "final"
        ? `Đã tạo đề Cuối HP (${picked.length} câu: ${theoryCnt} lý thuyết hay, ${clinCnt} lâm sàng, ${hardCnt} khó)!`
        : `Đã tạo đề Giữa HP (${picked.length} câu: ${theoryCnt} lý thuyết hay, ${clinCnt} lâm sàng)!`
    );
    renderMixExamView(root, mod.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startLeakExamRun(root, modId) {
    const mod = getModule(modId || "hohap");
    const mx = state.mixExamByModule[mod.id];
    ensureLeakTopicsInitialized(mod.id);
    const picked = buildLeakExamQuestions(mod.id, mx.leakSelectedTopics, mx.leakCount, mx.recentLeakUids);
    if (!picked.length) {
      showToast("Chưa có câu hỏi Đề Leak nào trong các phân môn đã chọn.");
      return;
    }
    mx.examKind = "leak";
    mx.examTitle =
      mx.leakCount === 0
        ? `Đề Leak tổng hợp ${mod.name} — Toàn bộ ${picked.length} câu`
        : `Thi thử Đề Leak ${mod.name} — ${picked.length} câu (${mx.leakSelectedTopics.size} phân môn)`;
    mx.items = picked;
    mx.answers = {};
    mx.expandedExplain = {};
    mx.reviewFilter = "all";
    mx.startedAt = Date.now();
    mx.elapsedSec = 0;
    mx.phase = "taking";
    showToast(`Bắt đầu Thi thử Đề Leak (${picked.length} câu, ẩn đáp án tới khi nộp)!`);
    renderMixExamView(root, mod.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function finalizeMixExamSubmission(root, modId, modeTitle) {
    const mod = getModule(modId || "hohap");
    const mx = state.mixExamByModule[mod.id];
    stopMixTimer();
    mx.elapsedSec = Math.floor((Date.now() - mx.startedAt) / 1000);
    mx.phase = "submitted";
    mx.reviewFilter = "all";

    const lessonStatsMap = new Map();
    const missedItems = [];

    mx.items.forEach((it) => {
      const picked = mx.answers[it.uid];
      const isBlank = picked === undefined;
      const isRight = !isBlank && picked === it.ans;
      const isWrong = !isBlank && picked !== it.ans;

      if (isWrong) {
        recordWrongAnswer(it.uid, picked);
      }

      const lid = it.lessonId || "other";
      const lObj = getLessonById(lid);
      const label = lObj ? `${lObj.code}: ${lObj.title}` : it.lessonCode || lid;
      const code = lObj ? lObj.code : it.lessonCode || lid;
      if (!lessonStatsMap.has(lid)) {
        lessonStatsMap.set(lid, { lessonId: lid, code, label, total: 0, correct: 0, wrong: 0, blank: 0 });
      }
      const ls = lessonStatsMap.get(lid);
      ls.total++;
      if (isRight) ls.correct++;
      else if (isBlank) ls.blank++;
      else ls.wrong++;

      if (!isRight) {
        missedItems.push({
          uid: it.uid,
          lessonId: lid,
          lessonCode: code,
          q: it.q,
          opts: it.opts,
          ans: it.ans,
          picked: isBlank ? undefined : picked,
          isBlank,
          exp: it.exp || "",
          ref: it.ref || "",
          quote: it.quote || "",
          source: it.source || "",
          tag: it.tag || "core",
          diff: it.diff || "medium",
          isLeak: Boolean(it.isLeak)
        });
      }
    });

    const st = computeQuizStats(mx.items, mx.answers);

    // Persist attempt record into dedicated Per-Module Mix Exam History
    addMixHistoryRecord({
      id: `mh_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      moduleId: mod.id,
      timestamp: Date.now(),
      examKind: mx.examKind || "mix",
      mode: mx.examKind === "leak" ? `leak_${mx.leakCount}` : mx.examKind === "retry_weak" ? "retry_weak" : mx.mode,
      modeLabel: modeTitle,
      total: st.total,
      answered: st.answered,
      correct: st.correct,
      wrong: st.wrong,
      blank: st.unanswered,
      score10: Number(st.score10Total.toFixed(2)),
      elapsedSec: mx.elapsedSec,
      lessonStats: [...lessonStatsMap.values()],
      missedItems
    });

    renderMixExamView(root, mod.id);
    window.scrollTo({ top: 0, behavior: "smooth" });

    openQuizResultModal(modeTitle, st, {
      isMock: true,
      canNewMock: mx.examKind !== "retry_weak",
      elapsedSec: mx.elapsedSec,
      newMockLabel: mx.examKind === "leak" ? "🔥 Trộn đề Leak mới" : "🔄 Trộn đề mới",
      secondaryBtnLabel: "📜 Xem Lịch sử làm bài",
      onReviewWrong: () => {
        mx.reviewFilter = "wrong";
        renderMixExamView(root, mod.id);
      },
      onNewMock: () => {
        if (mx.examKind === "leak") startLeakExamRun(root, mod.id);
        else startMixExamRun(root, mod.id);
      },
      onSecondary: () => {
        mx.phase = "setup";
        mx.subTab = "history";
        renderMixExamView(root, mod.id);
      }
    });
  }

  function renderExamSet(root, setId, subTab) {
    const clinMod = MODULE_ORDER.map((id) => MODULES[id]).find((m) => m.clinicalExamId === setId);
    if (clinMod) {
      const mod = clinMod;
      const allQs = getAllLessonQuiz(mod.id);
      const wrongMod = getWrongQuestionsForModule(mod.id);
      const totalLessons = mod.data.lessons.length;
      const mockSize = Math.min(40, allQs.length);
      root.innerHTML = `
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#home">Trang chủ</a>
          <span class="breadcrumb-sep">/</span>
          <a href="${mod.hash}">${escapeHtml(mod.name)}</a>
          <span class="breadcrumb-sep">/</span>
          <a href="${mod.hash}/exams">Đề ôn tập</a>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">Đề Lâm sàng tổng hợp</span>
        </nav>

        <section class="module-hero" style="background: linear-gradient(135deg, #4f46e5 0%, #6d28d9 52%, #0f766e 100%);">
          <div class="module-hero-left">
            <div class="module-hero-icon" aria-hidden="true">${ICONS[mod.icon] || ICONS.lungs}</div>
            <div>
              <span class="module-eyebrow">ĐỀ CHỌN LỌC LÂM SÀNG • TOÀN ${escapeHtml(mod.fullName.toUpperCase())}</span>
              <h1>Thi thử Lâm sàng Tổng hợp ${escapeHtml(mod.name)} (${mockSize} câu hay nhất)</h1>
              <p>Tự động tuyển chọn cân bằng từ tất cả ${totalLessons} bài học những ca lâm sàng, xét nghiệm, CĐHA, xử trí thuốc và cơ chế trọng tâm nhất. Chấm điểm ngay trên thang 10 khi làm xong.</p>
            </div>
          </div>
          <div class="module-hero-stats">
            <div class="stat-chip">
              <strong>${mockSize}</strong>
              <span>Câu chọn lọc</span>
            </div>
            <div class="stat-chip">
              <strong>${totalLessons}</strong>
              <span>Bài bao phủ</span>
            </div>
            <div class="stat-chip">
              <strong id="exam-hero-wrong">${wrongMod.length}</strong>
              <span>Câu sai toàn môn</span>
            </div>
          </div>
        </section>

        <div class="hohap-toolbar">
          <div class="segmented-control">
            <button type="button" class="seg-btn active">🩺 Đề lâm sàng tổng hợp</button>
          </div>
          <a href="${mod.hash}/exams" class="action-btn">← Danh sách đề ôn tập</a>
        </div>

        <div id="exam-body-slot"></div>
      `;

      const slot = document.getElementById("exam-body-slot");
      renderQuizWorkspace(slot, {
        scopeKey: `exam:${setId}`,
        title: `Thi thử Lâm sàng Tổng hợp ${mod.name}`,
        questions: allQs,
        lessonFilters: null,
        isRetry: false,
        defaultMockCount: mockSize,
        onWrongBankChange: () => {
          const heroW = document.getElementById("exam-hero-wrong");
          if (heroW) heroW.textContent = String(getWrongQuestionsForModule(mod.id).length);
        }
      });
      return;
    }

    const st = getReviewSetById(setId);
    if (!st) {
      navigate("#hohap/exams");
      return;
    }
    const questions = getReviewSetQuiz(setId);
    const wrongList = getWrongQuestionsForReviewSet(setId);
    const isRetryTab = subTab === "retry";

    root.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#home">Trang chủ</a>
        <span class="breadcrumb-sep">/</span>
        <a href="#hohap">Hô Hấp</a>
        <span class="breadcrumb-sep">/</span>
        <a href="#hohap/exams">Đề ôn tập</a>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">${escapeHtml(st.title)}</span>
      </nav>

      <section class="module-hero" style="background: linear-gradient(135deg, #4338ca 0%, #273253 100%);">
        <div class="module-hero-left">
          <div class="module-hero-icon" aria-hidden="true">${ICONS.lungs}</div>
          <div>
            <span class="module-eyebrow">${escapeHtml(st.group)} • Y DƯỢC THÁI BÌNH</span>
            <h1>${escapeHtml(st.title)}</h1>
            <p>Đầy đủ ${questions.length} câu hỏi, hỗ trợ tạo đề ngẫu nhiên ưu tiên câu hay &amp; lâm sàng, khóa đáp án chống sửa, tự cuộn xuống câu tiếp theo và chấm điểm thang 10 khi làm xong.</p>
          </div>
        </div>
        <div class="module-hero-stats">
          <div class="stat-chip">
            <strong>${questions.length}</strong>
            <span>Câu hỏi</span>
          </div>
          <div class="stat-chip">
            <strong id="exam-hero-wrong">${wrongList.length}</strong>
            <span>Câu sai</span>
          </div>
        </div>
      </section>

      <div class="hohap-toolbar">
        <div class="segmented-control" role="tablist">
          <button type="button" class="seg-btn ${!isRetryTab ? "active" : ""}" id="exam-tab-quiz">
            📝 Làm bài (${questions.length})
          </button>
          <button type="button" class="seg-btn is-retry-tab ${isRetryTab ? "active" : ""}" id="exam-tab-retry">
            🔁 Làm lại câu sai (${wrongList.length})
          </button>
        </div>
        <a href="#hohap/exams" class="action-btn">← Danh sách đề ôn tập</a>
      </div>

      <div id="exam-body-slot"></div>
    `;

    document.getElementById("exam-tab-quiz").addEventListener("click", () => navigate(`#exam/${setId}/quiz`));
    document.getElementById("exam-tab-retry").addEventListener("click", () => navigate(`#exam/${setId}/retry`));

    const slot = document.getElementById("exam-body-slot");
    const syncExamWrong = () => {
      const cnt = getWrongQuestionsForReviewSet(setId).length;
      const heroW = document.getElementById("exam-hero-wrong");
      const tabR = document.getElementById("exam-tab-retry");
      if (heroW) heroW.textContent = String(cnt);
      if (tabR) tabR.textContent = `🔁 Làm lại câu sai (${cnt})`;
    };

    if (isRetryTab) {
      renderRetryWorkspace(slot, {
        scopeKey: `retry:exam:${setId}`,
        scopeTitle: st.title,
        getFreshWrong: () => getWrongQuestionsForReviewSet(setId),
        fallbackQuizHash: `#exam/${setId}/quiz`,
        lessonFilters: []
      });
    } else {
      renderQuizWorkspace(slot, {
        scopeKey: `exam:${setId}`,
        title: st.title,
        questions,
        lessonFilters: [],
        isRetry: false,
        onWrongBankChange: syncExamWrong
      });
    }
  }

  function renderFolder(root, folderId) {
    const folder = getFolderById(folderId);
    if (!folder) {
      navigate("#home");
      return;
    }

    const mod = getFolderModule(folder.id);
    const lessons = getLessonsInFolder(folder);
    const folderQuiz = getFolderQuiz(folder);
    const folderWrong = getWrongQuestionsForFolder(folder);
    const doneCount = lessons.filter((l) => state.completed.has(l.id)).length;

    root.innerHTML = `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#home">Trang chủ</a>
        <span class="breadcrumb-sep">/</span>
        <a href="${mod.hash}">${escapeHtml(mod.name)}</a>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">${folder.name}</span>
      </nav>

      <section class="module-hero" style="background: linear-gradient(135deg, ${folder.color} 0%, #273253 100%);">
        <div class="module-hero-left">
          <div class="module-hero-icon" aria-hidden="true">${ICONS[folder.icon] || ICONS[mod.icon] || ICONS.lungs}</div>
          <div>
            <span class="module-eyebrow">${folder.eyebrow}</span>
            <h1>${folder.name}</h1>
            <p>${folder.description}</p>
          </div>
        </div>
        <div class="module-hero-stats">
          <div class="stat-chip">
            <strong>${lessons.length}</strong>
            <span>Tài liệu</span>
          </div>
          <div class="stat-chip">
            <strong>${folderQuiz.length}</strong>
            <span>Câu Trắc nghiệm</span>
          </div>
          <div class="stat-chip">
            <strong>${folderWrong.length}</strong>
            <span>Câu sai</span>
          </div>
          <div class="stat-chip">
            <strong>${doneCount}/${lessons.length}</strong>
            <span>Đã học</span>
          </div>
        </div>
      </section>

      <div class="hohap-toolbar">
        <div class="segmented-control" role="tablist" aria-label="Mục trong thư mục ${folder.name}">
          <button type="button" class="seg-btn ${state.folderTab === "lessons" ? "active" : ""}" data-folder-tab="lessons">
            📄 Tài liệu Lý thuyết (${lessons.length})
          </button>
          <button type="button" class="seg-btn ${state.folderTab === "quiz" ? "active" : ""}" data-folder-tab="quiz">
            📝 Trắc nghiệm (${folderQuiz.length} câu)
          </button>
          <button type="button" class="seg-btn is-retry-tab ${state.folderTab === "retry" ? "active" : ""}" data-folder-tab="retry">
            🔁 Làm lại quiz sai (${folderWrong.length})
          </button>
        </div>

        <a href="${mod.hash}" class="action-btn">← Quay lại thư mục ${escapeHtml(mod.name)}</a>
      </div>

      <div id="folder-body-slot"></div>
    `;

    root.querySelectorAll(".seg-btn[data-folder-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTab = btn.getAttribute("data-folder-tab");
        if (nextTab === "quiz") navigate(`#folder/${folder.id}/quiz`);
        else if (nextTab === "retry") navigate(`#folder/${folder.id}/retry`);
        else navigate(`#folder/${folder.id}`);
      });
    });

    const slot = document.getElementById("folder-body-slot");

    if (state.folderTab === "quiz") {
      renderQuizWorkspace(slot, {
        scopeKey: `folder:${folder.id}`,
        title: `Trắc nghiệm — ${folder.name}`,
        questions: folderQuiz,
        isRetry: false,
        onWrongBankChange: () => updateFolderWrongCounters(folder),
        lessonFilters: lessons.map((l) => ({ id: l.id, label: `${l.code} (${getLessonQuiz(l.id).length})` }))
      });
    } else if (state.folderTab === "retry") {
      renderRetryWorkspace(slot, {
        scopeKey: `retry:folder:${folder.id}`,
        scopeTitle: folder.name,
        getFreshWrong: () => getWrongQuestionsForFolder(folder),
        fallbackQuizHash: `#folder/${folder.id}/quiz`,
        onWrongBankChange: () => updateFolderWrongCounters(folder),
        lessonFilters: lessons
          .map((l) => ({ id: l.id, count: getWrongQuestionsForLesson(l.id).length, code: l.code }))
          .filter((x) => x.count > 0)
          .map((x) => ({ id: x.id, label: `${x.code} (${x.count})` }))
      });
    } else {
      slot.innerHTML = `
        <section class="lesson-grid" aria-label="Danh sách bài học trong ${folder.name}">
          ${lessons.map((lesson) => renderLessonCard(lesson, false)).join("")}
          <article class="lesson-card quiz-highlight-card" id="folder-quiz-card" tabindex="0" role="button">
            <div class="lesson-card-top">
              <div class="lesson-tag-group">
                <span class="lesson-code-pill" style="background-color: var(--brand-purple);">
                  📝 Trắc nghiệm
                </span>
                <span class="lesson-file-pill">${folderQuiz.length} câu hỏi đã lọc</span>
              </div>
              <span class="quiz-pill-badge">Có giải thích &amp; trích dẫn</span>
            </div>
            <h3>Trắc nghiệm tổng hợp: ${folder.name}</h3>
            <p class="lesson-card-summary">Luyện tập toàn bộ <strong>${folderQuiz.length} câu hỏi trắc nghiệm</strong> của các bài ${lessons.map((l) => l.code).join(", ")}. Chọn sai sẽ hiện ngay giải thích kèm trích dẫn nguyên văn từ giáo trình.</p>
            <div class="lesson-card-footer">
              <span>Chấm điểm tự động • Lưu tự động câu sai</span>
              <span class="lesson-open-cta">Làm Trắc nghiệm ngay →</span>
            </div>
          </article>

          <article class="lesson-card retry-highlight-card" id="folder-retry-card" tabindex="0" role="button">
            <div class="lesson-card-top">
              <div class="lesson-tag-group">
                <span class="lesson-code-pill" style="background-color: #ef4444;">
                  🔁 Làm lại quiz sai
                </span>
                <span class="retry-pill-badge ${folderWrong.length === 0 ? "is-clean" : ""}">
                  ${folderWrong.length > 0 ? `${folderWrong.length} câu cần ôn lại` : "✓ Chưa có câu sai"}
                </span>
              </div>
            </div>
            <h3>Làm lại quiz sai: ${folder.name}</h3>
            <p class="lesson-card-summary">Hỏi lại chính xác những câu hỏi bạn từng chọn nhầm trong <strong>${folder.name}</strong> (tự động ghi nhớ dù tắt trình duyệt). Trả lời đúng để gỡ khỏi danh sách sai!</p>
            <div class="lesson-card-footer">
              <span>Ghi nhớ lâu dài • Ôn đúng lỗ hổng kiến thức</span>
              <span class="lesson-open-cta" style="color: #dc2626;">Vào làm lại ngay →</span>
            </div>
          </article>
        </section>
      `;

      bindLessonCardClicks(slot);
      const qCard = document.getElementById("folder-quiz-card");
      if (qCard) {
        const openQ = () => navigate(`#folder/${folder.id}/quiz`);
        qCard.addEventListener("click", openQ);
        qCard.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openQ();
          }
        });
      }
      const rCard = document.getElementById("folder-retry-card");
      if (rCard) {
        const openR = () => navigate(`#folder/${folder.id}/retry`);
        rCard.addEventListener("click", openR);
        rCard.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openR();
          }
        });
      }
    }
  }

  function updateFolderWrongCounters(folder) {
    const cnt = getWrongQuestionsForFolder(folder).length;
    const retryTabBtn = document.querySelector('.seg-btn[data-folder-tab="retry"]');
    if (retryTabBtn) retryTabBtn.textContent = `🔁 Làm lại quiz sai (${cnt})`;
    const statChips = document.querySelectorAll(".module-hero-stats .stat-chip strong");
    if (statChips.length >= 3) statChips[2].textContent = String(cnt);
  }

  function renderLessonCard(lesson, showFolderTag) {
    const folder = getFolderById(lesson.folderId);
    const mod = getLessonModule(lesson.id);
    const isDone = state.completed.has(lesson.id);
    const qCount = ((mod.quiz && mod.quiz[lesson.id]) || []).length;
    const wCount = getWrongQuestionsForLesson(lesson.id).length;

    return `
      <article class="lesson-card" data-lesson-id="${lesson.id}" tabindex="0" role="button">
        <div class="lesson-card-top">
          <div class="lesson-tag-group">
            <span class="lesson-code-pill" style="background-color: ${folder ? folder.color : "#3F69B8"};">
              ${lesson.code}
            </span>
            <span class="lesson-file-pill">${escapeHtml(lesson.fileName)}</span>
            ${
              showFolderTag && folder
                ? `<span class="lesson-file-pill" style="font-family: inherit;">${folder.name}</span>`
                : ""
            }
          </div>
          <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
            ${wCount > 0 ? `<span class="retry-pill-badge">🔁 ${wCount} sai</span>` : ""}
            ${isDone ? `<span class="done-badge">✓ Đã học</span>` : `<span class="quiz-pill-badge">📝 ${qCount} câu</span>`}
          </div>
        </div>
        <h3>${lesson.title}</h3>
        <p class="lesson-card-summary">${lesson.summary}</p>
        <div class="lesson-card-footer">
          <span>${lesson.fileType} • ${lesson.pages} • ${qCount} câu Quiz</span>
          <span class="lesson-open-cta">Đọc &amp; Trắc nghiệm →</span>
        </div>
      </article>
    `;
  }

  function bindLessonCardClicks(container) {
    container.querySelectorAll(".lesson-card[data-lesson-id]").forEach((card) => {
      const go = () => {
        if (state.readerMode === "quiz" || state.readerMode === "retry") {
          state.readerMode = "summary";
        }
        navigate(`#lesson/${card.getAttribute("data-lesson-id")}`);
      };
      card.addEventListener("click", go);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go();
        }
      });
    });
  }

  const loadedRewriteMods = new Set();
  const loadingRewritePromises = {};

  function ensureRewriteLoaded(modId) {
    if (loadedRewriteMods.has(modId)) return Promise.resolve(true);
    if (loadingRewritePromises[modId]) return loadingRewritePromises[modId];
    loadingRewritePromises[modId] = new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = `data/rewrite-${modId}.js?v=20261229e`;
      s.async = true;
      s.onload = () => {
        loadedRewriteMods.add(modId);
        resolve(true);
      };
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
    return loadingRewritePromises[modId];
  }

  const imgLightbox = document.getElementById("img-lightbox");
  const imgLightboxImg = document.getElementById("img-lightbox-img");
  const imgLightboxCap = document.getElementById("img-lightbox-cap");

  function openImgLightbox(src, caption) {
    if (!imgLightbox || !imgLightboxImg) return;
    imgLightboxImg.src = src;
    imgLightboxImg.alt = caption || "";
    if (imgLightboxCap) imgLightboxCap.textContent = caption || "";
    imgLightbox.classList.remove("hidden");
  }

  function closeImgLightbox() {
    if (imgLightbox) imgLightbox.classList.add("hidden");
  }

  function renderLesson(root, lessonId) {
    const lesson = getLessonById(lessonId);
    if (!lesson) {
      navigate("#home");
      return;
    }

    const mod = getLessonModule(lesson.id);
    const folder = getFolderById(lesson.folderId);
    const allLessons = getSortedModuleLessons(mod.id);
    const idx = allLessons.findIndex((l) => l.id === lesson.id);
    const prevLesson = idx > 0 ? allLessons[idx - 1] : null;
    const nextLesson = idx < allLessons.length - 1 ? allLessons[idx + 1] : null;
    const isDone = state.completed.has(lesson.id);
    const lessonQuiz = getLessonQuiz(lesson.id);
    const lessonWrong = getWrongQuestionsForLesson(lesson.id);

    const rwPdfBank = window.FAQUIZ_REWRITE_PDFS || {};
    const rwPdf = rwPdfBank[lesson.id] || null;
    if (state.readerMode === "summary" || state.readerMode === "split") {
      state.readerMode = "rewrite";
    }
    const isRewriteMode = state.readerMode === "rewrite";
    const activeSections = lesson.sections;

    const tocHtml = `
      <aside class="toc-sidebar" aria-label="Mục lục bài học">
        <div class="toc-title">Mục lục bài học</div>
        <ul class="toc-list">
          <li><a href="javascript:void(0)" class="toc-link" data-scroll="sec-objectives">Mục tiêu học tập</a></li>
          ${activeSections
            .map(
              (s) =>
                `<li><a href="javascript:void(0)" class="toc-link" data-scroll="${s.id}">${s.heading}</a></li>`
            )
            .join("")}
          ${
            lesson.reviewQuestions && lesson.reviewQuestions.length
              ? `<li><a href="javascript:void(0)" class="toc-link" data-scroll="sec-quiz">Câu hỏi lượng giá</a></li>`
              : ""
          }
          <li>
            <a href="javascript:void(0)" class="toc-link" id="toc-jump-quiz" style="color: var(--brand-purple); font-weight: 800; background: #ede9fe; margin-top: 6px;">
              📝 Trắc nghiệm (${lessonQuiz.length} câu) →
            </a>
          </li>
          <li>
            <a href="javascript:void(0)" class="toc-link" id="toc-jump-retry" style="color: #dc2626; font-weight: 800; background: #fef2f2; margin-top: 4px;">
              🔁 Làm lại quiz sai (${lessonWrong.length}) →
            </a>
          </li>
        </ul>
      </aside>
    `;

    const articleHtml = `
      <article class="article-panel ${state.darkReader ? "dark-reader" : ""}" style="--reader-font-size: ${state.fontSize}px;">
        <div class="objectives-box" id="sec-objectives">
          <h2>Mục tiêu học tập</h2>
          <ol>
            ${lesson.objectives.map((obj) => `<li>${obj}</li>`).join("")}
          </ol>
        </div>

        ${lesson.sections
          .map(
            (s) => `
            <section class="article-section" id="${s.id}">
              <h2>${s.heading}</h2>
              ${s.html}
            </section>
          `
          )
          .join("")}

        ${
          lesson.reviewQuestions && lesson.reviewQuestions.length
            ? `
            <section class="quiz-box" id="sec-quiz">
              <h2>Câu hỏi tự lượng giá (trong tài liệu gốc)</h2>
              <ol>
                ${lesson.reviewQuestions.map((q) => `<li>${q}</li>`).join("")}
              </ol>
            </section>
          `
            : ""
        }
      </article>
    `;

    const rewritePdfHtml = rwPdf && rwPdf.driveId
      ? `
      <section class="pdf-panel" aria-label="Trình xem PDF trình bày lại">
        <div class="pdf-toolbar">
          <span>✨ Trình bày lại (PDF): <strong>${escapeHtml(rwPdf.fileName)}</strong>${rwPdf.imageCount > 0 ? ` • Giữ nguyên <strong>${rwPdf.imageCount} hình gốc</strong>` : " • Đầy đủ &amp; logic"}</span>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <a href="https://drive.google.com/file/d/${rwPdf.driveId}/view" target="_blank" rel="noopener" class="action-btn">↗ Mở tab mới</a>
            <a href="https://drive.google.com/uc?export=download&id=${rwPdf.driveId}" target="_blank" rel="noopener" class="action-btn is-primary">⬇ Tải tài liệu</a>
          </div>
        </div>
        <iframe
          class="pdf-frame"
          src="https://drive.google.com/file/d/${rwPdf.driveId}/preview"
          allow="autoplay"
          title="Trình bày lại ${escapeHtml(lesson.title)}"
        ></iframe>
      </section>
      `
      : "";

    const rewriteFallbackHtml = `
      <article class="article-panel rewrite-panel ${state.darkReader ? "dark-reader" : ""}" style="--reader-font-size: ${state.fontSize}px;">
        <div class="rewrite-intro-banner">
          <div>
            <strong>✨ Chế độ Trình bày lại (PDF) — Đã hoàn thiện cho Module Tiêu Hóa</strong>
            <p>Hiện toàn bộ <strong>17 bài của Module Tiêu Hóa</strong> đã có bản PDF Trình bày lại đầy đủ kèm hình ảnh gốc trên Google Drive. Module <strong>${escapeHtml(mod.name)}</strong> sẽ được cập nhật tiếp theo — tạm thời hiển thị nội dung hệ thống hóa bên dưới.</p>
          </div>
          <a href="#tieuhoa" class="action-btn is-primary">Xem Module Tiêu Hóa →</a>
        </div>
        <div class="objectives-box" id="sec-objectives">
          <h2>Mục tiêu học tập</h2>
          <ol>
            ${lesson.objectives.map((obj) => `<li>${obj}</li>`).join("")}
          </ol>
        </div>
        ${lesson.sections
          .map(
            (s) => `
            <section class="article-section" id="${s.id}">
              <h2>${s.heading}</h2>
              ${s.html}
            </section>
          `
          )
          .join("")}
        ${
          lesson.reviewQuestions && lesson.reviewQuestions.length
            ? `
            <section class="quiz-box" id="sec-quiz">
              <h2>Câu hỏi tự lượng giá (trong tài liệu gốc)</h2>
              <ol>
                ${lesson.reviewQuestions.map((q) => `<li>${q}</li>`).join("")}
              </ol>
            </section>
          `
            : ""
        }
      </article>
    `;

    const pdfHtml = `
      <section class="pdf-panel" aria-label="Trình xem tài liệu gốc">
        <div class="pdf-toolbar">
          <span>📄 File gốc: <strong>${escapeHtml(lesson.fileName)}</strong> (${lesson.pages})</span>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <a href="${lesson.pdfPath}" target="_blank" rel="noopener" class="action-btn">↗ Mở tab mới</a>
            <a href="${lesson.downloadPath || lesson.pdfPath}" download class="action-btn is-primary">⬇ Tải tài liệu</a>
          </div>
        </div>
        <iframe
          class="pdf-frame"
          src="${lesson.pdfPath}#view=FitH"
          title="Tài liệu gốc ${escapeHtml(lesson.title)}"
        ></iframe>
      </section>
    `;

    let bodyLayout = "";
    if (state.readerMode === "rewrite") {
      bodyLayout = rwPdf && rwPdf.driveId
        ? `<div class="reader-content-grid mode-pdf">${rewritePdfHtml}</div>`
        : `<div class="reader-content-grid mode-summary">${tocHtml}${rewriteFallbackHtml}</div>`;
    } else if (state.readerMode === "pdf") {
      bodyLayout = `<div class="reader-content-grid mode-pdf">${pdfHtml}</div>`;
    } else {
      bodyLayout = `<div id="lesson-quiz-slot"></div>`;
    }

    root.innerHTML = `
      <div class="reader-shell">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#home">Trang chủ</a>
          <span class="breadcrumb-sep">/</span>
          <a href="${mod.hash}">${escapeHtml(mod.name)}</a>
          <span class="breadcrumb-sep">/</span>
          <a href="#folder/${folder.id}">${folder.name}</a>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">${lesson.code}</span>
        </nav>

        <header class="reader-header-card" style="background: linear-gradient(135deg, ${folder.color} 0%, #243054 100%);">
          <div class="reader-header-top">
            <div class="reader-meta-pills">
              <span class="reader-pill reader-pill-yellow">${folder.name.toUpperCase()}</span>
              <span class="reader-pill">${lesson.code}</span>
              <span class="reader-pill">${escapeHtml(lesson.fileName)}</span>
              <span class="reader-pill">${lesson.pages}</span>
              <span class="reader-pill">📝 ${lessonQuiz.length} câu Trắc nghiệm</span>
            </div>
            <span class="reader-pill">${lesson.source}</span>
          </div>
          <h1>${lesson.title}</h1>
          <p class="reader-subtitle">${lesson.summary}</p>
        </header>

        <div class="reader-controls-bar">
          <div class="segmented-control" role="tablist" aria-label="Chế độ đọc tài liệu">
            <button type="button" class="seg-btn ${state.readerMode === "rewrite" ? "active" : ""}" data-mode="rewrite">
              ✨ Trình bày lại
            </button>
            <button type="button" class="seg-btn ${state.readerMode === "pdf" ? "active" : ""}" data-mode="pdf">
              📑 PDF gốc
            </button>
            <button type="button" class="seg-btn ${state.readerMode === "quiz" ? "active" : ""}" data-mode="quiz">
              📝 Trắc nghiệm (${lessonQuiz.length})
            </button>
            <button type="button" class="seg-btn is-retry-tab ${state.readerMode === "retry" ? "active" : ""}" data-mode="retry">
              🔁 Làm lại quiz sai (${lessonWrong.length})
            </button>
          </div>

          <div class="reader-actions-right">
            ${
              state.readerMode === "rewrite" && !(rwPdf && rwPdf.driveId)
                ? `
                <button type="button" class="action-btn" id="font-dec-btn" title="Giảm cỡ chữ">A−</button>
                <button type="button" class="action-btn" id="font-inc-btn" title="Tăng cỡ chữ">A+</button>
                <button type="button" class="action-btn" id="toggle-dark-btn" title="Đổi nền đọc sáng/tối">
                  ${state.darkReader ? "☀️ Nền sáng" : "🌙 Nền tối"}
                </button>
              `
                : ""
            }
            <button type="button" class="action-btn ${isDone ? "is-done" : ""}" id="toggle-done-btn">
              ${isDone ? "✓ Đã hoàn thành" : "○ Đánh dấu đã học"}
            </button>
          </div>
        </div>

        ${bodyLayout}

        <footer class="reader-nav-footer">
          ${
            prevLesson
              ? `<a href="#lesson/${prevLesson.id}" class="nav-lesson-btn">
                  <span>← Bài trước (${prevLesson.code})</span>
                  <strong>${prevLesson.title}</strong>
                 </a>`
              : `<div></div>`
          }
          ${
            nextLesson
              ? `<a href="#lesson/${nextLesson.id}" class="nav-lesson-btn next">
                  <span>Bài tiếp theo (${nextLesson.code}) →</span>
                  <strong>${nextLesson.title}</strong>
                 </a>`
              : `<div></div>`
          }
        </footer>
      </div>
    `;

    root.querySelectorAll(".seg-btn[data-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-mode");
        state.readerMode = mode;
        if (mode === "quiz") navigate(`#lesson/${lesson.id}/quiz`);
        else if (mode === "retry") navigate(`#lesson/${lesson.id}/retry`);
        else renderLesson(root, lessonId);
      });
    });

    root.querySelectorAll(".lesson-figure img").forEach((imgEl) => {
      imgEl.addEventListener("click", () => {
        const fig = imgEl.closest(".lesson-figure");
        const capEl = fig ? fig.querySelector("figcaption") : null;
        openImgLightbox(imgEl.src, capEl ? capEl.textContent : imgEl.alt);
      });
    });

    root.querySelectorAll(".toc-link[data-scroll]").forEach((link) => {
      link.addEventListener("click", () => {
        const target = document.getElementById(link.getAttribute("data-scroll"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    const tocJumpQuiz = document.getElementById("toc-jump-quiz");
    if (tocJumpQuiz) {
      tocJumpQuiz.addEventListener("click", () => navigate(`#lesson/${lesson.id}/quiz`));
    }
    const tocJumpRetry = document.getElementById("toc-jump-retry");
    if (tocJumpRetry) {
      tocJumpRetry.addEventListener("click", () => navigate(`#lesson/${lesson.id}/retry`));
    }

    const decBtn = document.getElementById("font-dec-btn");
    const incBtn = document.getElementById("font-inc-btn");
    const darkBtn = document.getElementById("toggle-dark-btn");
    const doneBtn = document.getElementById("toggle-done-btn");

    if (decBtn) {
      decBtn.addEventListener("click", () => {
        state.fontSize = Math.max(13, state.fontSize - 1);
        renderLesson(root, lessonId);
      });
    }
    if (incBtn) {
      incBtn.addEventListener("click", () => {
        state.fontSize = Math.min(20, state.fontSize + 1);
        renderLesson(root, lessonId);
      });
    }
    if (darkBtn) {
      darkBtn.addEventListener("click", () => {
        state.darkReader = !state.darkReader;
        renderLesson(root, lessonId);
      });
    }
    if (doneBtn) {
      doneBtn.addEventListener("click", () => toggleLessonDone(lesson.id));
    }

    const updateLessonWrongTab = () => {
      const cnt = getWrongQuestionsForLesson(lesson.id).length;
      const btn = document.querySelector('.seg-btn[data-mode="retry"]');
      if (btn) btn.textContent = `🔁 Làm lại quiz sai (${cnt})`;
    };

    if (state.readerMode === "quiz") {
      const slot = document.getElementById("lesson-quiz-slot");
      renderQuizWorkspace(slot, {
        scopeKey: `lesson:${lesson.id}`,
        title: `Trắc nghiệm — ${lesson.code}: ${lesson.title}`,
        questions: lessonQuiz,
        isRetry: false,
        onWrongBankChange: updateLessonWrongTab,
        lessonFilters: null
      });
    } else if (state.readerMode === "retry") {
      const slot = document.getElementById("lesson-quiz-slot");
      renderRetryWorkspace(slot, {
        scopeKey: `retry:lesson:${lesson.id}`,
        scopeTitle: `${lesson.code}: ${lesson.title}`,
        getFreshWrong: () => getWrongQuestionsForLesson(lesson.id),
        fallbackQuizHash: `#lesson/${lesson.id}/quiz`,
        onWrongBankChange: updateLessonWrongTab,
        lessonFilters: null
      });
    }
  }

  // --------------------------------------------------------------------------
  // Dedicated "Làm lại quiz sai" Workspace
  // --------------------------------------------------------------------------
  function renderRetryWorkspace(container, cfg) {
    const freshWrong = cfg.getFreshWrong();
    const session = getOrCreateQuizSession(cfg.scopeKey, freshWrong, true);

    if (session.items.length === 0) {
      container.innerHTML = `
        <div class="retry-empty-state">
          <h3>🎉 Không có câu quiz sai nào trong “${escapeHtml(cfg.scopeTitle)}”!</h3>
          <p>Mỗi khi bạn chọn nhầm đáp án ở mục <strong>Trắc nghiệm</strong>, hệ thống sẽ tự động hiển thị <strong>giải thích kèm trích dẫn giáo trình</strong> và lưu câu đó vào đây để bạn luyện lại cho đến khi thuộc hẳn.</p>
          <a href="${cfg.fallbackQuizHash}" class="action-btn is-primary">📝 Sang mục Trắc nghiệm làm bài ngay →</a>
        </div>
      `;
      return;
    }

    const masteredCount = Object.keys(session.masteredInSession).length;
    const stillWrongCount = freshWrong.length;

    container.innerHTML = `
      <div class="retry-banner">
        <div>
          <h3>🔁 Làm lại quiz sai — ${escapeHtml(cfg.scopeTitle)}</h3>
          <p>
            Đang hỏi lại <strong>${session.items.length} câu</strong> bạn từng chọn sai.
            Trả lời <strong>đúng</strong> sẽ tự động gỡ khỏi danh sách sai (${masteredCount > 0 ? `đã khắc phục ${masteredCount} câu trong lượt này, còn ${stillWrongCount} câu sai` : "chọn sai sẽ hiện lại giải thích & trích dẫn sách"}).
          </p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="action-btn is-primary" id="retry-refresh-btn">🔄 Chỉ giữ các câu còn sai (${stillWrongCount})</button>
          <button type="button" class="action-btn" id="retry-clear-all-btn">🗑️ Xóa danh sách sai mục này</button>
        </div>
      </div>
      <div id="retry-inner-slot"></div>
    `;

    document.getElementById("retry-refresh-btn").addEventListener("click", () => {
      const latest = cfg.getFreshWrong();
      resetRetrySession(cfg.scopeKey, latest);
      showToast(latest.length ? `Còn ${latest.length} câu sai cần ôn lại.` : "Tuyệt vời! Bạn đã khắc phục hết câu sai!");
      renderRetryWorkspace(container, cfg);
      if (cfg.onWrongBankChange) cfg.onWrongBankChange();
    });

    document.getElementById("retry-clear-all-btn").addEventListener("click", () => {
      const uids = session.items.map((x) => x.uid);
      clearWrongInScope(uids);
      delete state.quizSessions[cfg.scopeKey];
      showToast("Đã xóa danh sách câu sai trong mục này.");
      renderRetryWorkspace(container, cfg);
      if (cfg.onWrongBankChange) cfg.onWrongBankChange();
    });

    const innerSlot = document.getElementById("retry-inner-slot");
    renderQuizWorkspace(innerSlot, {
      scopeKey: cfg.scopeKey,
      title: `Làm lại quiz sai — ${cfg.scopeTitle}`,
      questions: session.items,
      isRetry: true,
      onWrongBankChange: () => {
        // Update banner counters seamlessly
        const latestCnt = cfg.getFreshWrong().length;
        const refreshBtn = document.getElementById("retry-refresh-btn");
        if (refreshBtn) refreshBtn.textContent = `🔄 Chỉ giữ các câu còn sai (${latestCnt})`;
        if (cfg.onWrongBankChange) cfg.onWrongBankChange();
        // Also update Module retry tab if present
        const modRetryTab = document.querySelector('.seg-btn[data-tab="retry"]');
        if (modRetryTab) {
          modRetryTab.textContent = `🔁 Làm lại quiz sai (${getWrongQuestionsForModule(state.activeModuleId).length})`;
        }
      },
      lessonFilters: cfg.lessonFilters
    });
  }

  // --------------------------------------------------------------------------
  // Interactive Trắc nghiệm Engine (with Explanations & Textbook Citations)
  // --------------------------------------------------------------------------
  function renderQuizWorkspace(container, config) {
    const { scopeKey, title, questions, lessonFilters, isRetry, onWrongBankChange, defaultMockCount } = config;
    const workspaceTitle = title || "Bài trắc nghiệm";

    if (!questions.length) {
      container.innerHTML = `<div class="empty-state">Chưa có câu hỏi trắc nghiệm nào cho mục này.</div>`;
      return;
    }

    const session = getOrCreateQuizSession(scopeKey, questions, isRetry, defaultMockCount);

    // Ensure mockItems is populated whenever mockMode is active
    if (session.mockMode && (!session.mockItems || !session.mockItems.length)) {
      session.mockItems = buildCuratedClinicalExam(session.items, session.mockCount || 20, session.recentMockUids);
    }

    const activePool = session.mockMode && session.mockItems ? session.mockItems : session.items;

    const qLower = session.query.trim().toLowerCase();
    const visible = activePool.filter((item) => {
      if (!session.mockMode && session.filterLesson !== "all" && item.lessonId !== session.filterLesson) return false;
      if (session.onlyWrong) {
        const picked = session.answers[item.uid];
        if (picked === undefined || picked === item.ans) return false;
      }
      if (qLower) {
        const hay = (item.q + " " + item.opts.join(" ") + " " + item.source + " " + item.quote).toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });

    const poolForStats = activePool;
    const initStats = computeQuizStats(poolForStats, session.answers);
    const answeredCount = initStats.answered;
    const correctCount = initStats.correct;
    const wrongCount = initStats.wrong;
    const accuracy = initStats.accuracy;
    const liveScore10 = answeredCount > 0 ? initStats.score10Answered.toFixed(2) : "0.00";

    const totalPages = Math.max(1, Math.ceil(visible.length / session.perPage));
    if (session.page > totalPages) session.page = totalPages;
    const startIdx = (session.page - 1) * session.perPage;
    const pageItems = visible.slice(startIdx, startIdx + session.perPage);

    const letters = ["A", "B", "C", "D", "E"];

    const filterChipsHtml = !session.mockMode && lessonFilters && lessonFilters.length > 0
      ? `
        <div class="quiz-subfilters">
          <button type="button" class="chip-filter ${session.filterLesson === "all" && !session.onlyWrong ? "active" : ""}" data-qfilter="all">
            Tất cả (${poolForStats.length})
          </button>
          ${lessonFilters
            .map(
              (lf) => `
              <button type="button" class="chip-filter ${session.filterLesson === lf.id ? "active" : ""}" data-qfilter="${lf.id}">
                ${escapeHtml(lf.label)}
              </button>
            `
            )
            .join("")}
          <button type="button" class="chip-filter ${session.onlyWrong ? "active" : ""}" data-qwrong="1">
            ❌ Sai lượt này (${wrongCount})
          </button>
        </div>
      `
      : `
        <div class="quiz-subfilters">
          <button type="button" class="chip-filter ${!session.onlyWrong ? "active" : ""}" data-qwrong="0">
            Tất cả (${poolForStats.length})
          </button>
          <button type="button" class="chip-filter ${session.onlyWrong ? "active" : ""}" data-qwrong="1">
            ❌ Sai lượt này (${wrongCount})
          </button>
        </div>
      `;

    // Build curated clinical mock banner when mockMode is active
    let mockBannerHtml = "";
    if (session.mockMode) {
      const sizeOptions = [10, 20, 30, 40].filter((n) => n < session.items.length);
      if (!sizeOptions.includes(session.mockCount) && session.mockCount <= session.items.length) {
        sizeOptions.push(session.mockCount);
        sizeOptions.sort((a, b) => a - b);
      }
      const clinInMock = poolForStats.filter((x) => x.tag === "case" || x.tag === "clinical").length;
      const mechInMock = poolForStats.filter((x) => x.tag === "mechanism").length;
      const sizePills = sizeOptions.length > 1
        ? `<div class="mock-size-group" title="Chọn số lượng câu cho đề ngẫu nhiên">
            ${sizeOptions
              .map(
                (sz) => `<button type="button" class="mock-size-pill ${session.mockCount === sz ? "active" : ""}" data-mock-size="${sz}">${sz} câu</button>`
              )
              .join("")}
          </div>`
        : "";

      mockBannerHtml = `
        <div class="clinical-mock-banner">
          <div class="clinical-mock-info">
            <strong>🩺 Đề ngẫu nhiên chọn lọc — ${poolForStats.length} câu Hay &amp; có ý nghĩa Lâm sàng nhất</strong>
            <span>Gồm <strong>${clinInMock} câu ca bệnh / ứng dụng lâm sàng</strong>${mechInMock > 0 ? ` và <strong>${mechInMock} câu cơ chế trọng tâm</strong>` : ""} được tuyển chọn &amp; trộn ngẫu nhiên từ mục này.</span>
          </div>
          <div class="clinical-mock-actions">
            ${sizePills}
            <button type="button" class="action-btn is-primary" id="q-new-mock-btn">🔄 Đổi bộ câu hay khác</button>
            ${!defaultMockCount ? `<button type="button" class="action-btn" id="q-exit-mock-btn">✕ Xem toàn bộ (${session.items.length})</button>` : ""}
          </div>
        </div>
      `;
    }

    function buildInlineFinishBannerHtml(st) {
      if (st.total === 0 || st.answered < st.total) return "";
      const g = getGradeInfo(st.score10Total);
      return `
        <div class="quiz-finish-banner">
          <div class="quiz-finish-banner-left">
            <div class="quiz-finish-mini-score" style="background:${g.color};">
              <strong>${st.score10Total.toFixed(2)}</strong>
              <span>/ 10 điểm</span>
            </div>
            <div class="quiz-finish-banner-text">
              <h4>${g.emoji} Hoàn thành bài làm — Xếp loại: ${g.label}</h4>
              <p>Đúng <strong>${st.correct}/${st.total}</strong> câu (${st.accuracy}%)${st.clinTotal > 0 ? ` • Câu lâm sàng: <strong>${st.clinCorrect}/${st.clinTotal}</strong>` : ""}.</p>
            </div>
          </div>
          <div class="quiz-finish-banner-actions">
            <button type="button" class="action-btn is-primary" data-open-scoreboard="1">📊 Mở bảng thống kê chi tiết</button>
            ${st.wrong > 0 ? `<button type="button" class="action-btn" data-filter-wrong-now="1">❌ Xem ${st.wrong} câu sai</button>` : ""}
          </div>
        </div>
      `;
    }

    const questionsHtml = pageItems.length
      ? pageItems
          .map((item, idx) => {
            const globalNum = startIdx + idx + 1;
            const picked = session.answers[item.uid];
            const isAnswered = picked !== undefined;
            const isCorrect = isAnswered && picked === item.ans;
            const isWrong = isAnswered && picked !== item.ans;
            const cardCls = isAnswered ? (isCorrect ? "is-correct" : "is-wrong") : "";
            const wrongInfo = state.wrongBank[item.uid];
            const showExplain = isWrong || Boolean(session.expandedExplain[item.uid]);

            const clinBadgeHtml =
              item.tag === "case"
                ? `<span class="q-clin-badge is-case" title="Câu tình huống / ca bệnh lâm sàng trọng tâm">🩺 Ca lâm sàng</span>`
                : item.tag === "clinical"
                  ? `<span class="q-clin-badge is-clinical" title="Câu hỏi có ý nghĩa ứng dụng lâm sàng cao">⭐ Lâm sàng</span>`
                  : "";

            const optsHtml = item.opts
              .map((optText, oi) => {
                let optCls = "";
                if (isAnswered || session.revealAll) {
                  if (oi === item.ans) {
                    optCls = "opt-correct";
                  } else if (isAnswered && oi === picked && picked !== item.ans) {
                    optCls = "opt-wrong";
                  }
                }
                return `
                  <button
                    type="button"
                    class="q-option-btn ${optCls}"
                    data-uid="${item.uid}"
                    data-opt="${oi}"
                    ${isAnswered ? "disabled" : ""}
                  >
                    <span class="q-opt-letter">${letters[oi] || oi + 1}</span>
                    <span>${escapeHtml(optText)}</span>
                  </button>
                `;
              })
              .join("");

            const explainHtml = showExplain
              ? renderExplanationBox(item, picked, isWrong, isRetry && isCorrect)
              : isCorrect || session.revealAll
                ? `
                  <div class="q-explain-toggle-row">
                    ${
                      isRetry && isCorrect
                        ? `<span style="margin-right:auto; font-size:13px; font-weight:700; color:#15803d;">✓ Chính xác! Đã gỡ khỏi danh sách câu sai.</span>`
                        : ""
                    }
                    <button type="button" class="q-explain-toggle-btn" data-toggle-exp="${item.uid}">
                      💡 Xem giải thích &amp; trích dẫn sách
                    </button>
                  </div>
                `
                : "";

            return `
              <article class="q-card ${cardCls}" data-card-uid="${item.uid}">
                <div class="q-card-head">
                  <div class="q-card-badges" style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span class="q-number-badge">Câu ${globalNum}</span>
                    ${clinBadgeHtml}
                    ${lessonFilters || defaultMockCount ? `<span class="q-source-tag" style="color:var(--brand-purple); font-weight:700;">${escapeHtml(item.lessonCode)}</span>` : ""}
                    ${
                      wrongInfo
                        ? `<span class="retry-pill-badge" data-status-badge="${item.uid}">⚠️ Đã sai ${wrongInfo.count} lần</span>`
                        : isRetry && session.masteredInSession[item.uid]
                          ? `<span class="retry-pill-badge is-clean" data-status-badge="${item.uid}">✓ Đã khắc phục</span>`
                          : ""
                    }
                  </div>
                  <span class="q-source-tag">Nguồn: ${escapeHtml(item.source)}</span>
                </div>
                <div class="q-text">${escapeHtml(item.q)}</div>
                ${renderQuestionImagesHtml(item.imgs)}
                <div class="q-options">${optsHtml}</div>
                <div class="q-explain-slot" data-explain-slot="${item.uid}">${explainHtml}</div>
              </article>
            `;
          })
          .join("")
      : `<div class="empty-state">Không có câu hỏi nào phù hợp với bộ lọc hiện tại.</div>`;

    const paginationHtml =
      totalPages > 1
        ? `
        <div class="q-pagination">
          <button type="button" class="action-btn" id="q-prev-page" ${session.page <= 1 ? "disabled" : ""}>← Trang trước</button>
          <span class="q-page-info">Trang ${session.page} / ${totalPages} (${visible.length} câu)</span>
          <button type="button" class="action-btn" id="q-next-page" ${session.page >= totalPages ? "disabled" : ""}>Trang sau →</button>
        </div>
      `
        : "";

    const mockBtnLabel = session.mockMode
      ? `✓ Đề hay & lâm sàng (${poolForStats.length} câu)`
      : `🩺 Tạo đề ngẫu nhiên hay (${Math.min(session.mockCount || 20, session.items.length)} câu)`;

    container.innerHTML = `
      <div class="quiz-workspace">
        <div class="quiz-stats-bar">
          <div class="quiz-metrics" id="q-metrics-bar">
            <span class="metric-pill accent">📝 ${session.mockMode ? `Đề lâm sàng ${poolForStats.length} câu` : `Tổng ${poolForStats.length} câu`}</span>
            <span class="metric-pill" data-metric="answered">Đã làm: ${answeredCount}/${poolForStats.length}</span>
            <span class="metric-pill good" data-metric="correct">✓ Đúng: ${correctCount}</span>
            <span class="metric-pill bad" data-metric="wrong">✕ Sai: ${wrongCount}</span>
            <span class="metric-pill score10" data-metric="score10" style="${answeredCount > 0 ? "" : "display:none;"}">🏆 ${liveScore10}/10</span>
            <span class="metric-pill accent" data-metric="acc" style="${answeredCount > 0 ? "" : "display:none;"}">🎯 ${accuracy}%</span>
          </div>

          <div class="quiz-controls">
            ${
              !isRetry && !defaultMockCount
                ? `<button type="button" class="action-btn ${session.mockMode ? "is-primary" : ""}" id="q-mock-btn" title="Chọn lọc và trộn ngẫu nhiên các câu hay &amp; có ý nghĩa lâm sàng nhất">
                    ${mockBtnLabel}
                  </button>`
                : ""
            }
            <button type="button" class="action-btn" id="q-shuffle-btn">🔀 Trộn thứ tự</button>
            <button type="button" class="action-btn ${answeredCount > 0 ? "is-primary" : ""}" id="q-score-btn" ${answeredCount === 0 ? "disabled" : ""} title="Xem bảng thống kê kết quả trên thang điểm 10">
              📊 Bảng điểm (/10)
            </button>
            <button type="button" class="action-btn ${session.revealAll ? "is-primary" : ""}" id="q-reveal-btn">
              ${session.revealAll ? "🙈 Ẩn đáp án" : "👁️ Hiện đáp án"}
            </button>
            <button type="button" class="action-btn ${state.autoScroll ? "is-primary" : ""}" id="q-autoscroll-btn" title="Tự động cuộn xuống câu tiếp theo sau khi chọn đáp án">
              ${state.autoScroll ? "⬇ Tự cuộn: Bật" : "⬇ Tự cuộn: Tắt"}
            </button>
            <button type="button" class="action-btn" id="q-reset-btn">↺ Làm lại</button>
          </div>
        </div>

        ${mockBannerHtml}
        <div id="q-finish-banner-slot">${buildInlineFinishBannerHtml(initStats)}</div>

        <div class="quiz-filter-row">
          ${filterChipsHtml}
          <div class="inline-search-box" style="max-width: 310px;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="7.5"/>
              <path d="M20 20L16.5 16.5"/>
            </svg>
            <input
              type="text"
              id="q-search-input"
              placeholder="Tìm trong câu hỏi &amp; trích dẫn..."
              value="${escapeHtml(session.query)}"
            />
          </div>
        </div>

        <div class="quiz-list">${questionsHtml}</div>
        ${paginationHtml}
      </div>
    `;

    function triggerStartFreshMock(newCount) {
      const sz = Math.min(newCount || session.mockCount || 20, session.items.length);
      session.mockMode = true;
      session.mockCount = sz;
      session.mockItems = buildCuratedClinicalExam(session.items, sz, session.recentMockUids);
      session.answers = {};
      session.expandedExplain = {};
      session.revealAll = false;
      session.onlyWrong = false;
      session.resultAutoShown = false;
      session.page = 1;
      const clinCnt = session.mockItems.filter((x) => x.tag === "case" || x.tag === "clinical").length;
      showToast(`Đã tạo đề ngẫu nhiên ${sz} câu chọn lọc (${clinCnt} câu hay & lâm sàng)!`);
      renderQuizWorkspace(container, config);
    }

    function openScoreboardForCurrentRun() {
      const st = computeQuizStats(poolForStats, session.answers);
      openQuizResultModal(workspaceTitle, st, {
        isMock: session.mockMode,
        canNewMock: !isRetry,
        onReviewWrong: () => {
          session.onlyWrong = true;
          session.page = 1;
          renderQuizWorkspace(container, config);
        },
        onNewMock: () => triggerStartFreshMock(session.mockCount || 20),
        onReset: () => {
          session.answers = {};
          session.expandedExplain = {};
          session.onlyWrong = false;
          session.revealAll = false;
          session.resultAutoShown = false;
          session.page = 1;
          renderQuizWorkspace(container, config);
        }
      });
    }

    function bindFinishBannerButtons() {
      const slotB = container.querySelector("#q-finish-banner-slot");
      if (!slotB) return;
      const openBtn = slotB.querySelector('[data-open-scoreboard="1"]');
      if (openBtn) openBtn.addEventListener("click", openScoreboardForCurrentRun);
      const wrongBtn = slotB.querySelector('[data-filter-wrong-now="1"]');
      if (wrongBtn) {
        wrongBtn.addEventListener("click", () => {
          session.onlyWrong = true;
          session.page = 1;
          renderQuizWorkspace(container, config);
        });
      }
    }
    bindFinishBannerButtons();

    // Helper to update metrics bar + score10 + wrong chip counter in-place (zero flicker)
    function updateStatsInPlace() {
      const st = computeQuizStats(poolForStats, session.answers);
      const mBar = container.querySelector("#q-metrics-bar");
      if (mBar) {
        const elA = mBar.querySelector('[data-metric="answered"]');
        const elC = mBar.querySelector('[data-metric="correct"]');
        const elW = mBar.querySelector('[data-metric="wrong"]');
        const elS10 = mBar.querySelector('[data-metric="score10"]');
        const elAcc = mBar.querySelector('[data-metric="acc"]');
        if (elA) elA.textContent = `Đã làm: ${st.answered}/${st.total}`;
        if (elC) elC.textContent = `✓ Đúng: ${st.correct}`;
        if (elW) elW.textContent = `✕ Sai: ${st.wrong}`;
        if (elS10) {
          elS10.textContent = `🏆 ${st.score10Answered.toFixed(2)}/10`;
          elS10.style.display = st.answered > 0 ? "" : "none";
        }
        if (elAcc) {
          elAcc.textContent = `🎯 ${st.accuracy}%`;
          elAcc.style.display = st.answered > 0 ? "" : "none";
        }
      }
      const wrongChip = container.querySelector('.chip-filter[data-qwrong="1"]');
      if (wrongChip) {
        wrongChip.textContent = `❌ Sai lượt này (${st.wrong})`;
      }
      const scoreBtn = container.querySelector("#q-score-btn");
      if (scoreBtn && st.answered > 0) {
        scoreBtn.disabled = false;
        scoreBtn.classList.add("is-primary");
      }
      if (st.total > 0 && st.answered >= st.total) {
        const finishSlot = container.querySelector("#q-finish-banner-slot");
        if (finishSlot) {
          finishSlot.innerHTML = buildInlineFinishBannerHtml(st);
          bindFinishBannerButtons();
        }
      }
      return st;
    }

    function bindExplainToggleInSlot(slotEl, item) {
      const tBtn = slotEl.querySelector(".q-explain-toggle-btn[data-toggle-exp]");
      if (!tBtn) return;
      tBtn.addEventListener("click", () => {
        session.expandedExplain[item.uid] = !session.expandedExplain[item.uid];
        const picked = session.answers[item.uid];
        const isW = picked !== undefined && picked !== item.ans;
        const isC = picked !== undefined && picked === item.ans;
        if (session.expandedExplain[item.uid]) {
          slotEl.innerHTML = renderExplanationBox(item, picked, isW, isRetry && isC);
        } else {
          slotEl.innerHTML = `
            <div class="q-explain-toggle-row">
              ${isRetry && isC ? `<span style="margin-right:auto; font-size:13px; font-weight:700; color:#15803d;">✓ Chính xác! Đã gỡ khỏi danh sách câu sai.</span>` : ""}
              <button type="button" class="q-explain-toggle-btn" data-toggle-exp="${item.uid}">
                💡 Xem giải thích &amp; trích dẫn sách
              </button>
            </div>
          `;
          bindExplainToggleInSlot(slotEl, item);
        }
      });
    }

    // Bind option selection — LOCKED once picked, updated in-place with ZERO re-render flicker
    container.querySelectorAll(".q-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const uid = btn.getAttribute("data-uid");
        // Lock: do not allow changing answer once already answered
        if (session.answers[uid] !== undefined) return;

        const optIdx = parseInt(btn.getAttribute("data-opt"), 10);
        const item = activePool.find((x) => x.uid === uid) || session.items.find((x) => x.uid === uid);
        if (!item) return;

        session.answers[uid] = optIdx;
        const isWrong = optIdx !== item.ans;
        const isCorrect = !isWrong;

        if (isWrong) {
          recordWrongAnswer(uid, optIdx);
          delete session.masteredInSession[uid];
        } else if (isRetry) {
          removeWrongAnswer(uid);
          session.masteredInSession[uid] = true;
        }

        // Update only this question card in place (no full innerHTML replace -> no flicker!)
        const card = container.querySelector(`.q-card[data-card-uid="${uid}"]`);
        if (card) {
          card.classList.remove("is-correct", "is-wrong");
          card.classList.add(isCorrect ? "is-correct" : "is-wrong");

          card.querySelectorAll(".q-option-btn").forEach((optBtn) => {
            const oi = parseInt(optBtn.getAttribute("data-opt"), 10);
            optBtn.disabled = true;
            optBtn.classList.remove("opt-correct", "opt-wrong");
            if (oi === item.ans) {
              optBtn.classList.add("opt-correct");
            } else if (oi === optIdx && isWrong) {
              optBtn.classList.add("opt-wrong");
            }
          });

          // Update status badge on card header
          const badgeWrap = card.querySelector(".q-card-badges");
          if (badgeWrap) {
            let statusEl = badgeWrap.querySelector(`[data-status-badge="${uid}"]`);
            const wInfo = state.wrongBank[uid];
            if (wInfo) {
              if (!statusEl) {
                statusEl = document.createElement("span");
                statusEl.setAttribute("data-status-badge", uid);
                badgeWrap.appendChild(statusEl);
              }
              statusEl.className = "retry-pill-badge";
              statusEl.textContent = `⚠️ Đã sai ${wInfo.count} lần`;
            } else if (isRetry && isCorrect) {
              if (!statusEl) {
                statusEl = document.createElement("span");
                statusEl.setAttribute("data-status-badge", uid);
                badgeWrap.appendChild(statusEl);
              }
              statusEl.className = "retry-pill-badge is-clean";
              statusEl.textContent = "✓ Đã khắc phục";
            }
          }

          // Update explanation slot in place
          const slotEl = card.querySelector(`[data-explain-slot="${uid}"]`);
          if (slotEl) {
            if (isWrong) {
              slotEl.innerHTML = renderExplanationBox(item, optIdx, true, false);
            } else {
              slotEl.innerHTML = `
                <div class="q-explain-toggle-row">
                  ${isRetry ? `<span style="margin-right:auto; font-size:13px; font-weight:700; color:#15803d;">✓ Chính xác! Đã gỡ khỏi danh sách câu sai.</span>` : ""}
                  <button type="button" class="q-explain-toggle-btn" data-toggle-exp="${uid}">
                    💡 Xem giải thích &amp; trích dẫn sách
                  </button>
                </div>
              `;
              bindExplainToggleInSlot(slotEl, item);
            }
          }
        }

        const latestStats = updateStatsInPlace();
        if (onWrongBankChange) onWrongBankChange();

        // Auto-open 10-point Scoreboard modal when the user finishes the final question!
        if (latestStats.total > 0 && latestStats.answered >= latestStats.total && !session.resultAutoShown) {
          session.resultAutoShown = true;
          if (window.__faQuizAutoScrollTimer) {
            clearTimeout(window.__faQuizAutoScrollTimer);
          }
          setTimeout(() => {
            openScoreboardForCurrentRun();
          }, isWrong ? 850 : 420);
          return;
        }

        // Smooth auto-scroll down to the next question (keeping wrong explanation visible)
        if (state.autoScroll && card) {
          if (window.__faQuizAutoScrollTimer) {
            clearTimeout(window.__faQuizAutoScrollTimer);
          }
          const nextCard =
            card.nextElementSibling && card.nextElementSibling.classList.contains("q-card")
              ? card.nextElementSibling
              : null;
          const paginationEl = container.querySelector(".q-pagination");
          const explainEl = isWrong ? card.querySelector(`[data-explain-slot="${uid}"]`) : null;

          window.__faQuizAutoScrollTimer = setTimeout(() => {
            const topbar = document.querySelector(".topbar");
            const offset = (topbar ? topbar.offsetHeight : 70) + 16;
            let scrollTarget = null;
            if (isWrong && explainEl) {
              scrollTarget = explainEl;
            } else if (nextCard) {
              scrollTarget = nextCard;
            } else if (paginationEl) {
              scrollTarget = paginationEl;
            }
            if (scrollTarget) {
              const targetY = Math.max(0, scrollTarget.getBoundingClientRect().top + window.scrollY - offset);
              window.scrollTo({ top: targetY, behavior: "smooth" });
            }
            if (nextCard) {
              container.querySelectorAll(".q-card.is-next-focus").forEach((el) => el.classList.remove("is-next-focus"));
              nextCard.classList.add("is-next-focus");
              setTimeout(() => nextCard.classList.remove("is-next-focus"), 1000);
            }
          }, 300);
        }
      });
    });

    // Bind manual explanation toggles on already-rendered cards
    container.querySelectorAll(".q-explain-slot").forEach((slotEl) => {
      const uid = slotEl.getAttribute("data-explain-slot");
      const item = activePool.find((x) => x.uid === uid) || session.items.find((x) => x.uid === uid);
      if (item) bindExplainToggleInSlot(slotEl, item);
    });

    // Bind controls
    document.getElementById("q-shuffle-btn").addEventListener("click", () => {
      if (session.mockMode && session.mockItems) {
        shuffleInPlace(session.mockItems);
      } else {
        shuffleInPlace(session.items);
      }
      session.page = 1;
      showToast("Đã trộn ngẫu nhiên thứ tự câu hỏi!");
      renderQuizWorkspace(container, config);
    });

    const scoreBtn = document.getElementById("q-score-btn");
    if (scoreBtn) {
      scoreBtn.addEventListener("click", () => {
        if (!scoreBtn.disabled) openScoreboardForCurrentRun();
      });
    }

    const mockBtn = document.getElementById("q-mock-btn");
    if (mockBtn) {
      mockBtn.addEventListener("click", () => {
        if (session.mockMode) {
          session.mockMode = false;
          session.resultAutoShown = false;
          session.onlyWrong = false;
          session.page = 1;
          showToast(`Đã trở về toàn bộ ${session.items.length} câu của mục này.`);
          renderQuizWorkspace(container, config);
        } else {
          triggerStartFreshMock(session.mockCount || 20);
        }
      });
    }

    const newMockBtn = document.getElementById("q-new-mock-btn");
    if (newMockBtn) {
      newMockBtn.addEventListener("click", () => triggerStartFreshMock(session.mockCount || 20));
    }

    const exitMockBtn = document.getElementById("q-exit-mock-btn");
    if (exitMockBtn) {
      exitMockBtn.addEventListener("click", () => {
        session.mockMode = false;
        session.resultAutoShown = false;
        session.onlyWrong = false;
        session.page = 1;
        renderQuizWorkspace(container, config);
      });
    }

    container.querySelectorAll(".mock-size-pill[data-mock-size]").forEach((pill) => {
      pill.addEventListener("click", () => {
        const sz = parseInt(pill.getAttribute("data-mock-size"), 10);
        if (sz > 0) triggerStartFreshMock(sz);
      });
    });

    document.getElementById("q-reveal-btn").addEventListener("click", () => {
      session.revealAll = !session.revealAll;
      renderQuizWorkspace(container, config);
    });

    const autoScrollBtn = document.getElementById("q-autoscroll-btn");
    if (autoScrollBtn) {
      autoScrollBtn.addEventListener("click", () => {
        state.autoScroll = !state.autoScroll;
        try {
          localStorage.setItem(STORAGE_AUTOSCROLL_KEY, JSON.stringify(state.autoScroll));
        } catch {
          // Ignore storage issues
        }
        autoScrollBtn.classList.toggle("is-primary", state.autoScroll);
        autoScrollBtn.textContent = state.autoScroll ? "⬇ Tự cuộn: Bật" : "⬇ Tự cuộn: Tắt";
        showToast(state.autoScroll ? "Đã bật tự động cuộn xuống câu tiếp theo." : "Đã tắt tự động cuộn.");
      });
    }

    document.getElementById("q-reset-btn").addEventListener("click", () => {
      session.answers = {};
      session.expandedExplain = {};
      session.onlyWrong = false;
      session.revealAll = false;
      session.resultAutoShown = false;
      session.page = 1;
      showToast("Đã đặt lại lượt làm bài này.");
      renderQuizWorkspace(container, config);
    });

    container.querySelectorAll(".chip-filter[data-qfilter]").forEach((chip) => {
      chip.addEventListener("click", () => {
        session.filterLesson = chip.getAttribute("data-qfilter");
        session.onlyWrong = false;
        session.page = 1;
        renderQuizWorkspace(container, config);
      });
    });

    container.querySelectorAll(".chip-filter[data-qwrong]").forEach((chip) => {
      chip.addEventListener("click", () => {
        session.onlyWrong = chip.getAttribute("data-qwrong") === "1";
        session.page = 1;
        renderQuizWorkspace(container, config);
      });
    });

    const qSearch = document.getElementById("q-search-input");
    if (qSearch) {
      qSearch.addEventListener("input", (e) => {
        session.query = e.target.value;
        session.page = 1;
        const pos = qSearch.selectionStart;
        renderQuizWorkspace(container, config);
        const ref = document.getElementById("q-search-input");
        if (ref) {
          ref.focus();
          ref.setSelectionRange(pos, pos);
        }
      });
    }

    const prevBtn = document.getElementById("q-prev-page");
    const nextBtn = document.getElementById("q-next-page");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (session.page > 1) {
          session.page--;
          renderQuizWorkspace(container, config);
          container.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (session.page < totalPages) {
          session.page++;
          renderQuizWorkspace(container, config);
          container.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
  }

  function renderExplanationBox(item, pickedIdx, isWrong, isMasteredRetry) {
    const letters = ["A", "B", "C", "D", "E"];
    const correctLetter = letters[item.ans] || "";
    const correctText = item.opts[item.ans] || "";
    const pickedLetter = pickedIdx !== undefined ? letters[pickedIdx] : "";
    const pickedText = pickedIdx !== undefined ? item.opts[pickedIdx] : "";

    const boxCls = isWrong ? "is-wrong-alert" : isMasteredRetry ? "is-mastered-box" : "";
    const titleHtml = isWrong
      ? `❌ Chọn chưa đúng (${pickedLetter}) — Giải thích &amp; Trích dẫn sách`
      : `💡 Giải thích &amp; Trích dẫn giáo trình`;

    const wrongComparison = isWrong
      ? `<p class="q-explain-text">Bạn đã chọn <strong>${pickedLetter}. ${escapeHtml(pickedText)}</strong>, nhưng đáp án đúng là <strong>${correctLetter}. ${escapeHtml(correctText)}</strong>. ${escapeHtml(item.exp)}</p>`
      : `<p class="q-explain-text">${escapeHtml(item.exp)}</p>`;

    return `
      <div class="q-explain-box ${boxCls}">
        <div class="q-explain-head">
          <span class="q-explain-title">${titleHtml}</span>
          ${isWrong ? `<span class="q-saved-note">📌 Đã lưu vào “Làm lại quiz sai”</span>` : ""}
        </div>
        ${wrongComparison}
        <div class="q-book-quote">
          <div class="q-book-ref">
            <span>📚 Trích dẫn sách: ${escapeHtml(item.ref || `Giáo trình ${getLessonModule(item.refLid || item.lessonId).fullName}`)}</span>
            <a href="#lesson/${escapeHtml(item.refLid || item.lessonId)}/summary" class="q-open-book-link">📖 Xem bài giảng gốc →</a>
          </div>
          <blockquote>“${escapeHtml(item.quote || "Tham khảo nội dung chi tiết trong bài giảng tương ứng.")}”</blockquote>
        </div>
      </div>
    `;
  }

  function shuffleInPlace(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  // --------------------------------------------------------------------------
  // Global Search Modal (Ctrl+K)
  // --------------------------------------------------------------------------
  const searchModal = document.getElementById("search-modal");
  const searchInput = document.getElementById("global-search-input");
  const searchResults = document.getElementById("global-search-results");

  function openSearchModal() {
    searchModal.classList.remove("hidden");
    searchInput.value = "";
    renderSearchResults("");
    setTimeout(() => searchInput.focus(), 20);
  }

  function closeSearchModal() {
    searchModal.classList.add("hidden");
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matches = getAllLessonsAllModules().filter((lesson) => {
      if (!q) return true;
      const folder = getFolderById(lesson.folderId);
      const mod = getLessonModule(lesson.id);
      const fullText = [
        mod.name,
        lesson.code,
        lesson.title,
        lesson.fileName,
        lesson.summary,
        folder ? folder.name : "",
        ...lesson.objectives,
        ...lesson.sections.map((s) => s.heading + " " + s.html.replace(/<[^>]+>/g, " "))
      ]
        .join(" ")
        .toLowerCase();
      return fullText.includes(q);
    });

    if (!matches.length) {
      searchResults.innerHTML = `<div class="search-empty">Không tìm thấy kết quả cho “${escapeHtml(query)}”.</div>`;
      return;
    }

    searchResults.innerHTML = matches
      .map((lesson) => {
        const folder = getFolderById(lesson.folderId);
        const mod = getLessonModule(lesson.id);
        const qCount = ((mod.quiz && mod.quiz[lesson.id]) || []).length;
        return `
          <button type="button" class="search-item" data-lesson-id="${lesson.id}">
            <div>
              <div class="search-item-title">
                <span class="search-mod-badge is-${mod.id}">${escapeHtml(mod.name)}</span>
                ${lesson.code}: ${lesson.title}
              </div>
              <div class="search-item-sub">📁 ${folder ? folder.name : ""} • <code>${escapeHtml(lesson.fileName)}</code> • 📝 ${qCount} câu Quiz</div>
            </div>
            <span style="color: var(--brand-purple); font-weight: 800; font-size: 13px;">Mở →</span>
          </button>
        `;
      })
      .join("");

    searchResults.querySelectorAll(".search-item").forEach((item) => {
      item.addEventListener("click", () => {
        closeSearchModal();
        state.readerMode = "summary";
        navigate(`#lesson/${item.getAttribute("data-lesson-id")}`);
      });
    });
    if (window.UIUpgrade) window.UIUpgrade.onSearchRendered(query);
  }

  // --------------------------------------------------------------------------
  // Progress & Info Modals
  // --------------------------------------------------------------------------
  const progressModal = document.getElementById("progress-modal");
  const progressBody = document.getElementById("progress-modal-body");
  const infoModal = document.getElementById("info-modal");

  function openProgressModal() {
    const allLessons = getAllLessonsAllModules();
    const total = allLessons.length;
    const done = allLessons.filter((l) => state.completed.has(l.id)).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const totalWrong = getWrongCountAll();

    const moduleSectionsHtml = ACADEMIC_YEARS.filter((y) => getModulesForYear(y).length > 0)
      .map((y) => {
        const modsHtml = getModulesForYear(y)
          .map((mod) => {
            const mLessons = mod.data.lessons || [];
            const mDone = mLessons.filter((l) => state.completed.has(l.id)).length;
            const mWrong = getWrongQuestionsForModule(mod.id).length;
            const rows = (mod.data.folders || [])
              .map((f) => {
                const lessons = getLessonsInFolder(f);
                const fDone = lessons.filter((l) => state.completed.has(l.id)).length;
                const fQuiz = getFolderQuiz(f).length;
                const fWrong = getWrongQuestionsForFolder(f).length;
                return `
                  <div class="progress-row">
                    <div>
                      <strong>${f.name}</strong>
                      <div style="font-size:12.5px; color:var(--text-muted);">${lessons.map((l) => l.code).join(", ")} • 📝 ${fQuiz} câu Quiz</div>
                    </div>
                    <div style="display:flex; align-items:center; gap:8px;">
                      ${
                        fWrong > 0
                          ? `<a href="#folder/${f.id}/retry" class="retry-pill-badge" data-close-prog="1">🔁 ${fWrong} sai</a>`
                          : ""
                      }
                      <span style="font-weight:800; color:${fDone === lessons.length && lessons.length > 0 ? "#16a34a" : "var(--brand-purple)"};">
                        ${fDone}/${lessons.length}
                      </span>
                    </div>
                  </div>
                `;
              })
              .join("");

            return `
              <div class="progress-module-head">
                <span>📚 ${escapeHtml(mod.fullName)}</span>
                <div style="display:flex; align-items:center; gap:8px;">
                  ${mWrong > 0 ? `<a href="${mod.hash}/retry" class="retry-pill-badge" data-close-prog="1">🔁 ${mWrong} sai</a>` : ""}
                  <span style="color:var(--brand-purple);">${mDone}/${mLessons.length} bài</span>
                </div>
              </div>
              <div>${rows}</div>
            `;
          })
          .join("");
        return `<div class="progress-year-divider">🎓 NĂM ${y}</div>${modsHtml}`;
      })
      .join("");

    const curUser = state.authSession && state.authSession.user;
    progressBody.innerHTML = `
      <div class="sync-prog-banner is-online">
        <span>
          ☁️ Đang đồng bộ đám mây: <strong>${escapeHtml(curUser ? curUser.display_name : "")}</strong>
          ${curUser ? ` (<code>@${escapeHtml(curUser.username)}</code>)` : ""}
        </span>
        <button type="button" class="action-btn" id="prog-open-sync-btn" style="padding:5px 11px; font-size:12.5px;">
          Tài khoản &amp; Đồng bộ →
        </button>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:baseline;">
        <strong>Tổng tiến độ toàn bộ các Năm học</strong>
        <span style="font-size:18px; font-weight:800; color:var(--brand-purple);">${done}/${total} bài (${pct}%)</span>
      </div>
      <div class="progress-bar-wrap">
        <div class="progress-bar-inner" style="width:${pct}%"></div>
      </div>
      ${
        totalWrong > 0
          ? `<div style="margin-bottom:14px; display:flex; justify-content:space-between; align-items:center; background:#fef2f2; border:1px solid #fecaca; padding:10px 14px; border-radius:12px;">
               <span style="font-size:13.5px; font-weight:700; color:#991b1b;">🔁 Đang nhớ ${totalWrong} câu trắc nghiệm từng chọn sai</span>
               <a href="${getModule(state.activeModuleId).hash}/retry" class="action-btn" style="padding:5px 11px; font-size:12.5px; color:#dc2626;" data-close-prog="1">Làm lại ngay →</a>
             </div>`
          : ""
      }
      <div id="progress-echarts-slot"></div>
      ${moduleSectionsHtml}
    `;

    progressBody.querySelectorAll("[data-close-prog]").forEach((el) => {
      el.addEventListener("click", () => progressModal.classList.add("hidden"));
    });
    const progSyncBtn = document.getElementById("prog-open-sync-btn");
    if (progSyncBtn) {
      progSyncBtn.addEventListener("click", () => {
        progressModal.classList.add("hidden");
        openSyncModal();
      });
    }

    progressModal.classList.remove("hidden");
    if (window.UIUpgrade) window.UIUpgrade.onProgressOpened();
  }

  // --------------------------------------------------------------------------
  // Quiz Result Scoreboard Modal (10-Point Scale)
  // --------------------------------------------------------------------------
  const quizResultModal = document.getElementById("quiz-result-modal");
  const quizResultEyebrow = document.getElementById("quiz-result-eyebrow");
  const quizResultTitle = document.getElementById("quiz-result-modal-title");
  const quizResultBody = document.getElementById("quiz-result-modal-body");

  function closeQuizResultModal() {
    if (quizResultModal) quizResultModal.classList.add("hidden");
  }

  function openQuizResultModal(title, stats, actions) {
    if (!quizResultModal || !quizResultBody) return;
    const isComplete = stats.answered >= stats.total && stats.total > 0;
    const isSubmittedExam = Boolean(actions && typeof actions.elapsedSec === "number");
    const mainScore = isComplete || isSubmittedExam ? stats.score10Total : stats.score10Answered;
    const grade = getGradeInfo(mainScore);
    const pctFill = Math.max(0, Math.min(100, (mainScore / 10) * 100));

    quizResultEyebrow.textContent = isSubmittedExam
      ? `ĐÃ XÁC NHẬN NỘP BÀI • ⏱ ${formatDuration(actions.elapsedSec)} • THANG ĐIỂM 10`
      : isComplete
        ? "HOÀN THÀNH BÀI LÀM • THANG ĐIỂM 10"
        : `CHẤM ĐIỂM TẠM THỜI (${stats.answered}/${stats.total} CÂU ĐÃ LÀM) • THANG ĐIỂM 10`;
    quizResultTitle.textContent = title;

    const subScoreHtml = isSubmittedExam && stats.unanswered > 0
      ? `<div class="result-subscore-note">
           Đã trả lời <strong>${stats.answered}/${stats.total} câu</strong> (bỏ trống ${stats.unanswered} câu — tính 0 điểm câu bỏ trống trên tổng ${stats.total} câu).
         </div>`
      : !isComplete && !isSubmittedExam
        ? `<div class="result-subscore-note">
             Điểm trên tính theo <strong>${stats.answered} câu đã trả lời</strong> (còn ${stats.unanswered} câu chưa làm; nếu quy đổi trên toàn bộ ${stats.total} câu của mục: <strong>${stats.score10Total.toFixed(2)} / 10</strong>).
           </div>`
        : "";

    const breakdownHtml =
      stats.byLesson && stats.byLesson.length > 1
        ? `
          <div class="result-breakdown-box">
            <div class="result-breakdown-title">📊 Phân tích chi tiết theo bài học (${stats.byLesson.length} bài)</div>
            <div class="result-breakdown-list">
              ${stats.byLesson
                .map((b) => {
                  const s10 = b.total > 0 ? ((b.correct / b.total) * 10).toFixed(1) : "0.0";
                  const pct = b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0;
                  const barColor = pct >= 80 ? "#16a34a" : pct >= 55 ? "#2563eb" : "#ef4444";
                  return `
                    <div class="result-bd-row">
                      <div class="result-bd-head">
                        <strong>${escapeHtml(b.label)}</strong>
                        <span>${b.correct}/${b.total} (${s10}đ)</span>
                      </div>
                      <div class="result-bd-bar">
                        <div class="result-bd-fill" style="width:${pct}%; background:${barColor};"></div>
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>
        `
        : "";

    quizResultBody.innerHTML = `
      <div class="result-hero-box">
        <div class="score-ring" style="background: conic-gradient(${grade.color} ${pctFill}%, #e2e8f0 ${pctFill}% 100%);">
          <div class="score-ring-inner">
            <span class="score-ring-val" style="color:${grade.color};">${mainScore.toFixed(2)}</span>
            <span class="score-ring-max">trên 10 điểm</span>
          </div>
        </div>
        <div class="result-grade-col">
          <span class="result-grade-badge ${grade.cls}">${grade.emoji} Xếp loại: ${grade.label}</span>
          <p class="result-grade-note">${grade.note}</p>
          ${subScoreHtml}
        </div>
      </div>

      <div class="result-kpi-grid">
        <div class="result-kpi-card is-good">
          <strong>${stats.correct}/${stats.total}</strong>
          <span>✓ Câu đúng</span>
        </div>
        <div class="result-kpi-card is-bad">
          <strong>${stats.wrong}</strong>
          <span>✕ Câu sai</span>
        </div>
        <div class="result-kpi-card">
          <strong>${stats.accuracy}%</strong>
          <span>🎯 Chính xác</span>
        </div>
        <div class="result-kpi-card is-clin">
          <strong>${stats.clinTotal > 0 ? `${stats.clinCorrect}/${stats.clinTotal}` : `${stats.unanswered}`}</strong>
          <span>${stats.clinTotal > 0 ? "🩺 Câu lâm sàng" : "○ Chưa làm"}</span>
        </div>
      </div>

      ${breakdownHtml}

      <div class="result-actions">
        ${
          (stats.wrong > 0 || (isSubmittedExam && stats.unanswered > 0)) && actions && actions.onReviewWrong
            ? `<button type="button" class="action-btn" id="res-act-wrong">❌ Xem lại ${isSubmittedExam ? stats.wrong + stats.unanswered : stats.wrong} câu sai${isSubmittedExam && stats.unanswered > 0 ? "/bỏ trống" : ""}</button>`
            : ""
        }
        ${
          actions && actions.canNewMock && actions.onNewMock
            ? `<button type="button" class="action-btn is-primary" id="res-act-newmock">${escapeHtml(actions.newMockLabel || "🩺 Tạo đề lâm sàng mới")}</button>`
            : ""
        }
        ${
          actions && actions.onSecondary
            ? `<button type="button" class="action-btn" id="res-act-secondary">${escapeHtml(actions.secondaryBtnLabel || "⚙️ Thiết lập lại")}</button>`
            : ""
        }
        ${
          actions && actions.onReset
            ? `<button type="button" class="action-btn" id="res-act-reset">↺ Làm lại lượt này</button>`
            : ""
        }
        <button type="button" class="action-btn" id="res-act-close">${isSubmittedExam ? "Xem toàn bộ đáp án" : "Xem lại bài làm"}</button>
      </div>
    `;

    const bWrong = document.getElementById("res-act-wrong");
    if (bWrong && actions.onReviewWrong) {
      bWrong.addEventListener("click", () => {
        closeQuizResultModal();
        actions.onReviewWrong();
      });
    }
    const bNew = document.getElementById("res-act-newmock");
    if (bNew && actions.onNewMock) {
      bNew.addEventListener("click", () => {
        closeQuizResultModal();
        actions.onNewMock();
      });
    }
    const bSec = document.getElementById("res-act-secondary");
    if (bSec && actions.onSecondary) {
      bSec.addEventListener("click", () => {
        closeQuizResultModal();
        actions.onSecondary();
      });
    }
    const bReset = document.getElementById("res-act-reset");
    if (bReset && actions.onReset) {
      bReset.addEventListener("click", () => {
        closeQuizResultModal();
        actions.onReset();
      });
    }
    const bClose = document.getElementById("res-act-close");
    if (bClose) bClose.addEventListener("click", closeQuizResultModal);

    quizResultModal.classList.remove("hidden");
  }

  // --------------------------------------------------------------------------
  // Mix Exam Submit Confirmation Modal
  // --------------------------------------------------------------------------
  const mixConfirmModal = document.getElementById("mix-confirm-modal");
  const mixConfirmBody = document.getElementById("mix-confirm-body");

  function closeMixConfirmModal() {
    if (mixConfirmModal) mixConfirmModal.classList.add("hidden");
  }

  function openMixConfirmModal(answered, total, blankCount, onConfirm) {
    if (!mixConfirmModal || !mixConfirmBody) {
      onConfirm();
      return;
    }
    mixConfirmBody.innerHTML = `
      <div class="confirm-stats-row">
        <span class="confirm-stat-pill">✓ Đã chọn: ${answered}/${total} câu</span>
        ${blankCount > 0 ? `<span class="confirm-stat-pill is-warn">⚠️ Còn bỏ trống: ${blankCount} câu</span>` : `<span class="confirm-stat-pill" style="background:#dcfce7; color:#166534;">🎉 Đã hoàn thành 100%</span>`}
      </div>
      <p>
        ${
          blankCount > 0
            ? `Bạn vẫn còn <strong>${blankCount} câu chưa chọn đáp án</strong> (các câu bỏ trống sẽ tính 0 điểm). Sau khi xác nhận nộp bài, hệ thống sẽ khóa bài làm, mở toàn bộ đáp án kèm giải thích sách và chấm điểm trên thang 10.`
            : `Bạn đã chọn đủ <strong>${total}/${total} câu</strong>. Sau khi xác nhận nộp bài, hệ thống sẽ mở toàn bộ đáp án đúng/sai kèm giải thích trích dẫn sách và hiển thị bảng thống kê thang điểm 10.`
        }
      </p>
      <div class="confirm-actions">
        <button type="button" class="action-btn" id="mix-confirm-cancel">← Quay lại kiểm tra</button>
        <button type="button" class="mix-submit-btn" id="mix-confirm-ok">✅ Xác nhận đã làm xong</button>
      </div>
    `;

    document.getElementById("mix-confirm-cancel").addEventListener("click", closeMixConfirmModal);
    document.getElementById("mix-confirm-ok").addEventListener("click", () => {
      closeMixConfirmModal();
      onConfirm();
    });
    mixConfirmModal.classList.remove("hidden");
  }

  // --------------------------------------------------------------------------
  // Toast Utility
  // --------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(message, ctaLabel, ctaAction) {
    const toast = document.getElementById("toast");
    clearTimeout(toastTimer);
    toast.innerHTML = `<span>${escapeHtml(message)}</span>${
      ctaLabel ? `<button type="button" class="toast-cta">${escapeHtml(ctaLabel)}</button>` : ""
    }`;
    toast.classList.remove("hidden");

    if (ctaLabel && ctaAction) {
      toast.querySelector(".toast-cta").addEventListener("click", () => {
        toast.classList.add("hidden");
        ctaAction();
      });
    }

    toastTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 3600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // --------------------------------------------------------------------------
  // Mandatory Login Gate, Token Cloud Sync & Admin-Only User Management
  // --------------------------------------------------------------------------
  const authGate = document.getElementById("auth-gate");
  const authGateLoading = document.getElementById("auth-gate-loading");
  const authLoginForm = document.getElementById("auth-login-form");
  const authErrorBox = document.getElementById("auth-error-box");
  const authUsernameInput = document.getElementById("auth-username-input");
  const authPasswordInput = document.getElementById("auth-password-input");
  const authSubmitBtn = document.getElementById("auth-submit-btn");
  const authTogglePassBtn = document.getElementById("auth-toggle-pass-btn");

  const syncModal = document.getElementById("sync-modal");
  const syncModalBody = document.getElementById("sync-modal-body");
  const adminModal = document.getElementById("admin-modal");
  const adminModalBody = document.getElementById("admin-modal-body");
  let cloudPushTimer = null;

  function setAuthGateError(msg) {
    if (!authErrorBox) return;
    if (!msg) {
      authErrorBox.classList.add("hidden");
      authErrorBox.textContent = "";
    } else {
      authErrorBox.classList.remove("hidden");
      authErrorBox.textContent = `⚠️ ${msg}`;
    }
  }

  function showAuthGate(errorMsg, isLoading) {
    document.body.classList.add("is-auth-locked");
    if (authGate) authGate.classList.remove("hidden");
    if (authGateLoading) authGateLoading.classList.toggle("hidden", !isLoading);
    if (authLoginForm) authLoginForm.classList.toggle("hidden", Boolean(isLoading));
    setAuthGateError(errorMsg || "");
    closeSearchModal();
    if (progressModal) progressModal.classList.add("hidden");
    if (infoModal) infoModal.classList.add("hidden");
    closeQuizResultModal();
    closeMixConfirmModal();
    closeSyncModal();
    closeAdminModal();
    const root = document.getElementById("app-root");
    if (root) root.innerHTML = "";
    if (!isLoading && authUsernameInput) {
      setTimeout(() => authUsernameInput.focus(), 40);
    }
  }

  function hideAuthGate() {
    document.body.classList.remove("is-auth-locked");
    if (authGate) authGate.classList.add("hidden");
    setAuthGateError("");
  }

  function clearLocalStudyState() {
    state.completed = new Set();
    state.wrongBank = {};
    state.mixHistory = [];
    state.autoScroll = true;
    state.quizSessions = {};
    state.mixExamByModule = createModuleMap(() => createMixExamState());
    try {
      localStorage.removeItem(STORAGE_DONE_KEY);
      localStorage.removeItem(STORAGE_WRONG_KEY);
      localStorage.removeItem(STORAGE_MIX_HISTORY_KEY);
    } catch {
      // Ignore storage issues
    }
  }

  function updateSyncTopbar() {
    const btn = document.getElementById("open-sync-btn");
    const dot = document.getElementById("nav-sync-dot");
    const lbl = document.getElementById("nav-sync-label");
    const admBtn = document.getElementById("open-admin-btn");
    const sess = state.authSession;
    const isAdmin = Boolean(sess && sess.user && sess.user.role === "admin");

    if (admBtn) {
      admBtn.classList.toggle("hidden", !isAdmin);
    }
    if (!btn || !dot || !lbl) return;

    btn.classList.toggle("is-connected", Boolean(sess));
    dot.className = "sync-dot";
    if (!sess || !sess.user) {
      lbl.textContent = "TÀI KHOẢN";
    } else {
      lbl.textContent = sess.user.display_name || sess.user.username;
      if (state.syncStatus === "syncing") dot.classList.add("is-syncing");
      else if (state.syncStatus === "error") dot.classList.add("is-error");
      else dot.classList.add("is-online");
    }
  }

  function buildSyncPayload() {
    return {
      version: 1,
      completed: [...state.completed],
      wrongBank: state.wrongBank,
      mixHistory: state.mixHistory.slice(0, 80),
      autoScroll: Boolean(state.autoScroll),
      clientUpdatedAt: Date.now()
    };
  }

  function persistLocalWithoutCloudPush() {
    try {
      localStorage.setItem(STORAGE_DONE_KEY, JSON.stringify([...state.completed]));
      localStorage.setItem(STORAGE_WRONG_KEY, JSON.stringify(state.wrongBank));
      localStorage.setItem(STORAGE_MIX_HISTORY_KEY, JSON.stringify(state.mixHistory.slice(0, 80)));
      localStorage.setItem(STORAGE_AUTOSCROLL_KEY, JSON.stringify(Boolean(state.autoScroll)));
    } catch {
      // Ignore storage issues
    }
    updateTopBadges();
  }

  function applyCloudData(cloudData, mode) {
    const src = cloudData && typeof cloudData === "object" ? cloudData : {};
    const hasCompleted = Array.isArray(src.completed);
    const hasWrong = src.wrongBank && typeof src.wrongBank === "object" && !Array.isArray(src.wrongBank);
    const hasHist = Array.isArray(src.mixHistory);

    if (mode === "replace") {
      state.completed = new Set(hasCompleted ? src.completed : []);
      state.wrongBank = hasWrong ? { ...src.wrongBank } : {};
      state.mixHistory = hasHist ? src.mixHistory.slice(0, 80) : [];
      state.autoScroll = typeof src.autoScroll === "boolean" ? src.autoScroll : true;
      state.quizSessions = {};
      state.mixExamByModule = createModuleMap(() => createMixExamState());
    } else {
      if (!hasCompleted && !hasWrong && !hasHist && typeof src.autoScroll !== "boolean") {
        return false;
      }
      if (hasCompleted) src.completed.forEach((id) => state.completed.add(id));
      if (hasWrong) {
        Object.keys(src.wrongBank).forEach((uid) => {
          const cw = src.wrongBank[uid];
          const lw = state.wrongBank[uid];
          if (!lw) state.wrongBank[uid] = cw;
          else {
            const cUpd = Number(cw && cw.updatedAt) || 0;
            const lUpd = Number(lw && lw.updatedAt) || 0;
            state.wrongBank[uid] = cUpd >= lUpd ? cw : lw;
          }
        });
      }
      if (hasHist) {
        const byId = new Map();
        [...state.mixHistory, ...src.mixHistory].forEach((rec) => {
          if (rec && rec.id && !byId.has(rec.id)) byId.set(rec.id, rec);
        });
        state.mixHistory = [...byId.values()]
          .sort((a, b) => (Number(b.timestamp) || 0) - (Number(a.timestamp) || 0))
          .slice(0, 80);
      }
      if (typeof src.autoScroll === "boolean") state.autoScroll = src.autoScroll;
    }

    persistLocalWithoutCloudPush();
    return true;
  }

  function handleSessionRevoked(msg) {
    clearTimeout(cloudPushTimer);
    cloudPushTimer = null;
    stopExpiryTicker();
    if (AUTH) AUTH.saveSession(null);
    state.authSession = null;
    state.syncStatus = "idle";
    state.syncDirty = false;
    clearLocalStudyState();
    updateSyncTopbar();
    updateTopBadges();
    showAuthGate(msg || "Phiên đăng nhập đã hết hạn hoặc tài khoản đã bị khóa.", false);
  }

  async function pushToCloudNow(keepalive) {
    if (!AUTH || !state.authSession || !state.authSession.token) return false;
    clearTimeout(cloudPushTimer);
    cloudPushTimer = null;
    state.syncStatus = "syncing";
    updateSyncTopbar();
    try {
      const res = await AUTH.saveData(state.authSession.token, buildSyncPayload(), Boolean(keepalive));
      if (res && res.ok) {
        state.authSession.lastSyncAt = res.updated_at || new Date().toISOString();
        state.syncDirty = false;
        state.syncStatus = "online";
        updateSyncTopbar();
        return true;
      }
      if (res && res.error && /không hợp lệ|hết hạn|bị khóa/i.test(res.error)) {
        handleSessionRevoked(res.error);
        return false;
      }
      state.syncStatus = "error";
      updateSyncTopbar();
      return false;
    } catch {
      state.syncStatus = "error";
      updateSyncTopbar();
      return false;
    }
  }

  function scheduleCloudPush() {
    if (!AUTH || !state.authSession) return;
    state.syncDirty = true;
    state.syncStatus = "syncing";
    updateSyncTopbar();
    clearTimeout(cloudPushTimer);
    cloudPushTimer = setTimeout(() => {
      pushToCloudNow(false);
    }, 800);
  }

  function completeAuthenticatedBoot(session, cloudData, serverNow) {
    if (serverNow) syncServerClock(serverNow);
    state.authSession = session;
    state.syncStatus = "online";
    state.syncDirty = false;
    applyCloudData(cloudData || {}, "replace");
    updateSyncTopbar();
    updateTopBadges();
    hideAuthGate();
    startExpiryTicker();
    render();
  }

  async function performLogout() {
    const token = state.authSession && state.authSession.token;
    clearTimeout(cloudPushTimer);
    cloudPushTimer = null;
    stopExpiryTicker();
    if (state.syncDirty && token && AUTH) {
      try {
        await AUTH.saveData(token, buildSyncPayload(), false);
      } catch {
        // Best-effort save before logout
      }
    }
    if (AUTH) await AUTH.logout(token);
    state.authSession = null;
    state.syncStatus = "idle";
    state.syncDirty = false;
    clearLocalStudyState();
    updateSyncTopbar();
    updateTopBadges();
    showAuthGate("", false);
    if (authPasswordInput) authPasswordInput.value = "";
    showToast("Đã đăng xuất an toàn.");
  }

  async function bootAuth() {
    if (!AUTH) {
      showAuthGate("Không tải được mô-đun xác thực. Vui lòng tải lại trang.", false);
      return;
    }
    const saved = AUTH.loadSession();
    if (!saved || !saved.token) {
      showAuthGate("", false);
      return;
    }
    showAuthGate("", true);
    try {
      const res = await AUTH.me(saved.token);
      if (res && res.ok && res.session) {
        completeAuthenticatedBoot(res.session, res.data, res.serverNow);
      } else {
        AUTH.saveSession(null);
        clearLocalStudyState();
        showAuthGate((res && res.error) || "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.", false);
      }
    } catch {
      // Network hiccup: show login gate with retry message
      showAuthGate("Không thể kết nối máy chủ xác thực. Kiểm tra mạng và đăng nhập lại.", false);
    }
  }

  if (authTogglePassBtn && authPasswordInput) {
    authTogglePassBtn.addEventListener("click", () => {
      const isPwd = authPasswordInput.type === "password";
      authPasswordInput.type = isPwd ? "text" : "password";
      authTogglePassBtn.textContent = isPwd ? "🙈" : "👁️";
    });
  }

  if (authLoginForm) {
    authLoginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!AUTH) return;
      const u = (authUsernameInput ? authUsernameInput.value : "").trim();
      const p = authPasswordInput ? authPasswordInput.value : "";
      if (!u || !p) {
        setAuthGateError("Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.");
        return;
      }
      setAuthGateError("");
      if (authSubmitBtn) {
        authSubmitBtn.disabled = true;
        authSubmitBtn.textContent = "⏳ Đang xác thực...";
      }
      try {
        const res = await AUTH.login(u, p);
        if (!res || !res.ok) {
          setAuthGateError((res && res.error) || "Tên đăng nhập hoặc mật khẩu không đúng.");
          if (authSubmitBtn) {
            authSubmitBtn.disabled = false;
            authSubmitBtn.textContent = "🔐 Đăng nhập vào học ngay";
          }
          return;
        }
        if (authPasswordInput) authPasswordInput.value = "";
        if (authSubmitBtn) {
          authSubmitBtn.disabled = false;
          authSubmitBtn.textContent = "🔐 Đăng nhập vào học ngay";
        }
        completeAuthenticatedBoot(res.session, res.data, res.serverNow);
        showToast(
          res.session.user.role === "admin"
            ? `Xin chào Quản trị viên ${res.session.user.display_name}!`
            : `Xin chào ${res.session.user.display_name}! Đã đồng bộ dữ liệu học tập.`
        );
      } catch (err) {
        setAuthGateError(`Lỗi kết nối máy chủ: ${err && err.message ? err.message : "Vui lòng thử lại."}`);
        if (authSubmitBtn) {
          authSubmitBtn.disabled = false;
          authSubmitBtn.textContent = "🔐 Đăng nhập vào học ngay";
        }
      }
    });
  }

  function exportBackupJson() {
    const payload = buildSyncPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `web-trac-nghiem-backup-${stamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Đã tải file sao lưu .json về máy!");
  }

  function importBackupJsonFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        const applied = applyCloudData(parsed, "merge");
        if (!applied) {
          showToast("File JSON không đúng định dạng sao lưu của Web Trắc Nghiệm.");
          return;
        }
        await pushToCloudNow(false);
        render();
        renderSyncModalBody();
        showToast("Khôi phục dữ liệu từ file sao lưu & đồng bộ đám mây thành công!");
      } catch {
        showToast("Không thể đọc file JSON sao lưu.");
      }
    };
    reader.readAsText(file, "utf-8");
  }

  function closeSyncModal() {
    if (syncModal) syncModal.classList.add("hidden");
  }

  function openSyncModal() {
    if (!state.authSession || !syncModal || !syncModalBody) return;
    renderSyncModalBody();
    syncModal.classList.remove("hidden");
  }

  function renderSyncModalBody(pwdFeedback) {
    if (!syncModalBody || !state.authSession || !state.authSession.user) return;
    const sess = state.authSession;
    const u = sess.user;
    const isAdmin = u.role === "admin";
    const totalLessons = getAllLessonsAllModules().length;
    const doneCount = getAllLessonsAllModules().filter((l) => state.completed.has(l.id)).length;
    const wrongCount = getWrongCountAll();
    const histCount = state.mixHistory.length;
    const lastSyncText = sess.lastSyncAt ? formatDateTime(new Date(sess.lastSyncAt).getTime()) : "Vừa xong";
    const statusLabel =
      state.syncStatus === "syncing"
        ? "⏳ Đang đồng bộ..."
        : state.syncStatus === "error"
          ? "⚠️ Chờ kết nối lại"
          : "✓ Đã đồng bộ tự động";

    const fbHtml = pwdFeedback
      ? pwdFeedback.ok
        ? `<div class="admin-created-banner"><strong>✓ ${escapeHtml(pwdFeedback.msg)}</strong></div>`
        : `<div class="sync-error-box">⚠️ ${escapeHtml(pwdFeedback.msg)}</div>`
      : "";

    const expState = computeExpiryState(u.expires_at, isAdmin);
    const expiryBannerHtml = `
      <div class="sync-expiry-banner ${expState.pillCls}">
        <div>
          <div style="font-size:13px; font-weight:800; color:var(--text);">⏱ Thời hạn sử dụng tài khoản</div>
          <div style="font-size:12.5px; color:var(--text-muted); margin-top:2px;">${escapeHtml(expState.detail)}</div>
        </div>
        <span class="expiry-pill ${expState.pillCls}" ${!isAdmin && u.expires_at ? `data-expiry-countdown="${escapeHtml(u.expires_at)}"` : ""}>${escapeHtml(expState.label)}</span>
      </div>
    `;

    syncModalBody.innerHTML = `
      <div class="sync-account-card">
        <div>
          <div class="sync-account-name">${isAdmin ? "👑" : "🎓"} ${escapeHtml(u.display_name)}</div>
          <div class="sync-account-meta">
            Tài khoản: <code>@${escapeHtml(u.username)}</code> • ${statusLabel} (${escapeHtml(lastSyncText)})
          </div>
        </div>
        <span class="admin-role-pill ${isAdmin ? "is-admin" : "is-student"}">${isAdmin ? "👑 Quản trị viên" : "🎓 Học viên"}</span>
      </div>
      ${expiryBannerHtml}

      <div class="sync-stats-row">
        <div class="sync-stat-box">
          <strong>${doneCount}/${totalLessons}</strong>
          <span>Bài đã học</span>
        </div>
        <div class="sync-stat-box">
          <strong>${wrongCount}</strong>
          <span>Câu sai đang nhớ</span>
        </div>
        <div class="sync-stat-box">
          <strong>${histCount}</strong>
          <span>Lịch sử trộn đề</span>
        </div>
      </div>

      <div class="sync-actions-row">
        <button type="button" class="action-btn is-primary" id="sync-now-btn">🔄 Đồng bộ ngay</button>
        ${isAdmin ? `<button type="button" class="action-btn" id="sync-open-admin-btn" style="color:#5b21b6; border-color:#c4b5fd;">👑 Mở trang Quản trị</button>` : ""}
        <button type="button" class="action-btn" id="sync-logout-btn" style="color:#b91c1c;">🚪 Đăng xuất</button>
      </div>

      <hr class="sync-divider" />

      <div class="sync-backup-box">
        <div class="sync-backup-title">🔑 Đổi mật khẩu của bạn</div>
        ${fbHtml}
        <form class="sync-form" id="change-own-pwd-form">
          <input type="password" id="own-old-pwd" class="sync-input" placeholder="Mật khẩu hiện tại" autocomplete="current-password" required />
          <input type="password" id="own-new-pwd" class="sync-input" placeholder="Mật khẩu mới (tối thiểu 6 ký tự)" minlength="6" maxlength="72" autocomplete="new-password" required />
          <button type="submit" class="action-btn is-primary" id="own-pwd-submit" style="align-self:flex-start;">💾 Lưu mật khẩu mới</button>
        </form>
      </div>

      <hr class="sync-divider" />

      <div class="sync-backup-box">
        <div class="sync-backup-title">💾 Sao lưu thủ công (File .json)</div>
        <div class="sync-actions-row">
          <button type="button" class="action-btn" id="sync-export-json-btn">📤 Tải file sao lưu .json</button>
          <label class="action-btn" for="sync-import-json-input" style="cursor:pointer;">📥 Khôi phục từ .json</label>
          <input type="file" id="sync-import-json-input" accept="application/json,.json" style="display:none;" />
        </div>
      </div>
    `;

    const syncNowBtn = document.getElementById("sync-now-btn");
    if (syncNowBtn) {
      syncNowBtn.addEventListener("click", async () => {
        syncNowBtn.disabled = true;
        syncNowBtn.textContent = "⏳ Đang đồng bộ...";
        try {
          const pulled = await AUTH.me(state.authSession.token);
          if (pulled && pulled.ok) {
            if (pulled.serverNow) syncServerClock(pulled.serverNow);
            if (pulled.session && pulled.session.user) {
              state.authSession.user = pulled.session.user;
            }
            applyCloudData(pulled.data, "merge");
          } else if (pulled && pulled.error) {
            handleSessionRevoked(pulled.error);
            return;
          }
          const ok = await pushToCloudNow(false);
          render();
          renderSyncModalBody();
          showToast(ok ? "Đã đồng bộ dữ liệu 2 chiều với Supabase thành công!" : "Không thể kết nối máy chủ đồng bộ.");
        } catch {
          renderSyncModalBody();
          showToast("Không thể kết nối máy chủ đồng bộ lúc này.");
        }
      });
    }

    const openAdmFromSync = document.getElementById("sync-open-admin-btn");
    if (openAdmFromSync) {
      openAdmFromSync.addEventListener("click", () => {
        closeSyncModal();
        openAdminModal();
      });
    }

    const logoutBtn = document.getElementById("sync-logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        performLogout();
      });
    }

    const pwdForm = document.getElementById("change-own-pwd-form");
    if (pwdForm) {
      pwdForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const oldP = document.getElementById("own-old-pwd").value;
        const newP = document.getElementById("own-new-pwd").value;
        const btn = document.getElementById("own-pwd-submit");
        btn.disabled = true;
        btn.textContent = "⏳ Đang cập nhật...";
        try {
          const res = await AUTH.changeOwnPassword(state.authSession.token, oldP, newP);
          if (res && res.ok) {
            renderSyncModalBody({ ok: true, msg: "Đổi mật khẩu thành công! Các phiên trên thiết bị khác đã được đăng xuất." });
          } else {
            renderSyncModalBody({ ok: false, msg: (res && res.error) || "Không thể đổi mật khẩu." });
          }
        } catch (err) {
          renderSyncModalBody({ ok: false, msg: err && err.message ? err.message : "Lỗi kết nối." });
        }
      });
    }

    const expBtn = document.getElementById("sync-export-json-btn");
    if (expBtn) expBtn.addEventListener("click", exportBackupJson);
    const impInput = document.getElementById("sync-import-json-input");
    if (impInput) {
      impInput.addEventListener("change", (e) => {
        const f = e.target.files && e.target.files[0];
        if (f) importBackupJsonFile(f);
        e.target.value = "";
      });
    }
  }

  // --------------------------------------------------------------------------
  // Admin-Only User Management Modal (#admin-modal)
  // --------------------------------------------------------------------------
  function generateStrongPassword() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
    let out = "";
    const arr = new Uint32Array(10);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(arr);
      for (let i = 0; i < 10; i++) out += chars[arr[i] % chars.length];
    } else {
      for (let i = 0; i < 10; i++) out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
  }

  function closeAdminModal() {
    if (adminModal) adminModal.classList.add("hidden");
  }

  async function openAdminModal() {
    if (!state.authSession || !state.authSession.user || state.authSession.user.role !== "admin") {
      showToast("Chỉ Quản trị viên (Admin) mới có quyền mở trang Quản trị.");
      return;
    }
    if (!adminModal || !adminModalBody) return;
    state.adminState.resetTargetId = null;
    state.adminState.expiryTargetId = null;
    state.adminState.confirmDeleteId = null;
    adminModal.classList.remove("hidden");
    await refreshAdminUsers();
  }

  async function refreshAdminUsers(errorMsg) {
    if (!state.authSession || state.authSession.user.role !== "admin") return;
    state.adminState.loading = true;
    renderAdminModalBody(errorMsg);
    try {
      const res = await AUTH.adminListUsers(state.authSession.token);
      state.adminState.loading = false;
      if (res && res.ok) {
        if (res.server_now) syncServerClock(res.server_now);
        state.adminState.users = Array.isArray(res.users) ? res.users : [];
        renderAdminModalBody(errorMsg);
      } else {
        renderAdminModalBody((res && res.error) || "Không tải được danh sách tài khoản.");
      }
    } catch (err) {
      state.adminState.loading = false;
      renderAdminModalBody(err && err.message ? err.message : "Lỗi kết nối máy chủ.");
    }
  }

  function renderAdminModalBody(errorMsg) {
    if (!adminModalBody || !state.authSession) return;
    const adm = state.adminState;
    const selfId = state.authSession.user.id;
    const totalLessonsAll = getAllLessonsAllModules().length;
    const totalUsers = adm.users.length;
    const expiredCount = adm.users.filter((u) => computeExpiryState(u.expires_at, u.role === "admin").status === "expired").length;
    const activeCount = adm.users.filter((u) => u.is_active && computeExpiryState(u.expires_at, u.role === "admin").status !== "expired").length;
    const lockedCount = adm.users.filter((u) => !u.is_active).length;
    const q = (adm.query || "").trim().toLowerCase();

    const filtered = adm.users.filter((u) => {
      if (!q) return true;
      return (
        String(u.username || "").toLowerCase().includes(q) ||
        String(u.display_name || "").toLowerCase().includes(q) ||
        String(u.note || "").toLowerCase().includes(q)
      );
    });

    const siteUrl = window.location.origin + window.location.pathname;
    const createdBannerHtml = adm.lastCreatedCred
      ? `
        <div class="admin-created-banner">
          <strong>✓ ${escapeHtml(adm.lastCreatedCred.actionLabel)}</strong>
          <div class="admin-cred-box">
            <div>🌐 Link web: <code>${escapeHtml(siteUrl)}</code></div>
            <div>👤 Tên đăng nhập: <strong>${escapeHtml(adm.lastCreatedCred.username)}</strong> (${escapeHtml(adm.lastCreatedCred.displayName)})</div>
            <div>🔑 Mật khẩu: <strong>${escapeHtml(adm.lastCreatedCred.password)}</strong></div>
            ${adm.lastCreatedCred.expiryLabel ? `<div>⏱ Thời hạn: <strong>${escapeHtml(adm.lastCreatedCred.expiryLabel)}</strong></div>` : ""}
          </div>
          <div class="sync-actions-row">
            <button type="button" class="action-btn is-primary" id="admin-copy-cred-btn">📋 Copy thông tin gửi Zalo</button>
            <button type="button" class="action-btn" id="admin-dismiss-cred-btn">Ẩn thông báo</button>
          </div>
        </div>
      `
      : "";

    const usersListHtml = adm.loading
      ? `<div class="empty-state" style="padding:20px;">⏳ Đang tải danh sách tài khoản...</div>`
      : !filtered.length
        ? `<div class="empty-state" style="padding:20px;">Không có tài khoản nào khớp bộ lọc.</div>`
        : filtered
            .map((u) => {
              const isSelf = u.id === selfId;
              const isAdminRow = u.role === "admin";
              const expSt = computeExpiryState(u.expires_at, isAdminRow);
              const isExpiredRow = expSt.status === "expired";
              const lastLogin = u.last_login_at
                ? formatDateTime(new Date(u.last_login_at).getTime())
                : "Chưa đăng nhập";
              const isResetOpen = adm.resetTargetId === u.id;
              const isExpiryOpen = adm.expiryTargetId === u.id && !isAdminRow;
              const isDelConfirm = adm.confirmDeleteId === u.id;
              const defaultCustomVal = toDatetimeLocalValue(
                u.expires_at && Date.parse(u.expires_at) > getServerNowMs()
                  ? Date.parse(u.expires_at)
                  : getServerNowMs() + 30 * 86400 * 1000
              );

              return `
                <div class="admin-user-row ${!u.is_active ? "is-locked" : isExpiredRow ? "is-expired-row" : ""}">
                  <div class="admin-user-top">
                    <div>
                      <div class="admin-user-name">
                        <span>${escapeHtml(u.display_name)}</span>
                        <code style="font-size:12px; color:#475569;">@${escapeHtml(u.username)}</code>
                        <span class="admin-role-pill ${isAdminRow ? "is-admin" : "is-student"}">${isAdminRow ? "👑 Admin" : "🎓 Học viên"}</span>
                        <span class="expiry-pill ${expSt.pillCls}" title="${escapeHtml(expSt.detail)}" ${!isAdminRow && u.expires_at ? `data-expiry-countdown="${escapeHtml(u.expires_at)}"` : ""}>${escapeHtml(expSt.label)}</span>
                        ${!u.is_active ? `<span class="admin-role-pill is-locked">🔒 Đã khóa</span>` : ""}
                        ${isSelf ? `<span class="done-badge">Bạn</span>` : ""}
                      </div>
                      <div class="admin-user-meta">
                        📘 ${u.completed_count || 0}/${totalLessonsAll} bài • 🔁 ${u.wrong_count || 0} câu sai • 📊 ${u.history_count || 0} đề thi • 🕒 ${escapeHtml(lastLogin)}
                        ${!isAdminRow && u.expires_at ? ` • 📅 ${escapeHtml(expSt.detail)}` : ""}
                        ${u.note ? ` • 📝 ${escapeHtml(u.note)}` : ""}
                      </div>
                    </div>
                    <div class="admin-user-actions">
                      ${
                        !isSelf
                          ? `
                            ${!isAdminRow ? `<button type="button" class="action-btn ${isExpiryOpen ? "is-primary" : ""}" data-adm-expiry="${u.id}" style="padding:6px 10px; font-size:12.5px;">⏱ Thời hạn</button>` : ""}
                            <button type="button" class="action-btn" data-adm-reset="${u.id}" style="padding:6px 10px; font-size:12.5px;">🔑 Đặt lại MK</button>
                            <button type="button" class="action-btn" data-adm-toggle="${u.id}" data-adm-next="${u.is_active ? "0" : "1"}" style="padding:6px 10px; font-size:12.5px;">
                              ${u.is_active ? "🔒 Khóa" : "🔓 Mở khóa"}
                            </button>
                            ${
                              isDelConfirm
                                ? `<button type="button" class="action-btn" data-adm-del-confirm="${u.id}" style="padding:6px 10px; font-size:12.5px; background:#dc2626; color:#ffffff; border-color:#dc2626;">✓ Xác nhận xóa</button>
                                   <button type="button" class="action-btn" data-adm-del-cancel="1" style="padding:6px 10px; font-size:12.5px;">Hủy</button>`
                                : `<button type="button" class="action-btn" data-adm-del="${u.id}" style="padding:6px 10px; font-size:12.5px; color:#b91c1c;">🗑️ Xóa</button>`
                            }
                          `
                          : `<span style="font-size:12px; color:var(--text-muted); font-weight:700;">Tài khoản hiện tại (Vĩnh viễn)</span>`
                      }
                    </div>
                  </div>
                  ${
                    isExpiryOpen
                      ? `
                        <div class="admin-inline-expiry" data-adm-expiry-box="${u.id}">
                          <div style="font-size:12.5px; font-weight:700; color:#334155;">
                            ⏱ Cài đặt / Gia hạn thời gian sử dụng cho <strong>@${escapeHtml(u.username)}</strong> (hết giờ tài khoản tự vô hiệu hóa, không bị xóa dữ liệu):
                          </div>
                          <div class="admin-expiry-presets">
                            <button type="button" class="action-btn" data-adm-exp-preset="${u.id}" data-days="7">+7 ngày</button>
                            <button type="button" class="action-btn is-primary" data-adm-exp-preset="${u.id}" data-days="30">+1 tháng (30 ngày)</button>
                            <button type="button" class="action-btn" data-adm-exp-preset="${u.id}" data-days="90">+3 tháng</button>
                            <button type="button" class="action-btn" data-adm-exp-preset="${u.id}" data-days="180">+6 tháng</button>
                            <button type="button" class="action-btn" data-adm-exp-preset="${u.id}" data-days="365">+1 năm</button>
                            <button type="button" class="action-btn" data-adm-exp-preset="${u.id}" data-days="permanent">∞ Vĩnh viễn</button>
                            <button type="button" class="action-btn" data-adm-exp-preset="${u.id}" data-days="expire_now" style="color:#b91c1c;">⏹ Hết hạn ngay</button>
                          </div>
                          <form class="admin-expiry-custom-row" data-adm-exp-form="${u.id}">
                            <label style="font-size:12px; font-weight:700; color:#475569;">Hoặc chọn ngày giờ cụ thể:</label>
                            <input type="datetime-local" class="sync-input" name="custom_exp" value="${escapeHtml(defaultCustomVal)}" required />
                            <button type="submit" class="action-btn is-primary" style="padding:6px 12px; font-size:12.5px;">💾 Lưu mốc này</button>
                            <button type="button" class="action-btn" data-adm-exp-cancel="1" style="padding:6px 10px; font-size:12.5px;">Đóng</button>
                          </form>
                        </div>
                      `
                      : ""
                  }
                  ${
                    isResetOpen
                      ? `
                        <form class="admin-inline-reset" data-adm-reset-form="${u.id}" data-adm-uname="${escapeHtml(u.username)}" data-adm-dname="${escapeHtml(u.display_name)}">
                          <input type="text" class="sync-input" name="newpwd" placeholder="Mật khẩu mới (≥ 6 ký tự)" minlength="6" maxlength="72" required />
                          <button type="button" class="action-btn" data-adm-gen-inline="1" style="padding:7px 10px; font-size:12.5px;">🎲 Tạo ngẫu nhiên</button>
                          <button type="submit" class="action-btn is-primary" style="padding:7px 12px; font-size:12.5px;">💾 Lưu MK mới</button>
                          <button type="button" class="action-btn" data-adm-reset-cancel="1" style="padding:7px 10px; font-size:12.5px;">Hủy</button>
                        </form>
                      `
                      : ""
                  }
                </div>
              `;
            })
            .join("");

    const defaultNewCustomDate = toDatetimeLocalValue(getServerNowMs() + 30 * 86400 * 1000);

    adminModalBody.innerHTML = `
      ${errorMsg ? `<div class="sync-error-box">⚠️ ${escapeHtml(errorMsg)}</div>` : ""}
      ${createdBannerHtml}

      <section class="admin-section">
        <div class="admin-section-head">
          <h3>➕ Tạo tài khoản mới cho người học</h3>
          <span style="font-size:12px; color:var(--text-muted); font-weight:600;">Chỉ Admin mới tạo được tài khoản</span>
        </div>
        <form id="admin-create-form" class="sync-form">
          <div class="admin-create-grid">
            <div class="sync-field">
              <label for="adm-new-username">Tên đăng nhập (không dấu, 3–32 ký tự)</label>
              <input type="text" id="adm-new-username" class="sync-input" placeholder="vd: minh.y2" pattern="[a-zA-Z0-9._-]{3,32}" required />
            </div>
            <div class="sync-field">
              <label for="adm-new-display">Họ tên hiển thị</label>
              <input type="text" id="adm-new-display" class="sync-input" placeholder="vd: Nguyễn Văn Minh" maxlength="50" required />
            </div>
            <div class="sync-field">
              <label for="adm-new-password">Mật khẩu (≥ 6 ký tự)</label>
              <div class="admin-pass-row">
                <input type="text" id="adm-new-password" class="sync-input" placeholder="Nhập hoặc bấm Tạo..." minlength="6" maxlength="72" required />
                <button type="button" class="action-btn" id="adm-gen-pwd-btn" title="Tạo mật khẩu ngẫu nhiên">🎲 Tạo</button>
              </div>
            </div>
            <div class="sync-field">
              <label for="adm-new-role">Vai trò &amp; ghi chú</label>
              <div class="admin-pass-row">
                <select id="adm-new-role" class="sync-input" style="max-width:155px;">
                  <option value="student">🎓 Học viên</option>
                  <option value="admin">👑 Admin</option>
                </select>
                <input type="text" id="adm-new-note" class="sync-input" placeholder="Ghi chú (vd: Lớp Y2A)" maxlength="120" />
              </div>
            </div>
            <div class="sync-field" style="grid-column: 1 / -1;">
              <label for="adm-new-duration">⏱ Thời hạn sử dụng (đếm ngược tự động — Admin luôn dùng vĩnh viễn)</label>
              <div class="admin-pass-row" style="flex-wrap:wrap;">
                <select id="adm-new-duration" class="sync-input" style="max-width:260px;">
                  <option value="30" selected>⏳ 1 tháng (30 ngày)</option>
                  <option value="7">⏳ 7 ngày</option>
                  <option value="90">⏳ 3 tháng (90 ngày)</option>
                  <option value="180">⏳ 6 tháng (180 ngày)</option>
                  <option value="365">⏳ 1 năm (365 ngày)</option>
                  <option value="permanent">∞ Vĩnh viễn (không giới hạn)</option>
                  <option value="custom">📅 Chọn ngày &amp; giờ cụ thể...</option>
                </select>
                <input type="datetime-local" id="adm-new-custom-exp" class="sync-input hidden" style="max-width:230px;" value="${escapeHtml(defaultNewCustomDate)}" />
              </div>
            </div>
          </div>
          <div>
            <button type="submit" class="sync-submit-btn" id="adm-create-submit-btn" style="max-width:280px;">
              ➕ Tạo tài khoản ngay
            </button>
          </div>
        </form>
      </section>

      <section class="admin-section">
        <div class="admin-section-head">
          <h3>👥 Danh sách tài khoản (${totalUsers} tài khoản • ${activeCount} hoạt động${expiredCount > 0 ? ` • ${expiredCount} hết hạn` : ""}${lockedCount > 0 ? ` • ${lockedCount} đã khóa` : ""})</h3>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <input type="text" id="adm-search-users" class="sync-input" style="max-width:220px; padding:7px 12px; font-size:13px;" placeholder="Tìm tên, username..." value="${escapeHtml(adm.query || "")}" />
            <button type="button" class="action-btn" id="adm-refresh-btn" style="padding:7px 12px; font-size:13px;">🔄 Tải lại</button>
          </div>
        </div>
        <div class="admin-user-list">${usersListHtml}</div>
      </section>
    `;

    // Bind copy credentials button
    const copyCredBtn = document.getElementById("admin-copy-cred-btn");
    if (copyCredBtn && adm.lastCreatedCred) {
      copyCredBtn.addEventListener("click", async () => {
        const c = adm.lastCreatedCred;
        const text = `Thông tin đăng nhập Web Trắc Nghiệm:\n- Link web: ${siteUrl}\n- Tên đăng nhập: ${c.username}\n- Mật khẩu: ${c.password}${c.expiryLabel ? `\n- Thời hạn: ${c.expiryLabel}` : ""}`;
        try {
          await navigator.clipboard.writeText(text);
          showToast("Đã copy thông tin tài khoản! Bạn có thể dán gửi qua Zalo ngay.");
        } catch {
          showToast("Hãy bôi đen và copy thông tin trong khung màu xanh.");
        }
      });
    }
    const dismissCredBtn = document.getElementById("admin-dismiss-cred-btn");
    if (dismissCredBtn) {
      dismissCredBtn.addEventListener("click", () => {
        adm.lastCreatedCred = null;
        renderAdminModalBody();
      });
    }

    // Bind role & duration selector interaction (Admin is always permanent)
    const roleSel = document.getElementById("adm-new-role");
    const durSel = document.getElementById("adm-new-duration");
    const customExpInp = document.getElementById("adm-new-custom-exp");
    function syncDurationUi() {
      if (!roleSel || !durSel || !customExpInp) return;
      if (roleSel.value === "admin") {
        durSel.value = "permanent";
        durSel.disabled = true;
        customExpInp.classList.add("hidden");
      } else {
        durSel.disabled = false;
        customExpInp.classList.toggle("hidden", durSel.value !== "custom");
      }
    }
    if (roleSel) roleSel.addEventListener("change", syncDurationUi);
    if (durSel) durSel.addEventListener("change", syncDurationUi);

    // Bind generate password button
    const genBtn = document.getElementById("adm-gen-pwd-btn");
    const pwdInput = document.getElementById("adm-new-password");
    if (genBtn && pwdInput) {
      genBtn.addEventListener("click", () => {
        pwdInput.value = generateStrongPassword();
      });
    }

    // Bind create user form
    const createForm = document.getElementById("admin-create-form");
    if (createForm) {
      createForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const uVal = document.getElementById("adm-new-username").value.trim().toLowerCase();
        const dVal = document.getElementById("adm-new-display").value.trim();
        const pVal = document.getElementById("adm-new-password").value;
        const rVal = document.getElementById("adm-new-role").value;
        const nVal = document.getElementById("adm-new-note").value.trim();
        const durVal = durSel ? durSel.value : "30";
        let expiresAtIso = null;
        let expiryLabel = "Vĩnh viễn";
        if (rVal === "admin") {
          expiresAtIso = null;
          expiryLabel = "Vĩnh viễn (Admin)";
        } else if (durVal === "custom") {
          const parsed = customExpInp && customExpInp.value ? new Date(customExpInp.value).getTime() : NaN;
          if (Number.isNaN(parsed) || parsed <= getServerNowMs()) {
            renderAdminModalBody("Vui lòng chọn thời điểm hết hạn lớn hơn thời điểm hiện tại.");
            return;
          }
          expiresAtIso = new Date(parsed).toISOString();
          expiryLabel = `Đến ${formatDateTime(parsed)}`;
        } else if (durVal !== "permanent") {
          const daysNum = Number(durVal);
          const expMs = getServerNowMs() + daysNum * 86400 * 1000;
          expiresAtIso = new Date(expMs).toISOString();
          expiryLabel = `${daysNum} ngày (hết hạn lúc ${formatDateTime(expMs)})`;
        }

        const subBtn = document.getElementById("adm-create-submit-btn");
        subBtn.disabled = true;
        subBtn.textContent = "⏳ Đang tạo tài khoản...";
        try {
          const res = await AUTH.adminCreateUser(state.authSession.token, uVal, dVal, pVal, rVal, nVal, expiresAtIso);
          if (res && res.ok) {
            adm.lastCreatedCred = {
              username: uVal,
              displayName: dVal,
              password: pVal,
              role: rVal,
              expiryLabel,
              actionLabel: `Đã tạo tài khoản “${dVal}” (@${uVal}) thành công!`
            };
            showToast(`Đã tạo tài khoản @${uVal} (${expiryLabel})!`);
            await refreshAdminUsers();
          } else {
            renderAdminModalBody((res && res.error) || "Không thể tạo tài khoản.");
          }
        } catch (err) {
          renderAdminModalBody(err && err.message ? err.message : "Lỗi kết nối.");
        }
      });
    }

    // Bind search & refresh
    const searchU = document.getElementById("adm-search-users");
    if (searchU) {
      searchU.addEventListener("input", (e) => {
        adm.query = e.target.value;
        const pos = searchU.selectionStart;
        renderAdminModalBody();
        const ref = document.getElementById("adm-search-users");
        if (ref) {
          ref.focus();
          ref.setSelectionRange(pos, pos);
        }
      });
    }
    const refBtn = document.getElementById("adm-refresh-btn");
    if (refBtn) refBtn.addEventListener("click", () => refreshAdminUsers());

    // Bind expiry editor toggle & actions
    adminModalBody.querySelectorAll("[data-adm-expiry]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-adm-expiry");
        adm.expiryTargetId = adm.expiryTargetId === id ? null : id;
        adm.resetTargetId = null;
        adm.confirmDeleteId = null;
        renderAdminModalBody();
      });
    });

    adminModalBody.querySelectorAll("[data-adm-exp-cancel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        adm.expiryTargetId = null;
        renderAdminModalBody();
      });
    });

    adminModalBody.querySelectorAll("[data-adm-exp-preset]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const tid = btn.getAttribute("data-adm-exp-preset");
        const mode = btn.getAttribute("data-days");
        let expIso = null;
        let toastMsg = "Đã chuyển tài khoản sang sử dụng vĩnh viễn.";
        if (mode === "expire_now") {
          expIso = new Date(getServerNowMs() - 1000).toISOString();
          toastMsg = "Đã vô hiệu hóa (hết hạn) tài khoản — dữ liệu học tập vẫn được giữ nguyên.";
        } else if (mode !== "permanent") {
          const days = Number(mode);
          const expMs = getServerNowMs() + days * 86400 * 1000;
          expIso = new Date(expMs).toISOString();
          toastMsg = `Đã cài đặt thời hạn ${days} ngày (đến ${formatDateTime(expMs)})!`;
        }
        btn.disabled = true;
        try {
          const res = await AUTH.adminSetExpiry(state.authSession.token, tid, expIso);
          if (res && res.ok) {
            if (res.server_now) syncServerClock(res.server_now);
            adm.expiryTargetId = null;
            showToast(toastMsg);
            await refreshAdminUsers();
          } else {
            renderAdminModalBody((res && res.error) || "Không thể cập nhật thời hạn.");
          }
        } catch (err) {
          renderAdminModalBody(err && err.message ? err.message : "Lỗi kết nối.");
        }
      });
    });

    adminModalBody.querySelectorAll("[data-adm-exp-form]").forEach((form) => {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const tid = form.getAttribute("data-adm-exp-form");
        const val = form.querySelector('input[name="custom_exp"]').value;
        const parsed = val ? new Date(val).getTime() : NaN;
        if (Number.isNaN(parsed)) {
          renderAdminModalBody("Thời gian không hợp lệ.");
          return;
        }
        const expIso = new Date(parsed).toISOString();
        try {
          const res = await AUTH.adminSetExpiry(state.authSession.token, tid, expIso);
          if (res && res.ok) {
            if (res.server_now) syncServerClock(res.server_now);
            adm.expiryTargetId = null;
            showToast(`Đã cập nhật mốc hết hạn: ${formatDateTime(parsed)}!`);
            await refreshAdminUsers();
          } else {
            renderAdminModalBody((res && res.error) || "Không thể cập nhật thời hạn.");
          }
        } catch (err) {
          renderAdminModalBody(err && err.message ? err.message : "Lỗi kết nối.");
        }
      });
    });

    // Bind row actions
    adminModalBody.querySelectorAll("[data-adm-reset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-adm-reset");
        adm.resetTargetId = adm.resetTargetId === id ? null : id;
        adm.expiryTargetId = null;
        adm.confirmDeleteId = null;
        renderAdminModalBody();
      });
    });

    adminModalBody.querySelectorAll("[data-adm-reset-cancel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        adm.resetTargetId = null;
        renderAdminModalBody();
      });
    });

    adminModalBody.querySelectorAll("[data-adm-gen-inline]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const form = btn.closest("form");
        const inp = form && form.querySelector('input[name="newpwd"]');
        if (inp) inp.value = generateStrongPassword();
      });
    });

    adminModalBody.querySelectorAll("[data-adm-reset-form]").forEach((form) => {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const tid = form.getAttribute("data-adm-reset-form");
        const uname = form.getAttribute("data-adm-uname");
        const dname = form.getAttribute("data-adm-dname");
        const newPwd = form.querySelector('input[name="newpwd"]').value;
        const res = await AUTH.adminResetPassword(state.authSession.token, tid, newPwd);
        if (res && res.ok) {
          adm.resetTargetId = null;
          adm.lastCreatedCred = {
            username: uname,
            displayName: dname,
            password: newPwd,
            actionLabel: `Đã đặt lại mật khẩu mới cho @${uname} (các phiên cũ đã bị đăng xuất)!`
          };
          showToast(`Đã đổi mật khẩu cho @${uname}!`);
          await refreshAdminUsers();
        } else {
          renderAdminModalBody((res && res.error) || "Không thể đặt lại mật khẩu.");
        }
      });
    });

    adminModalBody.querySelectorAll("[data-adm-toggle]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const tid = btn.getAttribute("data-adm-toggle");
        const nextActive = btn.getAttribute("data-adm-next") === "1";
        btn.disabled = true;
        const res = await AUTH.adminToggleActive(state.authSession.token, tid, nextActive);
        if (res && res.ok) {
          showToast(nextActive ? "Đã mở khóa tài khoản." : "Đã khóa tài khoản & thu hồi toàn bộ phiên đăng nhập.");
          await refreshAdminUsers();
        } else {
          renderAdminModalBody((res && res.error) || "Không thể cập nhật trạng thái tài khoản.");
        }
      });
    });

    adminModalBody.querySelectorAll("[data-adm-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        adm.confirmDeleteId = btn.getAttribute("data-adm-del");
        adm.resetTargetId = null;
        renderAdminModalBody();
      });
    });

    adminModalBody.querySelectorAll("[data-adm-del-cancel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        adm.confirmDeleteId = null;
        renderAdminModalBody();
      });
    });

    adminModalBody.querySelectorAll("[data-adm-del-confirm]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const tid = btn.getAttribute("data-adm-del-confirm");
        btn.disabled = true;
        const res = await AUTH.adminDeleteUser(state.authSession.token, tid);
        if (res && res.ok) {
          adm.confirmDeleteId = null;
          showToast("Đã xóa tài khoản vĩnh viễn.");
          await refreshAdminUsers();
        } else {
          renderAdminModalBody((res && res.error) || "Không thể xóa tài khoản.");
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // Academic Year Selector (Năm 2 – Năm 6) in Topbar
  // --------------------------------------------------------------------------
  const navYearWrap = document.getElementById("nav-year-wrap");
  const navYearBtn = document.getElementById("nav-year-btn");
  const navYearLabel = document.getElementById("nav-year-label");
  const navYearMenu = document.getElementById("nav-year-menu");

  function closeYearMenu() {
    if (navYearMenu) navYearMenu.classList.add("hidden");
    if (navYearBtn) navYearBtn.setAttribute("aria-expanded", "false");
  }

  function selectAcademicYear(year) {
    const y = ACADEMIC_YEARS.includes(Number(year)) ? Number(year) : 2;
    state.selectedYear = y;
    try {
      localStorage.setItem(STORAGE_YEAR_KEY, JSON.stringify(y));
    } catch {
      // Ignore storage issues
    }
    closeYearMenu();
    updateYearSelectorUI();
    navigate("#home");
  }

  function updateYearSelectorUI() {
    if (navYearLabel) {
      navYearLabel.textContent = `Năm học: Năm ${state.selectedYear}`;
    }
    if (!navYearMenu) return;
    navYearMenu.innerHTML = ACADEMIC_YEARS.map((y) => {
      const mods = getModulesForYear(y);
      const isActive = y === state.selectedYear;
      const subText = mods.length
        ? mods.map((m) => m.name).join(" • ")
        : "Sắp cập nhật tài liệu";
      const badgeText = mods.length ? `${mods.length} môn` : "Trống";
      return `
        <button
          type="button"
          class="nav-year-opt ${isActive ? "active" : ""}"
          data-year-opt="${y}"
          role="option"
          aria-selected="${isActive ? "true" : "false"}"
        >
          <span class="nav-year-opt-main">
            <span class="nav-year-opt-title">${isActive ? "✓ " : ""}Năm ${y}</span>
            <span class="nav-year-opt-sub">${escapeHtml(subText)}</span>
          </span>
          <span class="nav-year-opt-badge ${mods.length ? "has-data" : ""}">${badgeText}</span>
        </button>
      `;
    }).join("");

    navYearMenu.querySelectorAll("[data-year-opt]").forEach((optBtn) => {
      optBtn.addEventListener("click", () => {
        selectAcademicYear(Number(optBtn.getAttribute("data-year-opt")));
      });
    });
  }

  if (navYearBtn && navYearMenu) {
    navYearBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!state.authSession) return;
      const opening = navYearMenu.classList.contains("hidden");
      updateYearSelectorUI();
      navYearMenu.classList.toggle("hidden", !opening);
      navYearBtn.setAttribute("aria-expanded", opening ? "true" : "false");
    });
    document.addEventListener("click", (e) => {
      if (navYearWrap && !navYearWrap.contains(e.target)) {
        closeYearMenu();
      }
    });
  }

  // --------------------------------------------------------------------------
  // Event Listeners & Boot
  // --------------------------------------------------------------------------
  document.getElementById("open-search-btn").addEventListener("click", () => {
    if (state.authSession) openSearchModal();
  });
  document.getElementById("close-search-btn").addEventListener("click", closeSearchModal);
  searchInput.addEventListener("input", (e) => renderSearchResults(e.target.value));
  searchModal.addEventListener("click", (e) => {
    if (e.target === searchModal) closeSearchModal();
  });

  document.getElementById("open-progress-btn").addEventListener("click", () => {
    if (state.authSession) openProgressModal();
  });
  document.getElementById("close-progress-btn").addEventListener("click", () => progressModal.classList.add("hidden"));
  progressModal.addEventListener("click", (e) => {
    if (e.target === progressModal) progressModal.classList.add("hidden");
  });

  function applyThemeMode(mode) {
    const isDark = mode === "dark";
    state.themeMode = isDark ? "dark" : "light";
    state.darkReader = isDark;
    document.documentElement.classList.toggle("dark-mode", isDark);
    const metaTheme = document.getElementById("meta-theme-color");
    if (metaTheme) metaTheme.setAttribute("content", isDark ? "#0b1120" : "#5b42f3");
    const iconEl = document.getElementById("theme-toggle-icon");
    const btnEl = document.getElementById("toggle-theme-btn");
    if (iconEl) iconEl.textContent = isDark ? "☀️" : "🌙";
    if (btnEl) {
      btnEl.title = isDark ? "Chuyển sang chế độ Sáng (Light Mode)" : "Chuyển sang chế độ Tối dịu mắt (Dark Mode)";
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, JSON.stringify(state.themeMode));
    } catch {
      // Ignore storage issues
    }
    if (window.UIUpgrade) window.UIUpgrade.onThemeChanged();
  }

  const toggleThemeBtn = document.getElementById("toggle-theme-btn");
  if (toggleThemeBtn) {
    toggleThemeBtn.addEventListener("click", () => {
      const next = state.themeMode === "dark" ? "light" : "dark";
      applyThemeMode(next);
      showToast(next === "dark" ? "🌙 Đã bật Chế độ tối dịu mắt" : "☀️ Đã chuyển về Chế độ sáng");
    });
  }
  applyThemeMode(state.themeMode);

  document.getElementById("open-info-btn").addEventListener("click", () => {
    if (state.authSession) infoModal.classList.remove("hidden");
  });
  document.getElementById("close-info-btn").addEventListener("click", () => infoModal.classList.add("hidden"));
  infoModal.addEventListener("click", (e) => {
    if (e.target === infoModal) infoModal.classList.add("hidden");
  });

  const closeQuizResultBtn = document.getElementById("close-quiz-result-btn");
  if (closeQuizResultBtn) closeQuizResultBtn.addEventListener("click", closeQuizResultModal);
  if (quizResultModal) {
    quizResultModal.addEventListener("click", (e) => {
      if (e.target === quizResultModal) closeQuizResultModal();
    });
  }

  const closeMixConfirmBtn = document.getElementById("close-mix-confirm-btn");
  if (closeMixConfirmBtn) closeMixConfirmBtn.addEventListener("click", closeMixConfirmModal);
  if (mixConfirmModal) {
    mixConfirmModal.addEventListener("click", (e) => {
      if (e.target === mixConfirmModal) closeMixConfirmModal();
    });
  }

  const openSyncBtn = document.getElementById("open-sync-btn");
  if (openSyncBtn) openSyncBtn.addEventListener("click", openSyncModal);
  const closeSyncBtn = document.getElementById("close-sync-btn");
  if (closeSyncBtn) closeSyncBtn.addEventListener("click", closeSyncModal);
  if (syncModal) {
    syncModal.addEventListener("click", (e) => {
      if (e.target === syncModal) closeSyncModal();
    });
  }

  const openAdminBtn = document.getElementById("open-admin-btn");
  if (openAdminBtn) openAdminBtn.addEventListener("click", openAdminModal);
  const closeAdminBtn = document.getElementById("close-admin-btn");
  if (closeAdminBtn) closeAdminBtn.addEventListener("click", closeAdminModal);
  if (adminModal) {
    adminModal.addEventListener("click", (e) => {
      if (e.target === adminModal) closeAdminModal();
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && state.syncDirty && state.authSession) {
      pushToCloudNow(true);
    }
  });
  window.addEventListener("pagehide", () => {
    if (state.syncDirty && state.authSession) {
      pushToCloudNow(true);
    }
  });

  const imgLightboxCloseBtn = document.getElementById("img-lightbox-close");
  if (imgLightboxCloseBtn) imgLightboxCloseBtn.addEventListener("click", closeImgLightbox);
  if (imgLightbox) {
    imgLightbox.addEventListener("click", (e) => {
      if (e.target === imgLightbox) closeImgLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!state.authSession) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearchModal();
    } else if (e.key === "Escape") {
      closeSearchModal();
      progressModal.classList.add("hidden");
      infoModal.classList.add("hidden");
      closeQuizResultModal();
      closeMixConfirmModal();
      closeSyncModal();
      closeAdminModal();
      closeYearMenu();
      closeImgLightbox();
    }
  });

  window.addEventListener("hashchange", render);

  window.__APP_BRIDGE__ = {
    closeSearchModal,
    getProgressChartData() {
      return MODULES.map((mod) => {
        const mLessons = (mod.data && mod.data.lessons) || [];
        let quizCount = 0;
        mLessons.forEach((l) => {
          quizCount += ((mod.quiz && mod.quiz[l.id]) || []).length;
        });
        return {
          id: mod.id,
          name: mod.name,
          done: mLessons.filter((l) => state.completed.has(l.id)).length,
          total: mLessons.length,
          quizCount,
          wrongCount: getWrongQuestionsForModule(mod.id).length
        };
      });
    },
    getMixHistoryData(modId) {
      return {
        hist: getModuleMixHistory(modId),
        weakLessons: computeWeakLessonHistoryStats(modId).lessons
      };
    },
    launchCustomQuiz(title, questions) {
      const root = document.getElementById("app-root");
      if (!root) return;
      root.innerHTML = `
        <div class="breadcrumb">
          <a href="#home">Trang chủ</a><span>›</span>
          <span>📂 Đề JSON nhập nhanh</span>
        </div>
        <section class="hohap-hero" style="margin-bottom:18px;">
          <div class="hohap-hero-content">
            <span class="hohap-eyebrow">DROPZONE IMPORT • LUYỆN THI NGAY</span>
            <h1>📂 ${escapeHtml(title)}</h1>
            <p>Đề trắc nghiệm được đọc trực tiếp từ file JSON trên máy bạn (${questions.length} câu hỏi, không làm thay đổi dữ liệu gốc).</p>
          </div>
          <div class="hohap-stats">
            <div class="stat-chip"><strong>${questions.length}</strong><span>Câu hỏi</span></div>
          </div>
        </section>
        <div id="custom-dz-quiz-workspace"></div>
      `;
      const ws = document.getElementById("custom-dz-quiz-workspace");
      renderQuizWorkspace(ws, {
        scopeKey: `dz_custom_${Date.now()}`,
        title: `Luyện đề JSON: ${title}`,
        questions,
        isRetry: false,
        showLessonFilter: false,
        onWrongChanged: () => {}
      });
      if (window.UIUpgrade) window.UIUpgrade.onViewRendered(root, { view: "custom-dz" });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    getQuickActions() {
      const curMod = getModule(state.activeModuleId);
      const isDark = state.themeMode === "dark";
      const list = [
        {
          id: "toggle-theme",
          icon: isDark ? "☀️" : "🌙",
          title: isDark ? "Chuyển sang Chế độ Sáng (Light Mode)" : "Chuyển sang Chế độ Tối (Dark Mode)",
          sub: "Thay đổi giao diện sáng / tối ngay lập tức",
          keywords: "dark mode light sáng tối theme giao diện",
          run: () => applyThemeMode(isDark ? "light" : "dark")
        },
        {
          id: "open-mix",
          icon: "⚙️",
          title: `Mở Trộn đề thi thử (${curMod.name})`,
          sub: "Chọn bài & tạo đề Giữa HP / Cuối HP hoặc kéo thả file JSON",
          keywords: "trộn đề thi thử mix exam dropzone json",
          run: () => navigate(`#mix-exam-${curMod.id}`)
        },
        {
          id: "open-leak",
          icon: "🔥",
          title: `Mở Làm đề Leak (${curMod.name})`,
          sub: "Ôn nhanh các câu hỏi đề leak sát phòng thi",
          keywords: "đề leak ôn thi tủ phòng thi",
          run: () => navigate(`#mix-exam-${curMod.id}/leak`)
        },
        {
          id: "open-history",
          icon: "📈",
          title: `Xem Lịch sử thi & Biểu đồ ECharts (${curMod.name})`,
          sub: "Phân tích xu hướng điểm số và bài hay sai/quên",
          keywords: "lịch sử điểm biểu đồ echarts thống kê history",
          run: () => navigate(`#mix-exam-${curMod.id}/history`)
        },
        {
          id: "open-progress",
          icon: "📊",
          title: "Mở bảng Tiến độ & Biểu đồ toàn khóa",
          sub: "Xem tiến độ học tập tất cả các module bằng ECharts",
          keywords: "tiến độ progress biểu đồ tổng quan",
          run: () => openProgressModal()
        },
        {
          id: "year-2",
          icon: "🎓",
          title: "Chuyển sang Năm 2 (Hô Hấp, Tiêu Hóa, Nội Tiết, Sinh Dục)",
          sub: "Lọc danh sách module thuộc Năm học 2",
          keywords: "năm 2 hô hấp tiêu hóa nội tiết sinh dục",
          run: () => {
            state.selectedYear = 2;
            updateYearSelectorUI();
            navigate("#home");
          }
        },
        {
          id: "year-3",
          icon: "🎓",
          title: "Chuyển sang Năm 3 (Dịch tễ – XSTK)",
          sub: "Lọc danh sách module thuộc Năm học 3",
          keywords: "năm 3 dịch tễ xstk xác suất thống kê",
          run: () => {
            state.selectedYear = 3;
            updateYearSelectorUI();
            navigate("#home");
          }
        }
      ];
      if (state.authSession && state.authSession.user && state.authSession.user.role === "admin") {
        list.push({
          id: "open-admin",
          icon: "👑",
          title: "Mở bảng Quản trị tài khoản (Admin)",
          sub: "Tạo tài khoản mới và gia hạn thời gian sử dụng",
          keywords: "admin quản trị tài khoản gia hạn",
          run: () => openAdminModal()
        });
      }
      return list;
    }
  };

  updateTopBadges();
  updateYearSelectorUI();
  updateSyncTopbar();
  bootAuth();
})();
