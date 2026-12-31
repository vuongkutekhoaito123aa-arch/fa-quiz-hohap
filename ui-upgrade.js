/* ==========================================================================
   UI UPGRADE ENGINE — ui-upgrade.js
   Integrates:
   - Apache ECharts (real CDN): Progress, History Trend, Weak Lessons, Score Gauge
   - Anime.js (real CDN) & Motion spring curves: Stagger entrance & Number Ticker
   - Magic UI: Spotlight cursor tracking, Border Beam, Shimmer
   - cmdk: Global Command Palette (Ctrl+K / Cmd+K) with arrow keys + quick actions
   - Radix Primitives: Dialog focus-trap & floating accessible tooltips
   - Dropzone: Drag-and-Drop JSON Quiz / Azota file importer
   ========================================================================== */
(function () {
  "use strict";

  const reducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const isDark = () => document.documentElement.classList.contains("dark-mode");

  // Track active ECharts instances so we cleanly dispose & re-theme on resize/theme change
  const chartInstances = new Map();

  function getOrCreateChart(elId) {
    if (!window.echarts) return null;
    const el = document.getElementById(elId);
    if (!el) return null;
    const old = chartInstances.get(elId);
    if (old) {
      try {
        old.dispose();
      } catch (e) {}
      chartInstances.delete(elId);
    }
    const inst = window.echarts.init(el, null, { renderer: "canvas" });
    chartInstances.set(elId, inst);
    return inst;
  }

  function resizeAllCharts() {
    chartInstances.forEach((inst, key) => {
      const el = document.getElementById(key);
      if (!el || !document.body.contains(el)) {
        try {
          inst.dispose();
        } catch (e) {}
        chartInstances.delete(key);
        return;
      }
      try {
        inst.resize();
      } catch (e) {}
    });
  }

  window.addEventListener("resize", () => {
    clearTimeout(window.__uiChartResizeTimer);
    window.__uiChartResizeTimer = setTimeout(resizeAllCharts, 140);
  });

  // ==========================================================================
  // 1. MAGIC UI — Spotlight Cursor Glow + Border Beam
  // ==========================================================================
  const SPOTLIGHT_SEL =
    ".subject-card, .folder-card, .lesson-card, .mix-mode-card, .hist-kpi-card, .echarts-panel";

  function enhanceMagicClasses(root) {
    const scope = root || document;
    scope.querySelectorAll(SPOTLIGHT_SEL).forEach((el) => {
      el.classList.add("magic-spotlight");
    });
    scope
      .querySelectorAll(".auth-gate-card, .mix-mode-card.active, .quiz-finish-banner")
      .forEach((el) => {
        el.classList.add("magic-border-beam");
      });
  }

  document.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const card = e.target && e.target.closest ? e.target.closest(".magic-spotlight") : null;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    card.style.setProperty("--spot-alpha", "1");
  });

  document.addEventListener(
    "pointerout",
    (e) => {
      const card = e.target && e.target.closest ? e.target.closest(".magic-spotlight") : null;
      if (!card) return;
      if (e.relatedTarget && card.contains(e.relatedTarget)) return;
      card.style.setProperty("--spot-alpha", "0");
    },
    true
  );

  // ==========================================================================
  // 2. ANIME.JS + MOTION — Staggered Entrance & Smooth Number Ticker
  // (NEVER touches .q-option-btn so quiz answers never flicker!)
  // ==========================================================================
  function animateViewEntrance(root) {
    if (reducedMotion()) return;
    const scope = root || document.getElementById("app-root");
    if (!scope) return;

    const targets = scope.querySelectorAll(
      ".subject-card, .folder-card, .lesson-card, .mix-mode-card, .hist-kpi-card, .echarts-panel"
    );
    if (!targets.length) return;

    if (window.anime) {
      window.anime.remove(targets);
      window.anime({
        targets: targets,
        opacity: [0, 1],
        translateY: [14, 0],
        duration: 420,
        delay: window.anime.stagger(32, { start: 20 }),
        easing: "cubicBezier(0.16, 1, 0.3, 1)"
      });
    }
  }

  function animateNumberTickers(root) {
    if (reducedMotion() || !window.anime) return;
    const scope = root || document.getElementById("app-root");
    if (!scope) return;

    const nodes = scope.querySelectorAll(".stat-chip strong, .hist-kpi-card strong");
    nodes.forEach((el) => {
      if (el.dataset.ticked === "1") return;
      const raw = (el.textContent || "").trim();
      // Match simple integers or decimals (e.g., "187", "8.5", "73%")
      const m = raw.match(/^(\d+(?:\.\d+)?)(%?)$/);
      if (!m) return;
      const endVal = parseFloat(m[1]);
      if (!isFinite(endVal) || endVal === 0) return;
      const isDecimal = m[1].includes(".");
      const suffix = m[2] || "";
      el.dataset.ticked = "1";

      const counter = { val: 0 };
      window.anime({
        targets: counter,
        val: endVal,
        duration: 680,
        easing: "easeOutExpo",
        update: () => {
          el.textContent = (isDecimal ? counter.val.toFixed(1) : Math.round(counter.val)) + suffix;
        }
      });
    });
  }

  // ==========================================================================
  // 3. APACHE ECHARTS — Progress, Mix History Trend, Weak Lessons & Finish Gauge
  // ==========================================================================
  function getChartColors() {
    const dark = isDark();
    return {
      text: dark ? "#cbd5e1" : "#334155",
      muted: dark ? "#94a3b8" : "#64748b",
      grid: dark ? "rgba(148, 163, 184, 0.14)" : "rgba(15, 23, 42, 0.08)",
      tooltipBg: dark ? "#0f172a" : "#ffffff",
      tooltipBorder: dark ? "#334155" : "#e2e8f0"
    };
  }

  function renderProgressCharts() {
    const bridge = window.__APP_BRIDGE__;
    if (!bridge || !window.echarts) return;
    const container = document.getElementById("progress-echarts-slot");
    if (!container) return;

    const rows = bridge.getProgressChartData();
    if (!rows || !rows.length) return;

    container.innerHTML = `
      <div class="echarts-panel">
        <div class="echarts-panel-head">
          <div class="echarts-panel-title">📈 Biểu đồ ngân hàng câu hỏi &amp; tiến độ theo Module (ECharts)</div>
          <span class="echarts-panel-sub">Tương tác khi di chuột / chạm</span>
        </div>
        <div id="prog-mod-bar-chart" class="echarts-canvas"></div>
      </div>
    `;

    const c = getChartColors();
    const chart = getOrCreateChart("prog-mod-bar-chart");
    if (!chart) return;

    chart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: c.tooltipBg,
        borderColor: c.tooltipBorder,
        textStyle: { color: c.text, fontFamily: "Be Vietnam Pro, sans-serif", fontSize: 12 }
      },
      legend: {
        top: 0,
        textStyle: { color: c.text, fontFamily: "Be Vietnam Pro, sans-serif", fontSize: 12 }
      },
      grid: { left: 10, right: 18, top: 34, bottom: 8, containLabel: true },
      xAxis: {
        type: "value",
        splitLine: { lineStyle: { color: c.grid } },
        axisLabel: { color: c.muted, fontSize: 11 }
      },
      yAxis: {
        type: "category",
        data: rows.map((r) => r.name),
        axisLabel: { color: c.text, fontWeight: 700, fontSize: 12 },
        axisLine: { lineStyle: { color: c.grid } }
      },
      series: [
        {
          name: "Câu trắc nghiệm",
          type: "bar",
          barMaxWidth: 16,
          itemStyle: {
            borderRadius: [0, 6, 6, 0],
            color: new window.echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: "#6366f1" },
              { offset: 1, color: "#38bdf8" }
            ])
          },
          data: rows.map((r) => r.quizCount)
        },
        {
          name: "Câu đang sai",
          type: "bar",
          barMaxWidth: 16,
          itemStyle: {
            borderRadius: [0, 6, 6, 0],
            color: "#f43f5e"
          },
          data: rows.map((r) => r.wrongCount)
        }
      ]
    });
  }

  function renderHistoryCharts(modId) {
    const bridge = window.__APP_BRIDGE__;
    if (!bridge || !window.echarts) return;
    const slot = document.getElementById("history-echarts-slot");
    if (!slot) return;

    const info = bridge.getMixHistoryData(modId);
    if (!info || !info.hist || !info.hist.length) {
      slot.innerHTML = "";
      return;
    }

    const chronological = [...info.hist].reverse().slice(-15);
    const weakTop = (info.weakLessons || []).slice(0, 7);

    slot.innerHTML = `
      <div class="echarts-grid-2">
        <div class="echarts-panel">
          <div class="echarts-panel-head">
            <div class="echarts-panel-title">📈 Xu hướng điểm thi (Thang 10)</div>
            <span class="echarts-panel-sub">${chronological.length} lượt gần nhất</span>
          </div>
          <div id="hist-score-trend-chart" class="echarts-canvas-sm"></div>
        </div>
        ${
          weakTop.length
            ? `
          <div class="echarts-panel">
            <div class="echarts-panel-head">
              <div class="echarts-panel-title">🎯 Top bài hay sai &amp; bỏ trống</div>
              <span class="echarts-panel-sub">Đỏ: sai • Vàng: quên</span>
            </div>
            <div id="hist-weak-bar-chart" class="echarts-canvas-sm"></div>
          </div>
        `
            : ""
        }
      </div>
    `;

    const c = getChartColors();

    // 1) Score Trend Area Chart
    const trendChart = getOrCreateChart("hist-score-trend-chart");
    if (trendChart) {
      trendChart.setOption({
        backgroundColor: "transparent",
        tooltip: {
          trigger: "axis",
          backgroundColor: c.tooltipBg,
          borderColor: c.tooltipBorder,
          textStyle: { color: c.text, fontSize: 12 },
          formatter: (params) => {
            const p = params[0];
            if (!p) return "";
            const rec = chronological[p.dataIndex];
            const modeLabel = rec && rec.mode === "leak" ? "🔥 Đề Leak" : "⚙️ Thi thử";
            return `<strong>Lần #${p.dataIndex + 1} (${modeLabel})</strong><br/>Điểm: <b>${p.value} / 10</b>`;
          }
        },
        grid: { left: 32, right: 16, top: 18, bottom: 26 },
        xAxis: {
          type: "category",
          data: chronological.map((_, idx) => `#${idx + 1}`),
          axisLabel: { color: c.muted, fontSize: 11 },
          axisLine: { lineStyle: { color: c.grid } }
        },
        yAxis: {
          type: "value",
          min: 0,
          max: 10,
          interval: 2,
          splitLine: { lineStyle: { color: c.grid } },
          axisLabel: { color: c.muted, fontSize: 11 }
        },
        series: [
          {
            type: "line",
            smooth: true,
            symbolSize: 8,
            lineStyle: { width: 3, color: "#818cf8" },
            itemStyle: { color: "#6366f1", borderColor: "#ffffff", borderWidth: 2 },
            areaStyle: {
              color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: "rgba(99, 102, 241, 0.35)" },
                { offset: 1, color: "rgba(99, 102, 241, 0.02)" }
              ])
            },
            data: chronological.map((r) => Number(r.score10 || 0))
          }
        ]
      });
    }

    // 2) Weak Lessons Stacked Bar Chart
    if (weakTop.length) {
      const weakChart = getOrCreateChart("hist-weak-bar-chart");
      if (weakChart) {
        weakChart.setOption({
          backgroundColor: "transparent",
          tooltip: {
            trigger: "axis",
            axisPointer: { type: "shadow" },
            backgroundColor: c.tooltipBg,
            borderColor: c.tooltipBorder,
            textStyle: { color: c.text, fontSize: 12 }
          },
          grid: { left: 8, right: 16, top: 12, bottom: 8, containLabel: true },
          xAxis: {
            type: "value",
            minInterval: 1,
            splitLine: { lineStyle: { color: c.grid } },
            axisLabel: { color: c.muted, fontSize: 11 }
          },
          yAxis: {
            type: "category",
            data: weakTop.map((w) =>
              w.label.length > 22 ? w.label.slice(0, 21) + "…" : w.label
            ),
            axisLabel: { color: c.text, fontSize: 11 }
          },
          series: [
            {
              name: "Chọn sai",
              type: "bar",
              stack: "err",
              barMaxWidth: 14,
              itemStyle: { color: "#ef4444", borderRadius: [0, 0, 0, 0] },
              data: weakTop.map((w) => w.wrong || 0)
            },
            {
              name: "Quên (bỏ trống)",
              type: "bar",
              stack: "err",
              barMaxWidth: 14,
              itemStyle: { color: "#f59e0b", borderRadius: [0, 5, 5, 0] },
              data: weakTop.map((w) => w.blank || 0)
            }
          ]
        });
      }
    }
  }

  function renderFinishGauge(root) {
    if (!window.echarts) return;
    const scope = root || document;
    const banners = scope.querySelectorAll(".quiz-finish-banner");
    banners.forEach((banner, idx) => {
      if (banner.querySelector(".echarts-gauge-wrap")) return;
      const scoreEl = banner.querySelector(".quiz-finish-score");
      if (!scoreEl) return;
      const m = (scoreEl.textContent || "").match(/(\d+(?:\.\d+)?)/);
      if (!m) return;
      const scoreVal = Math.min(10, Math.max(0, parseFloat(m[1])));
      const gaugeId = `quiz-finish-gauge-${Date.now()}-${idx}`;
      const wrap = document.createElement("div");
      wrap.className = "echarts-gauge-wrap";
      wrap.id = gaugeId;
      const left = banner.querySelector(".quiz-finish-banner-left") || banner;
      left.insertBefore(wrap, left.firstChild);

      const c = getChartColors();
      const chart = getOrCreateChart(gaugeId);
      if (!chart) return;
      const color =
        scoreVal >= 8 ? "#10b981" : scoreVal >= 6.5 ? "#3b82f6" : scoreVal >= 5 ? "#f59e0b" : "#ef4444";

      chart.setOption({
        backgroundColor: "transparent",
        series: [
          {
            type: "gauge",
            startAngle: 205,
            endAngle: -25,
            min: 0,
            max: 10,
            radius: "95%",
            center: ["50%", "60%"],
            progress: { show: true, width: 10, roundCap: true, itemStyle: { color } },
            pointer: { show: false },
            axisLine: {
              roundCap: true,
              lineStyle: { width: 10, color: [[1, isDark() ? "rgba(148,163,184,0.2)" : "#e2e8f0"]] }
            },
            axisTick: { show: false },
            splitLine: { show: false },
            axisLabel: { show: false },
            detail: {
              valueAnimation: !reducedMotion(),
              offsetCenter: [0, "5%"],
              fontSize: 22,
              fontWeight: 800,
              fontFamily: "Be Vietnam Pro, sans-serif",
              color: c.text,
              formatter: (v) => v.toFixed(1)
            },
            title: {
              offsetCenter: [0, "48%"],
              fontSize: 10,
              color: c.muted
            },
            data: [{ value: scoreVal, name: "THANG 10" }]
          }
        ]
      });
    });
  }

  // ==========================================================================
  // 4. CMDK — Global Command Palette (Ctrl+K / Cmd+K) Upgrade
  // ==========================================================================
  let cmdkActiveIndex = 0;

  function setupCmdk() {
    const searchModal = document.getElementById("search-modal");
    const searchCard = searchModal && searchModal.querySelector(".search-modal-card");
    const searchInput = document.getElementById("global-search-input");
    const searchResults = document.getElementById("global-search-results");
    if (!searchModal || !searchCard || !searchInput || !searchResults) return;

    // Add Cmd+K visual badge to topbar search button
    const openSearchBtn = document.getElementById("open-search-btn");
    if (openSearchBtn && !openSearchBtn.querySelector(".cmdk-kbd-pill")) {
      const pill = document.createElement("span");
      pill.className = "cmdk-kbd-pill";
      pill.textContent = /Mac|iPhone|iPad/i.test(navigator.platform || "") ? "⌘K" : "Ctrl K";
      openSearchBtn.appendChild(pill);
    }

    // Add cmdk footer hints once
    if (!searchCard.querySelector(".cmdk-footer")) {
      const footer = document.createElement("div");
      footer.className = "cmdk-footer";
      footer.innerHTML = `
        <div class="cmdk-footer-hints">
          <span><kbd>↑</kbd><kbd>↓</kbd> Di chuyển</span>
          <span><kbd>↵</kbd> Chọn</span>
          <span><kbd>Esc</kbd> Đóng</span>
        </div>
        <span style="font-weight:700; color:var(--brand-purple);">⌘K Command Palette</span>
      `;
      searchCard.appendChild(footer);
    }

    searchInput.placeholder = "Gõ lệnh nhanh (Dark mode, Trộn đề, Leak, Tiến độ...) hoặc tìm bài học...";

    // Keyboard navigation inside Command Palette
    searchInput.addEventListener("keydown", (e) => {
      const items = Array.from(searchResults.querySelectorAll(".search-item"));
      if (!items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        cmdkActiveIndex = (cmdkActiveIndex + 1) % items.length;
        updateCmdkHighlight(items);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cmdkActiveIndex = (cmdkActiveIndex - 1 + items.length) % items.length;
        updateCmdkHighlight(items);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const target = items[cmdkActiveIndex] || items[0];
        if (target) target.click();
      }
    });
  }

  function updateCmdkHighlight(items) {
    items.forEach((el, idx) => {
      const active = idx === cmdkActiveIndex;
      el.classList.toggle("cmdk-active", active);
      if (active) {
        el.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function enhanceSearchResultsWithCmdk(query) {
    const bridge = window.__APP_BRIDGE__;
    const searchResults = document.getElementById("global-search-results");
    if (!bridge || !searchResults) return;

    const q = (query || "").trim().toLowerCase();
    const actions = bridge.getQuickActions().filter((act) => {
      if (!q) return true;
      return (act.title + " " + act.keywords).toLowerCase().includes(q);
    });

    if (actions.length) {
      const frag = document.createElement("div");
      frag.className = "cmdk-actions-section";
      frag.innerHTML =
        `<div class="cmdk-group-label">⚡ Hành động nhanh</div>` +
        actions
          .map(
            (act) => `
            <button type="button" class="search-item cmdk-action-item" data-cmdk-action="${act.id}">
              <div style="display:flex; align-items:center; gap:10px;">
                <span class="cmdk-action-icon">${act.icon}</span>
                <div>
                  <div class="search-item-title">${act.title}</div>
                  <div class="search-item-sub">${act.sub}</div>
                </div>
              </div>
              <span style="color: var(--brand-purple); font-weight: 800; font-size: 12px;">Chạy ↵</span>
            </button>
          `
          )
          .join("");

      const hasLessonItems = searchResults.querySelectorAll(".search-item").length > 0;
      if (hasLessonItems) {
        const lbl = document.createElement("div");
        lbl.className = "cmdk-group-label";
        lbl.textContent = "📄 Bài học & Tài liệu";
        searchResults.insertBefore(lbl, searchResults.firstChild);
      } else if (searchResults.querySelector(".search-empty")) {
        searchResults.innerHTML = "";
      }
      searchResults.insertBefore(frag, searchResults.firstChild);

      frag.querySelectorAll(".cmdk-action-item").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-cmdk-action");
          const found = actions.find((a) => a.id === id);
          bridge.closeSearchModal();
          if (found && typeof found.run === "function") found.run();
        });
      });
    }

    const allItems = Array.from(searchResults.querySelectorAll(".search-item"));
    cmdkActiveIndex = 0;
    updateCmdkHighlight(allItems);
  }

  // ==========================================================================
  // 5. RADIX PRIMITIVES — Accessible Floating Tooltips & Dialog Focus Trap
  // ==========================================================================
  let tooltipEl = null;

  function setupRadixTooltips() {
    if (!tooltipEl) {
      tooltipEl = document.createElement("div");
      tooltipEl.className = "ui-tooltip-bubble";
      tooltipEl.setAttribute("role", "tooltip");
      document.body.appendChild(tooltipEl);
    }

    const tips = [
      ["#toggle-theme-btn", "Chuyển giao diện Sáng / Tối"],
      ["#open-search-btn", "Mở Command Palette (Ctrl+K)"],
      ["#open-progress-btn", "Xem tiến độ & biểu đồ ECharts"],
      ["#open-sync-btn", "Tài khoản & Đồng bộ đám mây"],
      ["#open-admin-btn", "Quản trị tài khoản & hạn dùng"]
    ];
    tips.forEach(([sel, text]) => {
      const el = document.querySelector(sel);
      if (el) el.setAttribute("data-tooltip", text);
    });

    const showTip = (target) => {
      const text = target && target.getAttribute("data-tooltip");
      if (!text || !tooltipEl) return;
      tooltipEl.textContent = text;
      const rect = target.getBoundingClientRect();
      tooltipEl.style.left = `${Math.max(10, Math.min(window.innerWidth - 220, rect.left + rect.width / 2 - 75))}px`;
      tooltipEl.style.top = `${rect.bottom + 8}px`;
      tooltipEl.classList.add("is-visible");
    };

    const hideTip = () => {
      if (tooltipEl) tooltipEl.classList.remove("is-visible");
    };

    document.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "touch") return;
      const t = e.target && e.target.closest ? e.target.closest("[data-tooltip]") : null;
      if (t) showTip(t);
    }, true);

    document.addEventListener("pointerleave", (e) => {
      const t = e.target && e.target.closest ? e.target.closest("[data-tooltip]") : null;
      if (t) hideTip();
    }, true);

    // Focus trap for open modals (Tab cycles inside visible .modal-card)
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      const openOverlay = document.querySelector(".modal-backdrop:not(.hidden)");
      if (!openOverlay) return;
      const focusables = openOverlay.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  // ==========================================================================
  // 6. DROPZONE — Drag-and-Drop JSON Quiz / Azota Importer
  // ==========================================================================
  function parseImportedQuizJson(rawObj, fileName) {
    const items = Array.isArray(rawObj)
      ? rawObj
      : Array.isArray(rawObj && rawObj.questions)
      ? rawObj.questions
      : Array.isArray(rawObj && rawObj.questionBank)
      ? rawObj.questionBank
      : [];

    const parsed = [];
    const letterIdx = { A: 0, B: 1, C: 2, D: 3, E: 4 };

    items.forEach((it) => {
      if (!it || typeof it !== "object") return;
      // Format 1: Web Trắc Nghiệm native { q, opts, ans }
      if (typeof it.q === "string" && Array.isArray(it.opts) && it.opts.length >= 2) {
        parsed.push({
          q: it.q,
          opts: it.opts.map(String),
          ans: typeof it.ans === "number" ? it.ans : 0,
          exp: it.exp || "",
          source: it.source || fileName,
          diff: it.diff || "medium",
          tag: it.tag || "core",
          imgs: Array.isArray(it.imgs) ? it.imgs : undefined
        });
        return;
      }
      // Format 2: Azota JSON { prompt, options: {A,B,C,D}, correctAnswer }
      if (typeof it.prompt === "string" && it.options && it.correctAnswer) {
        const keys = Object.keys(it.options).sort();
        const opts = keys.map((k) => String(it.options[k] || "").trim()).filter(Boolean);
        const ans = letterIdx[String(it.correctAnswer).trim().toUpperCase()];
        if (opts.length >= 2 && typeof ans === "number" && ans < opts.length) {
          const cleanPrompt = it.prompt
            .replace(/^(?:[IVX]+\.\s*[^\r\n]*[\r\n]+)?(?:Câu\s+\d+\s*[\r\n]*)?/i, "")
            .trim();
          parsed.push({
            q: cleanPrompt || it.prompt,
            opts,
            ans,
            exp:
              it.explanation ||
              `Đáp án đúng là ${String(it.correctAnswer).toUpperCase()} (${opts[ans]}).`,
            source: fileName,
            diff: "medium",
            tag: "core"
          });
        }
      }
    });
    return parsed;
  }

  function mountDropzone(slotEl) {
    if (!slotEl || slotEl.dataset.dzMounted === "1") return;
    slotEl.dataset.dzMounted = "1";

    let loadedQuestions = null;
    let loadedTitle = "";

    slotEl.innerHTML = `
      <div class="ui-dropzone-card" id="ui-json-dropzone" role="button" tabindex="0" aria-label="Kéo thả file JSON câu hỏi để làm bài ngay">
        <input type="file" id="ui-json-file-input" accept=".json,application/json" style="display:none;" />
        <div class="ui-dropzone-icon">📂</div>
        <div class="ui-dropzone-title">Kéo thả file đề .JSON (Azota / Web Quiz) vào đây để luyện thi ngay</div>
        <div class="ui-dropzone-desc">Hoặc bấm để chọn file từ máy tính • Hỗ trợ tự động đọc định dạng Azota JSON &amp; Web Trắc Nghiệm</div>
        <div id="ui-dropzone-preview-slot"></div>
      </div>
    `;

    const dz = slotEl.querySelector("#ui-json-dropzone");
    const fileInput = slotEl.querySelector("#ui-json-file-input");
    const previewSlot = slotEl.querySelector("#ui-dropzone-preview-slot");

    const handleFiles = (files) => {
      const file = files && files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const json = JSON.parse(String(reader.result || ""));
          const qs = parseImportedQuizJson(json, file.name);
          if (!qs.length) {
            previewSlot.innerHTML = `<div class="ui-dropzone-preview" style="border-color:#ef4444;"><span style="color:#ef4444; font-weight:700;">⚠️ Không tìm thấy câu hỏi trắc nghiệm hợp lệ trong file "${file.name}".</span></div>`;
            return;
          }
          loadedQuestions = qs;
          loadedTitle = file.name.replace(/\.json$/i, "");
          previewSlot.innerHTML = `
            <div class="ui-dropzone-preview" onclick="event.stopPropagation()">
              <div class="ui-dropzone-file-meta">
                <strong>✅ ${file.name}</strong>
                <span>Đã đọc thành công <b>${qs.length} câu hỏi</b> hợp lệ — sẵn sàng làm bài</span>
              </div>
              <button type="button" class="action-btn is-primary" id="ui-dz-start-btn">🚀 Luyện ${qs.length} câu ngay</button>
            </div>
          `;
          const startBtn = previewSlot.querySelector("#ui-dz-start-btn");
          if (startBtn) {
            startBtn.addEventListener("click", (ev) => {
              ev.stopPropagation();
              if (window.__APP_BRIDGE__ && loadedQuestions) {
                window.__APP_BRIDGE__.launchCustomQuiz(loadedTitle, loadedQuestions);
              }
            });
          }
        } catch (err) {
          previewSlot.innerHTML = `<div class="ui-dropzone-preview" style="border-color:#ef4444;"><span style="color:#ef4444; font-weight:700;">⚠️ File JSON không đúng cú pháp: ${err.message}</span></div>`;
        }
      };
      reader.readAsText(file, "utf-8");
    };

    dz.addEventListener("click", () => fileInput.click());
    dz.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fileInput.click();
      }
    });
    fileInput.addEventListener("change", () => handleFiles(fileInput.files));

    ["dragenter", "dragover"].forEach((evt) => {
      dz.addEventListener(evt, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dz.classList.add("is-dragover", "magic-border-beam");
      });
    });

    ["dragleave", "drop"].forEach((evt) => {
      dz.addEventListener(evt, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dz.classList.remove("is-dragover", "magic-border-beam");
      });
    });

    dz.addEventListener("drop", (e) => {
      const files = e.dataTransfer && e.dataTransfer.files;
      handleFiles(files);
    });
  }

  // ==========================================================================
  // PUBLIC API called from app.js hooks
  // ==========================================================================
  window.UIUpgrade = {
    init() {
      setupCmdk();
      setupRadixTooltips();
      enhanceMagicClasses(document);
      const appRoot = document.getElementById("app-root");
      if (appRoot && window.MutationObserver) {
        const obs = new MutationObserver(() => {
          if (appRoot.querySelector(".quiz-finish-banner:not([data-gauge-init])")) {
            appRoot.querySelectorAll(".quiz-finish-banner:not([data-gauge-init])").forEach((b) => {
              b.setAttribute("data-gauge-init", "1");
            });
            enhanceMagicClasses(appRoot);
            renderFinishGauge(appRoot);
          }
        });
        obs.observe(appRoot, { childList: true, subtree: true });
      }
    },
    onViewRendered(root, meta) {
      enhanceMagicClasses(root);
      animateViewEntrance(root);
      animateNumberTickers(root);
      renderFinishGauge(root);
      if (meta && meta.view === "mix-exam" && meta.subTab === "history") {
        renderHistoryCharts(meta.modId);
      }
      const dzSlot = document.getElementById("mix-json-dropzone-slot");
      if (dzSlot) mountDropzone(dzSlot);
    },
    onProgressOpened() {
      setTimeout(() => {
        renderProgressCharts();
        enhanceMagicClasses(document.getElementById("progress-modal"));
      }, 40);
    },
    onSearchRendered(query) {
      enhanceSearchResultsWithCmdk(query);
    },
    onQuizFinished(container) {
      enhanceMagicClasses(container);
      renderFinishGauge(container);
    },
    onThemeChanged() {
      // Re-render visible charts with matching dark/light palette
      if (document.getElementById("prog-mod-bar-chart")) renderProgressCharts();
      const histSlot = document.getElementById("history-echarts-slot");
      if (histSlot && histSlot.dataset.modId) renderHistoryCharts(histSlot.dataset.modId);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => window.UIUpgrade.init());
  } else {
    window.UIUpgrade.init();
  }
})();
