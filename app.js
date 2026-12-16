/* APIKEY.IM — Direct $1 -> $0.xx Payout Examples, 26-Channel Ledger & Subtle Canvas */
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

  var HERO_EXAMPLES = {
    vertex: {
      usage: "$1,000",
      multLabel: "Max rate (Vertex AI)",
      mult: "1.50",
      result: "$1,500 USDT",
      perDollar: "$1 used -> $1.20 suggested / $1.50 max",
      note: "Channel: gemini-google-vertex · Instant payouts up to $10,000 USDT"
    },
    aistudio: {
      usage: "$1,000",
      multLabel: "Max rate (AI Studio)",
      mult: "1.00",
      result: "$1,000 USDT",
      perDollar: "$1 used -> $0.80 suggested / $1.00 max",
      note: "Channel: gemini-google-aistudio & gemini-openrouter · 1:1 max value"
    },
    "claude-api": {
      usage: "$1,000",
      multLabel: "Max rate (Claude API)",
      mult: "0.6875",
      result: "$687.50 USDT",
      perDollar: "$1 used -> $0.55 suggested / $0.6875 max",
      note: "Channel: claude-anthropic, claude-openrouter, claude-vercel"
    },
    "claude-max": {
      usage: "$500",
      multLabel: "Max rate (Claude Max)",
      mult: "0.375",
      result: "$187.50 USDT",
      perDollar: "$1 used -> $0.28 suggested / $0.375 max",
      note: "Channel: claude-max-plan · Hiked Dec 16 from 35% to 37.50%"
    },
    "gemini-ultra": {
      usage: "$500",
      multLabel: "Flat rate (Gemini Ultra)",
      mult: "0.375",
      result: "$187.50 USDT",
      perDollar: "$1 used -> $0.375 flat suggested & max",
      note: "Channel: gemini-ultra-plan · Hiked Dec 16 from 25% to 37.50%"
    },
    azure: {
      usage: "$2,000",
      multLabel: "Max rate (Azure EastUS2)",
      mult: "0.264",
      result: "$528 USDT",
      perDollar: "$1 used -> $0.20 suggested / $0.264 max",
      note: "Channel: gpt-azure · Urgent GPT-6.3-Astra EastUS2 demand"
    }
  };

  var state = {
    channels: FALLBACK_RATES.channels.slice(),
    publicApis: [],
    activeProvider: "all",
    ratesQuery: ""
  };

  function fmtPct(val) {
    if (val === null || val === undefined || isNaN(val)) return "-";
    var num = Number(val);
    return Number.isInteger(num) ? String(num) + "%" : num.toFixed(2).replace(/\.?0+$/, "") + "%";
  }

  function fmtPerDollar(pct) {
    var val = Number(pct || 0) / 100.0;
    var s = val.toFixed(4).replace(/0+$/, "");
    if (s.endsWith(".")) s += "00";
    else if (s.split(".")[1].length === 1) s += "0";
    return "$" + s;
  }

  function fmtUsdClean(val) {
    var num = Number(val || 0);
    return "$" + num.toLocaleString("en-US", {
      minimumFractionDigits: Number.isInteger(num) ? 0 : 2,
      maximumFractionDigits: 2
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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
    }, 2000);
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

  function activateTab(tabId) {
    var el = document.getElementById(tabId);
    if (!el) return;
    if (el.tagName === "DETAILS") {
      el.open = true;
    }
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderHeroExample(key) {
    var ex = HERO_EXAMPLES[key] || HERO_EXAMPLES.vertex;
    document.querySelectorAll(".formula-pill").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-example") === key);
    });
    var set = function (id, txt) {
      var el = document.getElementById(id);
      if (el) el.textContent = txt;
    };
    set("eq-usage", ex.usage);
    set("eq-mult-label", ex.multLabel);
    set("eq-mult", ex.mult);
    set("eq-result", ex.result);
    set("eq-per-dollar", ex.perDollar.replace("->", "\u2192"));
    set("eq-note", ex.note);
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

    filtered.sort(function (a, b) {
      return Number(b.max_rate || 0) - Number(a.max_rate || 0);
    });

    tbody.innerHTML = "";
    if (!filtered.length) {
      tbody.innerHTML = "<tr><td colspan=\"4\">No channels match your search.</td></tr>";
      return;
    }

    filtered.forEach(function (ch) {
      var sug = Number(ch.suggested_rate || 0);
      var max = Number(ch.max_rate || 0);
      var sug1k = 1000 * (sug / 100.0);
      var max1k = 1000 * (max / 100.0);
      var tr = document.createElement("tr");
      tr.innerHTML =
        "<td><code>" + escapeHtml(ch.channel_key) + "</code></td>" +
        "<td class=\"num\"><span>" + fmtPerDollar(sug) + "</span><span class=\"rate-pct\">(" + fmtPct(sug) + ")</span></td>" +
        "<td class=\"num\"><span class=\"payout-chip\">" + fmtPerDollar(max) + "</span><span class=\"rate-pct\">(" + fmtPct(max) + ")</span></td>" +
        "<td class=\"num\"><strong>" + fmtUsdClean(sug1k) + " &ndash; " + fmtUsdClean(max1k) + " USDT</strong></td>";
      tbody.appendChild(tr);
    });
  }

  function renderPublicApisTable() {
    var tbody = document.getElementById("public-apis-tbody");
    if (!tbody) return;
    tbody.innerHTML = "";
    if (!state.publicApis.length) {
      tbody.innerHTML = "<tr><td colspan=\"6\">Loading public AI APIs...</td></tr>";
      return;
    }
    state.publicApis.forEach(function (item) {
      var rateStr = item.max_rate !== null && item.max_rate !== undefined
        ? fmtPerDollar(item.suggested_rate) + " / " + fmtPerDollar(item.max_rate)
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

  function renderReferralExample() {
    var el = document.getElementById("ref-example-out");
    if (!el) return;
    var r = calculateReferralRewards(10, 2500, 0);
    el.innerHTML =
      "Example (10 suppliers &times; $2,500): " +
      fmtUsdClean(r.tier1_total) + " (T1) + " +
      fmtUsdClean(r.tier2_total) + " (T2) = <strong>" +
      fmtUsdClean(r.total_rewards) + " USDT</strong>";
  }

  function initSubtleHeroCanvas() {
    var canvas = document.getElementById("hero-canvas");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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

    var animId = null;

    function draw() {
      animId = null;
      var dx = pointer.tx - pointer.x;
      var dy = pointer.ty - pointer.y;
      pointer.x += dx * 0.14;
      pointer.y += dy * 0.14;
      ctx.clearRect(0, 0, w, h);

      var cx = w * pointer.x;
      var cy = h * pointer.y;
      var grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.45);
      grad.addColorStop(0, "rgba(16, 185, 129, 0.11)");
      grad.addColorStop(1, "rgba(248, 248, 246, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      var step = 34;
      for (var x = step * 0.5; x < w; x += step) {
        for (var y = step * 0.5; y < h; y += step) {
          var dist = Math.hypot(x - cx, y - cy);
          var boost = Math.max(0, 1 - dist / 220);
          ctx.fillStyle = boost > 0.15
            ? "rgba(5, 150, 105, " + (0.14 + boost * 0.28).toFixed(3) + ")"
            : "rgba(12, 13, 16, 0.065)";
          ctx.beginPath();
          ctx.arc(x, y, 1 + boost * 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced && (Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002)) {
        animId = requestAnimationFrame(draw);
      }
    }

    function scheduleDraw() {
      if (!animId) animId = requestAnimationFrame(draw);
    }

    canvas.parentElement.addEventListener("pointermove", function (e) {
      var rect = canvas.parentElement.getBoundingClientRect();
      pointer.tx = (e.clientX - rect.left) / Math.max(1, rect.width);
      pointer.ty = (e.clientY - rect.top) / Math.max(1, rect.height);
      if (!prefersReduced) scheduleDraw();
    }, { passive: true });

    window.addEventListener("resize", function () {
      resize();
      draw();
    }, { passive: true });
    resize();
    draw();
  }

  function bindUi() {
    document.querySelectorAll(".formula-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        renderHeroExample(btn.getAttribute("data-example"));
      });
    });

    document.querySelectorAll("[data-open-public-apis]").forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        activateTab("public-apis-tab");
      });
    });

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
          setTimeout(function () { status.textContent = "Code " + code; }, 1800);
        }
        showToast("Copied code " + code);
      });
    }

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

    window.addEventListener("hashchange", function () {
      if ((window.location.hash || "").replace(/^#/, "") === "public-apis-tab") {
        activateTab("public-apis-tab");
      }
    });
  }

  function loadJsonData() {
    fetch("./data/rates.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && Array.isArray(data.channels) && data.channels.length) {
          state.channels = data.channels;
          renderRatesTable();
        }
      })
      .catch(function () {});

    fetch("./data/public_apis_ai.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && Array.isArray(data.apis)) {
          state.publicApis = data.apis;
          renderPublicApisTable();
        }
      })
      .catch(function () {});
  }

  document.addEventListener("DOMContentLoaded", function () {
    bindUi();
    renderHeroExample("vertex");
    renderRatesTable();
    renderReferralExample();
    initSubtleHeroCanvas();
    loadJsonData();
    if ((window.location.hash || "").replace(/^#/, "") === "public-apis-tab") {
      activateTab("public-apis-tab");
    }
  });
})();
