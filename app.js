/* APIKEY.IM AI API Payout Calculator & Public AI APIs Directory (Static Relative-Path App) */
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
      { channel_key: "gpt-azure", provider: "gpt", suggested_rate: 20.0, max_rate: 24.0, source_date: "2026-12-16", notes: "ocr" },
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
    activeProvider: "all"
  };

  function fmtPct(val) {
    if (val === null || val === undefined || isNaN(val)) return "—";
    var num = Number(val);
    return Number.isInteger(num) ? String(num) + "%" : num.toFixed(2).replace(/\.?0+$/, "") + "%";
  }

  function fmtUsd(val) {
    var num = Number(val || 0);
    return "$" + num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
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
        opt.textContent = ch.channel_key + " (sug " + fmtPct(ch.suggested_rate) + " / max " + fmtPct(ch.max_rate) + ")";
        optgroup.appendChild(opt);
      });
      select.appendChild(optgroup);
    });
    if (prev && state.channels.some(function (c) { return c.channel_key === prev; })) {
      select.value = prev;
    } else if (state.channels.some(function (c) { return c.channel_key === "claude-anthropic"; })) {
      select.value = "claude-anthropic";
    }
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

    document.getElementById("suggested-payout").textContent = fmtUsd(sugUsd) + " USDT";
    document.getElementById("max-payout").textContent = fmtUsd(maxUsd) + " USDT";
    document.getElementById("suggested-rate-label").textContent = "Suggested rate: " + fmtPct(sugPct);
    document.getElementById("max-rate-label").textContent = "Max rate: " + fmtPct(maxPct);
  }

  function updateReferral() {
    var nEl = document.getElementById("ref-suppliers");
    var eEl = document.getElementById("ref-earnings");
    var pEl = document.getElementById("ref-prior");
    if (!nEl || !eEl || !pEl) return;
    var res = calculateReferralRewards(nEl.value, eEl.value, pEl.value);
    document.getElementById("ref-tier1-out").textContent = fmtUsd(res.tier1_total);
    document.getElementById("ref-tier2-out").textContent = fmtUsd(res.tier2_total);
    document.getElementById("ref-total-out").textContent = fmtUsd(res.total_rewards);
    document.getElementById("ref-cumulative-label").textContent = "Cumulative: " + fmtUsd(res.cumulative);
    document.getElementById("ref-tier2-status").textContent = res.tier2_unlocked
      ? "Tier 2 unlocked (>= 1,000 USDT)"
      : "Locked (< 1,000 USDT threshold)";
  }

  function renderRatesTable() {
    var tbody = document.getElementById("rates-tbody");
    if (!tbody) return;
    var filtered = state.activeProvider === "all"
      ? state.channels
      : state.channels.filter(function (c) { return c.provider === state.activeProvider; });
    tbody.innerHTML = "";
    filtered.forEach(function (ch) {
      var tr = document.createElement("tr");
      var note = ch.channel_key === "gpt-azure" ? "Urgent: GPT-6.3-Astra EastUS2" : (ch.notes || "verified");
      tr.innerHTML =
        "<td><code>" + ch.channel_key + "</code></td>" +
        "<td>" + ch.provider.toUpperCase() + "</td>" +
        "<td>" + fmtPct(ch.suggested_rate) + "</td>" +
        "<td><strong>" + fmtPct(ch.max_rate) + "</strong></td>" +
        "<td>" + (ch.source_date || "2026-12-16") + "</td>" +
        "<td>" + note + "</td>";
      tbody.appendChild(tr);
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
    rows.forEach(function (item) {
      var rateStr = item.max_rate !== null && item.max_rate !== undefined
        ? fmtPct(item.suggested_rate) + " / " + fmtPct(item.max_rate)
        : "Open JSON Feed";
      var tr = document.createElement("tr");
      tr.innerHTML =
        "<td><a href=\"" + item.docs_url + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + item.api + "</a></td>" +
        "<td>" + item.category + "</td>" +
        "<td><code>" + item.auth + "</code></td>" +
        "<td>" + item.https + " / " + item.cors + "</td>" +
        "<td><code>" + item.channel_key + "</code></td>" +
        "<td><strong>" + rateStr + "</strong></td>";
      tbody.appendChild(tr);
    });
  }

  function activateTab(tabId) {
    var btn = document.querySelector('.tab-btn[data-tab="' + tabId + '"]');
    var panel = document.getElementById(tabId);
    if (!btn || !panel) return;
    document.querySelectorAll(".tab-btn").forEach(function (b) { b.classList.remove("active"); });
    document.querySelectorAll(".tab-panel").forEach(function (p) { p.classList.remove("active"); });
    btn.classList.add("active");
    panel.classList.add("active");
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

    var select = document.getElementById("channel-select");
    var monthlyInput = document.getElementById("monthly-usd");
    if (select) select.addEventListener("change", updatePayout);
    if (monthlyInput) monthlyInput.addEventListener("input", updatePayout);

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
    var initialHash = (window.location.hash || "").replace(/^#/, "");
    if (initialHash === "payout-tab" || initialHash === "referral-tab" || initialHash === "public-apis-tab") {
      activateTab(initialHash);
    }
    updatePayout();
    updateReferral();
    renderRatesTable();
    loadJsonData();
  });
})();
