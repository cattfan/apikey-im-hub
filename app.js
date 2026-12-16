/* APIKEY.IM Studio — Interactive Calculator, Command Palette (⌘K),
   Canvas-UI Shaders, SmoothUI Sliding Tabs / Rolling Counters & Scroll-Craft GSAP */
(function () {
  "use strict";

  var FALLBACK_RATES = {
    channels: [
      { channel_key: "claude-anthropic", provider: "claude", suggested_rate: 55.0, max_rate: 68.75, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "claude-aws-bedrock", provider: "claude", suggested_rate: 48.0, max_rate: 60.0, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "claude-azure", provider: "claude", suggested_rate: 48.0, max_rate: 60.0, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "claude-google-vertex", provider: "claude", suggested_rate: 48.0, max_rate: 60.0, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "claude-max-plan", provider: "claude", suggested_rate: 28.0, max_rate: 37.5, source_date: "2026-12-16", notes: "text_update" },
      { channel_key: "claude-nousresearch", provider: "claude", suggested_rate: 35.0, max_rate: 43.75, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "claude-opencode", provider: "claude", suggested_rate: 35.0, max_rate: 43.75, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "claude-openrouter", provider: "claude", suggested_rate: 55.0, max_rate: 68.75, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "claude-poe", provider: "claude", suggested_rate: 35.0, max_rate: 43.75, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "claude-tokenrouter", provider: "claude", suggested_rate: 35.0, max_rate: 43.75, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "claude-vercel", provider: "claude", suggested_rate: 55.0, max_rate: 68.75, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "gemini-google-aistudio", provider: "gemini", suggested_rate: 80.0, max_rate: 100.0, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "gemini-google-vertex", provider: "gemini", suggested_rate: 120.0, max_rate: 150.0, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "gemini-openrouter", provider: "gemini", suggested_rate: 80.0, max_rate: 100.0, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "gemini-ultra-plan", provider: "gemini", suggested_rate: 37.5, max_rate: 37.5, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "gemini-vercel", provider: "gemini", suggested_rate: 60.0, max_rate: 75.0, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "glm-azure", provider: "glm", suggested_rate: 15.0, max_rate: 19.5, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "gpt-aws-bedrock", provider: "gpt", suggested_rate: 15.0, max_rate: 18.75, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "gpt-azure", provider: "gpt", suggested_rate: 20.0, max_rate: 26.4, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "gpt-openai", provider: "gpt", suggested_rate: 30.0, max_rate: 37.5, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "gpt-openrouter", provider: "gpt", suggested_rate: 36.0, max_rate: 45.0, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "gpt-vercel", provider: "gpt", suggested_rate: 36.0, max_rate: 45.0, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "grok-xai", provider: "grok", suggested_rate: 24.0, max_rate: 28.8, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "kimi-azure", provider: "kimi", suggested_rate: 16.0, max_rate: 20.0, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "kimi-fireworks", provider: "kimi", suggested_rate: 16.0, max_rate: 20.0, source_date: "2026-12-16", notes: "ocr" },
      { channel_key: "kimi-openrouter", provider: "kimi", suggested_rate: 16.0, max_rate: 20.0, source_date: "2026-12-16", notes: "ocr" }
    ]
  };

  var state = {
    channels: FALLBACK_RATES.channels.slice(),
    publicApis: [],
    activeProvider: "all",
    ratesQuery: "",
    portfolio: [],
    animNums: {}
  };

  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function fmtPct(val) {
    if (val === null || val === undefined || isNaN(val)) return "-";
    var num = Number(val);
    return Number.isInteger(num) ? String(num) + "%" : num.toFixed(2).replace(/\.?0+$/, "") + "%";
  }

  function fmtUsd(val) {
    var num = Number(val || 0);
    return "$" + num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // SmoothUI rolling number counter
  function animateUsdText(elId, target, suffix) {
    var el = document.getElementById(elId);
    if (!el) return;
    var tail = suffix || "";
    if (prefersReduced || typeof window.requestAnimationFrame !== "function") {
      el.textContent = fmtUsd(target) + tail;
      state.animNums[elId] = target;
      return;
    }
    var start = state.animNums[elId];
    if (start === undefined) {
      el.textContent = fmtUsd(target) + tail;
      state.animNums[elId] = target;
      return;
    }
    if (Math.abs(start - target) < 0.01) {
      el.textContent = fmtUsd(target) + tail;
      return;
    }
    var t0 = performance.now();
    var dur = 320;
    function tick(now) {
      var p = Math.min(1, (now - t0) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      var cur = start + (target - start) * eased;
      el.textContent = fmtUsd(cur) + tail;
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        state.animNums[elId] = target;
        el.textContent = fmtUsd(target) + tail;
      }
    }
    requestAnimationFrame(tick);
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 2200);
  }

  // Deterministic sequential supplier-by-supplier referral formula (matches SPEC.md Section 4 & catt_bot/lead_radar.py)
  function calculateReferralRewards(referredSuppliers, avgEarningsPerSupplierUsdt, priorRewardsEarnedUsdt) {
    var n = Math.max(0, Math.floor(Number(referredSuppliers) || 0));
    var e = Math.max(0, Number(avgEarningsPerSupplierUsdt) || 0);
    var cumulative = Math.max(0, Number(priorRewardsEarnedUsdt) || 0);
    var tier1Total = 0;
    var tier2Total = 0;

    for (var i = 0; i < n; i += 1) {
      var t1 = Math.min(0.10 * e, 100.0);
      var tier2EligibleNow = (cumulative >= 1000.0) || (cumulative + t1 >= 1000.0);
      var extra = Math.max(0.0, e - 1000.0);
      var t2 = tier2EligibleNow ? 0.05 * extra : 0.0;
      tier1Total += t1;
      tier2Total += t2;
      cumulative += t1 + t2;
    }

    return {
      tier1_total: tier1Total,
      tier2_total: tier2Total,
      total_rewards: tier1Total + tier2Total,
      cumulative: cumulative,
      tier2_unlocked: cumulative >= 1000.0
    };
  }

  function populateChannelSelect() {
    var select = document.getElementById("channel-select");
    if (!select) return;
    var prev = select.value;
    select.innerHTML = "";
    var order = ["gemini", "claude", "gpt", "grok", "kimi", "glm"];
    var groups = {};
    state.channels.forEach(function (ch) {
      if (!groups[ch.provider]) groups[ch.provider] = [];
      groups[ch.provider].push(ch);
    });
    order.forEach(function (prov) {
      var list = groups[prov];
      if (!list || !list.length) return;
      var optgroup = document.createElement("optgroup");
      optgroup.label = prov.toUpperCase();
      list.forEach(function (ch) {
        var opt = document.createElement("option");
        opt.value = ch.channel_key;
        opt.textContent = ch.channel_key + " (" + fmtPct(ch.suggested_rate) + " sug / " + fmtPct(ch.max_rate) + " max)";
        optgroup.appendChild(opt);
      });
      select.appendChild(optgroup);
    });
    if (prev && state.channels.some(function (c) { return c.channel_key === prev; })) {
      select.value = prev;
    } else if (state.channels.some(function (c) { return c.channel_key === "gemini-google-vertex"; })) {
      select.value = "gemini-google-vertex";
    }
  }

  function syncPresetHighlight(usage) {
    document.querySelectorAll(".preset-btn").forEach(function (btn) {
      var val = Number(btn.getAttribute("data-preset") || 0);
      btn.classList.toggle("active", val === usage);
    });
  }

  function updatePayout() {
    var select = document.getElementById("channel-select");
    var monthlyInput = document.getElementById("monthly-usd");
    if (!select || !monthlyInput) return;
    var ch = state.channels.find(function (c) { return c.channel_key === select.value; }) || state.channels[0];
    if (!ch) return;
    var usage = Math.max(0, Number(monthlyInput.value) || 0);
    var sugPct = Number(ch.suggested_rate || 0);
    var maxPct = Number(ch.max_rate || 0);
    var sugUsd = usage * (sugPct / 100.0);
    var maxUsd = usage * (maxPct / 100.0);

    var slider = document.getElementById("monthly-slider");
    if (slider) {
      slider.value = String(Math.min(25000, Math.max(100, usage)));
    }
    var sliderLabel = document.getElementById("usage-slider-label");
    if (sliderLabel) {
      sliderLabel.textContent = "$" + usage.toLocaleString("en-US") + " / MO";
    }
    var provTag = document.getElementById("selected-provider-tag");
    if (provTag) {
      provTag.textContent = String(ch.provider || "").toUpperCase();
    }
    syncPresetHighlight(usage);

    animateUsdText("suggested-payout", sugUsd, " USDT");
    animateUsdText("max-payout", maxUsd, " USDT");
    animateUsdText("annual-suggested-out", sugUsd * 12, " USDT");
    animateUsdText("card-suggested-out", sugUsd, " USDT");
    animateUsdText("card-annual-out", sugUsd * 12, "");

    var sugRateEl = document.getElementById("suggested-rate-label");
    if (sugRateEl) sugRateEl.textContent = "Suggested rate: " + fmtPct(sugPct);
    var maxRateEl = document.getElementById("max-rate-label");
    if (maxRateEl) maxRateEl.textContent = "Max rate: " + fmtPct(maxPct);

    var cardChan = document.getElementById("card-channel-label");
    if (cardChan) cardChan.textContent = ch.channel_key;
    var cardMax = document.getElementById("card-max-out");
    if (cardMax) cardMax.textContent = "Up to " + fmtUsd(maxUsd) + " USDT at " + fmtPct(maxPct) + " max";
  }

  function renderPortfolio() {
    var box = document.getElementById("portfolio-box");
    var list = document.getElementById("portfolio-list");
    var totalEl = document.getElementById("portfolio-total-out");
    if (!box || !list || !totalEl) return;
    if (!state.portfolio.length) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    list.innerHTML = "";
    var sugSum = 0;
    var maxSum = 0;
    state.portfolio.forEach(function (entry, idx) {
      sugSum += entry.sugUsd;
      maxSum += entry.maxUsd;
      var row = document.createElement("div");
      row.className = "portfolio-item";
      row.innerHTML =
        "<span><code>" + escapeHtml(entry.channel_key) + "</code> ($" + Number(entry.usage).toLocaleString("en-US") + ")</span>" +
        "<span class=\"num\">" + fmtUsd(entry.sugUsd) + " to " + fmtUsd(entry.maxUsd) + " <button type=\"button\" class=\"portfolio-remove\" data-remove-idx=\"" + idx + "\" aria-label=\"Remove item\">&times;</button></span>";
      list.appendChild(row);
    });
    totalEl.textContent = fmtUsd(sugSum) + " to " + fmtUsd(maxSum) + " USDT";

    list.querySelectorAll("[data-remove-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-remove-idx"));
        state.portfolio.splice(idx, 1);
        renderPortfolio();
      });
    });
  }

  function updateReferral() {
    var nEl = document.getElementById("ref-suppliers");
    var eEl = document.getElementById("ref-earnings");
    var pEl = document.getElementById("ref-prior");
    if (!nEl || !eEl || !pEl) return;
    var res = calculateReferralRewards(nEl.value, eEl.value, pEl.value);
    animateUsdText("ref-tier1-out", res.tier1_total, "");
    animateUsdText("ref-tier2-out", res.tier2_total, "");
    animateUsdText("ref-total-out", res.total_rewards, "");
    document.getElementById("ref-cumulative-label").textContent = "Cumulative: " + fmtUsd(res.cumulative);
    document.getElementById("ref-tier2-status").textContent = res.tier2_unlocked
      ? "Active (>= 1,000 USDT)"
      : "Below 1,000 threshold";

    var pct = Math.min(100, Math.round((res.cumulative / 1000.0) * 100));
    var pctEl = document.getElementById("ref-progress-pct");
    var fillEl = document.getElementById("ref-progress-fill");
    if (pctEl) pctEl.textContent = pct + "%";
    if (fillEl) fillEl.style.width = pct + "%";
  }

  function positionTabIndicator() {
    var shell = document.getElementById("tabs-shell");
    var ind = document.getElementById("tabs-indicator");
    var activeBtn = shell ? shell.querySelector(".tab-btn.active") : null;
    if (!shell || !ind || !activeBtn) return;
    var shellRect = shell.getBoundingClientRect();
    var btnRect = activeBtn.getBoundingClientRect();
    var x = btnRect.left - shellRect.left - 4;
    var y = btnRect.top - shellRect.top - 4;
    ind.style.width = btnRect.width + "px";
    ind.style.height = btnRect.height + "px";
    ind.style.transform = "translate(" + Math.max(0, x) + "px, " + Math.max(0, y) + "px)";
  }

  function activateTab(tabId) {
    var btn = document.querySelector('.tab-btn[data-tab="' + tabId + '"]');
    var panel = document.getElementById(tabId);
    if (!btn || !panel) return;
    document.querySelectorAll(".tab-btn").forEach(function (b) {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    document.querySelectorAll(".tab-panel").forEach(function (p) {
      p.classList.remove("active");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    panel.classList.add("active");
    requestAnimationFrame(positionTabIndicator);
  }

  function selectChannelAndScroll(channelKey, optionalUsage) {
    var select = document.getElementById("channel-select");
    var monthlyInput = document.getElementById("monthly-usd");
    if (!select) return;
    activateTab("payout-tab");
    if (channelKey) select.value = channelKey;
    if (optionalUsage && monthlyInput) monthlyInput.value = String(optionalUsage);
    updatePayout();
    var calc = document.getElementById("calculator");
    if (calc) calc.scrollIntoView({ behavior: "smooth", block: "start" });
    showToast("Loaded " + select.value + " into payout engine");
  }

  function renderRatesTable() {
    var tbody = document.getElementById("rates-tbody");
    if (!tbody) return;
    var q = (state.ratesQuery || "").trim().toLowerCase();
    var filtered = state.channels.filter(function (c) {
      var provOk = state.activeProvider === "all" || c.provider === state.activeProvider;
      var qOk = !q || c.channel_key.toLowerCase().includes(q) || c.provider.toLowerCase().includes(q);
      return provOk && qOk;
    });

    tbody.innerHTML = "";
    if (!filtered.length) {
      var emptyTr = document.createElement("tr");
      emptyTr.innerHTML = "<td colspan=\"6\">No channels match your search.</td>";
      tbody.appendChild(emptyTr);
      return;
    }

    filtered.forEach(function (ch) {
      var tr = document.createElement("tr");
      var maxPct = Number(ch.max_rate || 0);
      var barWidth = Math.max(8, Math.min(100, Math.round((maxPct / 150.0) * 100)));
      tr.innerHTML =
        "<td><code>" + escapeHtml(ch.channel_key) + "</code></td>" +
        "<td><span class=\"pixel-tag\">" + escapeHtml(ch.provider.toUpperCase()) + "</span></td>" +
        "<td class=\"num\">" + fmtPct(ch.suggested_rate) + "</td>" +
        "<td><div class=\"rate-bar-cell\"><strong class=\"num\" style=\"min-width: 54px;\">" + fmtPct(ch.max_rate) + "</strong><div class=\"rate-bar-track\"><div class=\"rate-bar-fill\" style=\"width:" + barWidth + "%;\"></div></div></div></td>" +
        "<td class=\"num\">" + escapeHtml(ch.source_date || "2026-12-16") + "</td>" +
        "<td><button type=\"button\" class=\"row-calc-btn\" data-calc-channel=\"" + escapeHtml(ch.channel_key) + "\">Calculate &rarr;</button></td>";
      tbody.appendChild(tr);
    });

    tbody.querySelectorAll("[data-calc-channel]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectChannelAndScroll(btn.getAttribute("data-calc-channel"));
      });
    });
  }

  function renderPublicApisTable(query) {
    var tbody = document.getElementById("public-apis-tbody");
    if (!tbody) return;
    var q = (query || "").trim().toLowerCase();
    var rows = state.publicApis.filter(function (item) {
      if (!q) return true;
      return (
        item.api.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.channel_key.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
    tbody.innerHTML = "";
    if (!rows.length) {
      var emptyTr = document.createElement("tr");
      emptyTr.innerHTML = "<td colspan=\"6\">No matching public AI APIs found.</td>";
      tbody.appendChild(emptyTr);
      return;
    }
    rows.forEach(function (item) {
      var rateStr = item.max_rate !== null && item.max_rate !== undefined
        ? fmtPct(item.suggested_rate) + " / " + fmtPct(item.max_rate)
        : "Open JSON feed";
      var tr = document.createElement("tr");
      tr.innerHTML =
        "<td><a href=\"" + escapeHtml(item.docs_url) + "\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration: underline;\">" + escapeHtml(item.api) + "</a></td>" +
        "<td>" + escapeHtml(item.category) + "</td>" +
        "<td><code>" + escapeHtml(item.auth) + "</code></td>" +
        "<td class=\"num\">" + escapeHtml(item.https) + " / " + escapeHtml(item.cors) + "</td>" +
        "<td><code>" + escapeHtml(item.channel_key) + "</code></td>" +
        "<td class=\"num\"><strong>" + rateStr + "</strong></td>";
      tbody.appendChild(tr);
    });
  }

  // Omni-bar & ⌘K Command Palette search logic (parses optional dollar volume like "$5000 vertex")
  function parseQueryAndMatch(raw) {
    var text = String(raw || "").trim();
    var amountMatch = text.match(/\$?\s*(\d{2,6})/);
    var usage = amountMatch ? Number(amountMatch[1]) : null;
    var cleaned = text.replace(/\$?\s*\d{2,6}/g, "").trim().toLowerCase();

    var list = state.channels.filter(function (ch) {
      if (!cleaned) return true;
      return (
        ch.channel_key.toLowerCase().includes(cleaned) ||
        ch.provider.toLowerCase().includes(cleaned) ||
        (cleaned.includes("eastus") && ch.channel_key === "gpt-azure") ||
        (cleaned.includes("astra") && ch.channel_key === "gpt-azure") ||
        (cleaned.includes("bedrock") && ch.channel_key.includes("bedrock")) ||
        (cleaned.includes("vertex") && ch.channel_key.includes("vertex")) ||
        (cleaned.includes("studio") && ch.channel_key.includes("aistudio"))
      );
    });
    list.sort(function (a, b) { return Number(b.max_rate) - Number(a.max_rate); });
    return { usage: usage, items: list.slice(0, 8) };
  }

  function renderCommandList(container, rawQuery, onPick) {
    if (!container) return;
    var res = parseQueryAndMatch(rawQuery);
    container.innerHTML = "";
    if (!res.items.length) {
      container.innerHTML = "<div class=\"omni-result-item\"><span class=\"omni-result-sub\">No channels matched. Try Vertex, Claude, Azure, or Grok.</span></div>";
      return;
    }
    res.items.forEach(function (ch, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "omni-result-item" + (idx === 0 ? " is-active" : "");
      var est = res.usage
        ? "Est. " + fmtUsd(res.usage * ch.suggested_rate / 100) + " to " + fmtUsd(res.usage * ch.max_rate / 100) + " USDT"
        : ch.provider.toUpperCase() + " · Suggested " + fmtPct(ch.suggested_rate) + " · Updated " + (ch.source_date || "2026-12-16");
      btn.innerHTML =
        "<span class=\"omni-result-left\"><span class=\"omni-result-key\">" + escapeHtml(ch.channel_key) + "</span><span class=\"omni-result-sub\">" + escapeHtml(est) + "</span></span>" +
        "<span class=\"omni-result-rate\">MAX " + fmtPct(ch.max_rate) + "</span>";
      btn.addEventListener("click", function () {
        onPick(ch.channel_key, res.usage);
      });
      container.appendChild(btn);
    });
  }

  // SmoothUI Header Sliding Nav Indicator
  function initNavPill() {
    var shell = document.getElementById("nav-pill-shell");
    var ind = document.getElementById("nav-pill-indicator");
    if (!shell || !ind) return;
    var links = shell.querySelectorAll(".nav-links a");
    links.forEach(function (link) {
      link.addEventListener("mouseenter", function () {
        var sr = shell.getBoundingClientRect();
        var lr = link.getBoundingClientRect();
        ind.style.width = lr.width + "px";
        ind.style.transform = "translateX(" + (lr.left - sr.left - 4) + "px)";
        ind.style.opacity = "1";
        links.forEach(function (a) { a.classList.remove("is-hovered"); });
        link.classList.add("is-hovered");
      });
    });
    shell.addEventListener("mouseleave", function () {
      ind.style.opacity = "0";
      links.forEach(function (a) { a.classList.remove("is-hovered"); });
    });
  }

  // UI-Layouts Pointer Spotlight + 3D Tilt Card
  function initSpotlightAndTilt() {
    if (prefersReduced) return;
    document.querySelectorAll("[data-spotlight]").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });

    var tilt = document.getElementById("tilt-card");
    if (tilt) {
      tilt.addEventListener("pointermove", function (e) {
        var r = tilt.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var rx = (0.5 - py) * 9;
        var ry = (px - 0.5) * 11;
        tilt.style.setProperty("--mx", Math.round(px * 100) + "%");
        tilt.style.setProperty("--my", Math.round(py * 100) + "%");
        tilt.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
      });
      tilt.addEventListener("pointerleave", function () {
        tilt.style.transform = "rotateX(0deg) rotateY(0deg)";
      });
    }
  }

  // Canvas-UI Procedural Studio Mesh (Hero + Obsidian Closing Stage)
  function initCanvasLayer(canvasId, darkMode) {
    var canvas = document.getElementById(canvasId);
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var pointer = { x: 0.5, y: 0.35, tx: 0.5, ty: 0.35 };
    var w = 0;
    var h = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    canvas.parentElement.addEventListener("pointermove", function (e) {
      var rect = canvas.parentElement.getBoundingClientRect();
      pointer.tx = (e.clientX - rect.left) / Math.max(1, rect.width);
      pointer.ty = (e.clientY - rect.top) / Math.max(1, rect.height);
    }, { passive: true });

    window.addEventListener("resize", resize, { passive: true });
    resize();

    function drawFrame(t) {
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      ctx.clearRect(0, 0, w, h);

      var cx = w * pointer.x;
      var cy = h * pointer.y;

      // Soft ambient emerald/slate studio glow
      var g1 = ctx.createRadialGradient(
        cx,
        cy,
        10,
        cx,
        cy,
        Math.max(w, h) * (darkMode ? 0.55 : 0.48)
      );
      if (darkMode) {
        g1.addColorStop(0, "rgba(16, 185, 129, 0.20)");
        g1.addColorStop(0.5, "rgba(16, 185, 129, 0.06)");
        g1.addColorStop(1, "rgba(10, 11, 14, 0)");
      } else {
        g1.addColorStop(0, "rgba(16, 185, 129, 0.14)");
        g1.addColorStop(0.5, "rgba(59, 130, 246, 0.05)");
        g1.addColorStop(1, "rgba(246, 246, 243, 0)");
      }
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      // Subtle architectural dot matrix reacting near pointer
      var step = darkMode ? 36 : 32;
      var time = t * 0.001;
      for (var x = step * 0.5; x < w; x += step) {
        for (var y = step * 0.5; y < h; y += step) {
          var dx = x - cx;
          var dy = y - cy;
          var dist = Math.sqrt(dx * dx + dy * dy);
          var boost = Math.max(0, 1 - dist / 240);
          var wave = Math.sin(x * 0.012 + time) * Math.cos(y * 0.012 - time * 0.7) * 0.5 + 0.5;
          var r = 1.0 + boost * 1.6;
          if (darkMode) {
            ctx.fillStyle = "rgba(110, 231, 183, " + (0.06 + boost * 0.28 + wave * 0.04).toFixed(3) + ")";
          } else {
            ctx.fillStyle = boost > 0.18
              ? "rgba(5, 150, 105, " + (0.14 + boost * 0.34).toFixed(3) + ")"
              : "rgba(12, 13, 16, " + (0.07 + wave * 0.04).toFixed(3) + ")";
          }
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        requestAnimationFrame(drawFrame);
      }
    }

    drawFrame(0);
  }

  // Scroll-Craft Scrubbing Quote + 4-Stage Active Step Tracker + Reading Rail
  function initScrollCraft() {
    var progressBar = document.getElementById("scroll-progress");
    var quoteEl = document.getElementById("scrub-quote");
    var quoteWords = [];
    if (quoteEl) {
      var rawWords = quoteEl.textContent.trim().split(/\s+/);
      quoteEl.innerHTML = rawWords
        .map(function (w) { return "<span class=\"scrub-word\">" + escapeHtml(w) + "</span>"; })
        .join(" ");
      quoteWords = Array.prototype.slice.call(quoteEl.querySelectorAll(".scrub-word"));
    }

    var stageCards = Array.prototype.slice.call(document.querySelectorAll("[data-stage-step]"));
    var stageNumEl = document.getElementById("stage-counter-num");
    var stageRailEl = document.getElementById("stage-rail-fill");
    var revealNodes = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

    function updateScrollEffects() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressBar) {
        progressBar.style.width = Math.min(100, (scrollTop / maxScroll) * 100).toFixed(2) + "%";
      }

      var vh = window.innerHeight || 900;
      var nearBottom = (scrollTop + vh) >= (document.documentElement.scrollHeight - 160);

      // Reveal nodes
      revealNodes.forEach(function (el) {
        if (el.classList.contains("is-in")) return;
        if (nearBottom || el.getBoundingClientRect().top <= vh + 140) {
          el.classList.add("is-in");
        }
      });

      // Scrubbing manifesto words
      if (quoteEl && quoteWords.length) {
        var qr = quoteEl.getBoundingClientRect();
        var p = Math.max(0, Math.min(1, (vh * 0.85 - qr.top) / (vh * 0.58 + qr.height)));
        var litCount = prefersReduced ? quoteWords.length : Math.ceil(p * quoteWords.length);
        quoteWords.forEach(function (w, idx) {
          w.classList.toggle("is-lit", idx < litCount);
        });
      }

      // Active stage indicator
      if (stageCards.length) {
        var activeStep = 1;
        stageCards.forEach(function (card) {
          var cr = card.getBoundingClientRect();
          if (cr.top <= vh * 0.52) {
            activeStep = Number(card.getAttribute("data-stage-step") || 1);
          }
        });
        stageCards.forEach(function (card) {
          card.classList.toggle("is-active", Number(card.getAttribute("data-stage-step")) === activeStep);
        });
        if (stageNumEl) stageNumEl.textContent = "0" + activeStep;
        if (stageRailEl) stageRailEl.style.width = (activeStep * 25) + "%";
      }
    }

    window.addEventListener("scroll", updateScrollEffects, { passive: true });
    window.addEventListener("resize", function () {
      positionTabIndicator();
      updateScrollEffects();
    }, { passive: true });
    updateScrollEffects();

    // GSAP ScrollTrigger subtle depth choreography (without hijacking native scroll)
    if (!prefersReduced && typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
      try {
        window.gsap.registerPlugin(window.ScrollTrigger);
        window.gsap.utils.toArray(".bento-card").forEach(function (card, idx) {
          window.gsap.fromTo(
            card,
            { y: 26, opacity: 0.92 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              delay: (idx % 2) * 0.08,
              ease: "power3.out",
              scrollTrigger: { trigger: card, start: "top 88%", once: true }
            }
          );
        });
      } catch (e) {}
    }
  }

  function bindUi() {
    document.querySelectorAll(".tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-tab");
        if (target) activateTab(target);
      });
    });

    document.querySelectorAll("[data-activate-tab]").forEach(function (link) {
      link.addEventListener("click", function () {
        var target = link.getAttribute("data-activate-tab");
        if (target) activateTab(target);
      });
    });

    document.querySelectorAll("[data-quick-channel]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        selectChannelAndScroll(chip.getAttribute("data-quick-channel"));
      });
    });

    // Omni-bar live search + dropdown
    var omniInput = document.getElementById("omni-input");
    var omniResults = document.getElementById("omni-results");
    var omniGoBtn = document.getElementById("omni-go-btn");

    function pickChannel(key, usage) {
      if (omniResults) omniResults.hidden = true;
      closeCmdModal();
      selectChannelAndScroll(key, usage);
    }

    if (omniInput && omniResults) {
      omniInput.addEventListener("focus", function () {
        renderCommandList(omniResults, omniInput.value, pickChannel);
        omniResults.hidden = false;
      });
      omniInput.addEventListener("input", function () {
        renderCommandList(omniResults, omniInput.value, pickChannel);
        omniResults.hidden = false;
      });
      omniInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          var res = parseQueryAndMatch(omniInput.value);
          if (res.items.length) pickChannel(res.items[0].channel_key, res.usage);
        } else if (e.key === "Escape") {
          omniResults.hidden = true;
          omniInput.blur();
        }
      });
      document.addEventListener("click", function (e) {
        if (!omniInput.contains(e.target) && !omniResults.contains(e.target)) {
          omniResults.hidden = true;
        }
      });
    }

    if (omniGoBtn) {
      omniGoBtn.addEventListener("click", function () {
        var val = omniInput ? omniInput.value : "";
        var res = parseQueryAndMatch(val);
        if (res.items.length) pickChannel(res.items[0].channel_key, res.usage);
        else selectChannelAndScroll("gemini-google-vertex");
      });
    }

    // ⌘K Command Palette Modal
    var cmdBackdrop = document.getElementById("cmd-backdrop");
    var cmdInput = document.getElementById("cmd-input");
    var cmdList = document.getElementById("cmd-list");

    function openCmdModal() {
      if (!cmdBackdrop || !cmdInput || !cmdList) return;
      cmdBackdrop.hidden = false;
      cmdInput.value = "";
      renderCommandList(cmdList, "", pickChannel);
      cmdInput.focus();
    }

    function closeCmdModal() {
      if (cmdBackdrop) cmdBackdrop.hidden = true;
    }

    ["open-cmd-btn", "omni-kbd-btn"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("click", openCmdModal);
    });

    var cmdClose = document.getElementById("cmd-close-btn");
    if (cmdClose) cmdClose.addEventListener("click", closeCmdModal);

    if (cmdBackdrop) {
      cmdBackdrop.addEventListener("click", function (e) {
        if (e.target === cmdBackdrop) closeCmdModal();
      });
    }

    if (cmdInput && cmdList) {
      cmdInput.addEventListener("input", function () {
        renderCommandList(cmdList, cmdInput.value, pickChannel);
      });
      cmdInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          var res = parseQueryAndMatch(cmdInput.value);
          if (res.items.length) pickChannel(res.items[0].channel_key, res.usage);
        } else if (e.key === "Escape") {
          closeCmdModal();
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (cmdBackdrop && !cmdBackdrop.hidden) closeCmdModal();
        else openCmdModal();
      } else if (e.key === "Escape") {
        closeCmdModal();
      }
    });

    // Copy Ref Code pill
    var copyBtn = document.getElementById("copy-ref-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var code = copyBtn.getAttribute("data-copy") || "D4E9C4460E04";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(function () {});
        }
        var status = document.getElementById("copy-ref-status");
        if (status) {
          status.textContent = "Copied " + code;
          setTimeout(function () { status.textContent = "Ref " + code; }, 1800);
        }
        showToast("Copied invitation code " + code);
      });
    }

    window.addEventListener("hashchange", function () {
      var h = (window.location.hash || "").replace(/^#/, "");
      if (h === "payout-tab" || h === "referral-tab" || h === "public-apis-tab") {
        activateTab(h);
      }
    });

    document.querySelectorAll("#provider-pills .pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        document.querySelectorAll("#provider-pills .pill").forEach(function (p) { p.classList.remove("active"); });
        pill.classList.add("active");
        state.activeProvider = pill.getAttribute("data-provider") || "all";
        renderRatesTable();
      });
    });

    var ratesSearch = document.getElementById("rates-search");
    if (ratesSearch) {
      ratesSearch.addEventListener("input", function () {
        state.ratesQuery = ratesSearch.value;
        renderRatesTable();
      });
    }

    var select = document.getElementById("channel-select");
    var monthlyInput = document.getElementById("monthly-usd");
    var slider = document.getElementById("monthly-slider");
    if (select) select.addEventListener("change", updatePayout);
    if (monthlyInput) monthlyInput.addEventListener("input", updatePayout);
    if (slider && monthlyInput) {
      slider.addEventListener("input", function () {
        monthlyInput.value = slider.value;
        updatePayout();
      });
    }

    document.querySelectorAll(".preset-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!monthlyInput) return;
        monthlyInput.value = btn.getAttribute("data-preset") || "1000";
        updatePayout();
      });
    });

    var addPortBtn = document.getElementById("add-portfolio-btn");
    if (addPortBtn && select && monthlyInput) {
      addPortBtn.addEventListener("click", function () {
        var ch = state.channels.find(function (c) { return c.channel_key === select.value; });
        var usage = Math.max(0, Number(monthlyInput.value) || 0);
        if (!ch || usage <= 0) return;
        state.portfolio.push({
          channel_key: ch.channel_key,
          usage: usage,
          sugUsd: usage * (Number(ch.suggested_rate || 0) / 100.0),
          maxUsd: usage * (Number(ch.max_rate || 0) / 100.0)
        });
        renderPortfolio();
        showToast("Added " + ch.channel_key + " to monthly stack");
      });
    }

    var clearPortBtn = document.getElementById("clear-portfolio-btn");
    if (clearPortBtn) {
      clearPortBtn.addEventListener("click", function () {
        state.portfolio = [];
        renderPortfolio();
      });
    }

    ["ref-suppliers", "ref-earnings", "ref-prior"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", updateReferral);
    });

    var apiSearch = document.getElementById("public-api-search");
    if (apiSearch) {
      apiSearch.addEventListener("input", function () {
        renderPublicApisTable(apiSearch.value);
      });
    }
  }

  function loadJsonData() {
    fetch("./data/rates.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && Array.isArray(data.channels) && data.channels.length) {
          state.channels = data.channels;
          populateChannelSelect();
          updatePayout();
          renderRatesTable();
        }
      })
      .catch(function () {});

    fetch("./data/public_apis_ai.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && Array.isArray(data.apis)) {
          state.publicApis = data.apis;
          renderPublicApisTable("");
        }
      })
      .catch(function () {});
  }

  document.addEventListener("DOMContentLoaded", function () {
    populateChannelSelect();
    bindUi();
    initNavPill();
    initSpotlightAndTilt();
    initCanvasLayer("hero-canvas", false);
    initCanvasLayer("cta-canvas", true);
    initScrollCraft();

    var initialHash = (window.location.hash || "").replace(/^#/, "");
    if (initialHash === "payout-tab" || initialHash === "referral-tab" || initialHash === "public-apis-tab") {
      activateTab(initialHash);
    } else {
      requestAnimationFrame(positionTabIndicator);
    }

    updatePayout();
    updateReferral();
    renderRatesTable();
    loadJsonData();
  });
})();
