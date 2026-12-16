/* APIKEY.IM — Live Visual Quota-to-USDT Flow & 26-Channel Direct Rate Sheet */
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

  var FLOW_EXAMPLES = {
    vertex: {
      channel: "gemini-google-vertex",
      plan: "Google Vertex AI",
      usage: "$1,000",
      multPill: "\u00d7 1.50  ($1 \u2192 $1.50)",
      payout: "+$1,500 USDT",
      perDollar: "$1 used \u2192 $1.20 sug / $1.50 max",
      badge: "PEAK RATE",
      formula: "<strong>$1,000</strong> \u00d7 <strong>1.50</strong> = <strong>$1,500 USDT</strong>"
    },
    aistudio: {
      channel: "gemini-google-aistudio",
      plan: "Google AI Studio",
      usage: "$1,000",
      multPill: "\u00d7 1.00  ($1 \u2192 $1.00)",
      payout: "+$1,000 USDT",
      perDollar: "$1 used \u2192 $0.80 sug / $1.00 max",
      badge: "1:1 MAX",
      formula: "<strong>$1,000</strong> \u00d7 <strong>1.00</strong> = <strong>$1,000 USDT</strong>"
    },
    "claude-api": {
      channel: "claude-anthropic",
      plan: "Anthropic Claude API",
      usage: "$1,000",
      multPill: "\u00d7 0.6875  ($1 \u2192 $0.6875)",
      payout: "+$687.50 USDT",
      perDollar: "$1 used \u2192 $0.55 sug / $0.6875 max",
      badge: "HIGH DEMAND",
      formula: "<strong>$1,000</strong> \u00d7 <strong>0.6875</strong> = <strong>$687.50 USDT</strong>"
    },
    "claude-max": {
      channel: "claude-max-plan",
      plan: "Claude Max Plan",
      usage: "$500",
      multPill: "\u00d7 0.375  ($1 \u2192 $0.375)",
      payout: "+$187.50 USDT",
      perDollar: "$1 used \u2192 $0.28 sug / $0.375 max",
      badge: "HIKED DEC 16",
      formula: "<strong>$500</strong> \u00d7 <strong>0.375</strong> = <strong>$187.50 USDT</strong>"
    },
    "gemini-ultra": {
      channel: "gemini-ultra-plan",
      plan: "Gemini Ultra Plan",
      usage: "$500",
      multPill: "\u00d7 0.375  ($1 \u2192 $0.375)",
      payout: "+$187.50 USDT",
      perDollar: "$1 used \u2192 $0.375 flat sug & max",
      badge: "HIKED DEC 16",
      formula: "<strong>$500</strong> \u00d7 <strong>0.375</strong> = <strong>$187.50 USDT</strong>"
    },
    azure: {
      channel: "gpt-azure",
      plan: "Azure OpenAI EastUS2",
      usage: "$2,000",
      multPill: "\u00d7 0.264  ($1 \u2192 $0.264)",
      payout: "+$528 USDT",
      perDollar: "$1 used \u2192 $0.20 sug / $0.264 max",
      badge: "URGENT EASTUS2",
      formula: "<strong>$2,000</strong> \u00d7 <strong>0.264</strong> = <strong>$528 USDT</strong>"
    }
  };

  var FLOW_ORDER = ["vertex", "aistudio", "claude-api", "claude-max", "gemini-ultra", "azure"];

  var state = {
    channels: FALLBACK_RATES.channels.slice(),
    publicApis: [],
    activeProvider: "all",
    ratesQuery: "",
    flowIndex: 0,
    flowTimer: null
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
    if (el.tagName === "DETAILS") el.open = true;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderFlowExample(key) {
    var ex = FLOW_EXAMPLES[key] || FLOW_EXAMPLES.vertex;
    state.flowIndex = Math.max(0, FLOW_ORDER.indexOf(key));
    document.querySelectorAll(".flow-tab").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-flow") === key);
    });
    var setText = function (id, txt) {
      var el = document.getElementById(id);
      if (el) el.textContent = txt;
    };
    setText("flow-channel", ex.channel);
    setText("flow-plan-name", ex.plan);
    setText("flow-usage", ex.usage);
    setText("flow-mult-pill", ex.multPill);
    setText("flow-payout", ex.payout);
    setText("flow-per-dollar", ex.perDollar);
    setText("flow-badge-note", ex.badge);
    var formulaEl = document.getElementById("flow-formula-text");
    if (formulaEl) formulaEl.innerHTML = ex.formula;
  }

  function startFlowAutoCycle() {
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    stopFlowAutoCycle();
    state.flowTimer = setInterval(function () {
      state.flowIndex = (state.flowIndex + 1) % FLOW_ORDER.length;
      renderFlowExample(FLOW_ORDER[state.flowIndex]);
    }, 4500);
  }

  function stopFlowAutoCycle() {
    if (state.flowTimer) {
      clearInterval(state.flowTimer);
      state.flowTimer = null;
    }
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
      var barW = Math.max(8, Math.min(100, Math.round((max / 150.0) * 100)));
      var tr = document.createElement("tr");
      tr.innerHTML =
        "<td><code>" + escapeHtml(ch.channel_key) + "</code></td>" +
        "<td class=\"num\"><span>" + fmtPerDollar(sug) + "</span><span class=\"rate-pct\">(" + fmtPct(sug) + ")</span></td>" +
        "<td class=\"num\"><div class=\"max-cell\"><span class=\"payout-chip\">" + fmtPerDollar(max) + "</span><span class=\"rate-pct\">(" + fmtPct(max) + ")</span><span class=\"micro-bar\"><span class=\"micro-bar-fill\" style=\"width:" + barW + "%;display:block;\"></span></span></div></td>" +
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
      "10 suppliers &times; $2,500 = " +
      fmtUsdClean(r.tier1_total) + " (T1) + " +
      fmtUsdClean(r.tier2_total) + " (T2) = <strong>" +
      fmtUsdClean(r.total_rewards) + " USDT</strong>";
  }

  function bindUi() {
    document.querySelectorAll(".flow-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        stopFlowAutoCycle();
        renderFlowExample(btn.getAttribute("data-flow"));
      });
    });

    var board = document.querySelector(".flow-board");
    if (board) {
      board.addEventListener("pointerenter", stopFlowAutoCycle);
    }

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
          setTimeout(function () { status.textContent = "Ref " + code; }, 1800);
        }
        showToast("Copied invitation code " + code);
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
    renderFlowExample("vertex");
    startFlowAutoCycle();
    renderRatesTable();
    renderReferralExample();
    loadJsonData();
    if ((window.location.hash || "").replace(/^#/, "") === "public-apis-tab") {
      activateTab("public-apis-tab");
    }
  });
})();
