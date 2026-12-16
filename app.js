/* APIKEY.IM AI API Payout Calculator, Public AI APIs Explorer & Scroll Reveals */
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
    portfolio: []
  };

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
        opt.textContent = ch.channel_key + " (" + fmtPct(ch.suggested_rate) + " suggested, " + fmtPct(ch.max_rate) + " max)";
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
      sliderLabel.textContent = "$" + usage.toLocaleString("en-US") + " / mo";
    }
    var provTag = document.getElementById("selected-provider-tag");
    if (provTag) {
      provTag.textContent = String(ch.provider || "").toUpperCase();
    }
    syncPresetHighlight(usage);

    document.getElementById("suggested-payout").textContent = fmtUsd(sugUsd) + " USDT";
    document.getElementById("max-payout").textContent = fmtUsd(maxUsd) + " USDT";
    document.getElementById("suggested-rate-label").textContent = "Suggested rate: " + fmtPct(sugPct);
    document.getElementById("max-rate-label").textContent = "Max rate: " + fmtPct(maxPct);

    var annualEl = document.getElementById("annual-suggested-out");
    if (annualEl) {
      annualEl.textContent = fmtUsd(sugUsd * 12) + " USDT";
    }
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
    document.getElementById("ref-tier1-out").textContent = fmtUsd(res.tier1_total);
    document.getElementById("ref-tier2-out").textContent = fmtUsd(res.tier2_total);
    document.getElementById("ref-total-out").textContent = fmtUsd(res.total_rewards);
    document.getElementById("ref-cumulative-label").textContent = "Cumulative: " + fmtUsd(res.cumulative);
    document.getElementById("ref-tier2-status").textContent = res.tier2_unlocked
      ? "Tier 2 active (>= 1,000 USDT)"
      : "Below 1,000 USDT threshold";

    var pct = Math.min(100, Math.round((res.cumulative / 1000.0) * 100));
    var pctEl = document.getElementById("ref-progress-pct");
    var fillEl = document.getElementById("ref-progress-fill");
    if (pctEl) pctEl.textContent = pct + "%";
    if (fillEl) fillEl.style.width = pct + "%";
  }

  function selectChannelAndScroll(channelKey) {
    var select = document.getElementById("channel-select");
    if (!select) return;
    activateTab("payout-tab");
    select.value = channelKey;
    updatePayout();
    var calc = document.getElementById("calculator");
    if (calc) calc.scrollIntoView({ behavior: "smooth", block: "start" });
    showToast("Loaded " + channelKey + " into calculator");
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
        "<td>" + escapeHtml(ch.provider.toUpperCase()) + "</td>" +
        "<td class=\"num\">" + fmtPct(ch.suggested_rate) + "</td>" +
        "<td><div class=\"rate-bar-cell\"><strong class=\"num\" style=\"min-width: 54px;\">" + fmtPct(ch.max_rate) + "</strong><div class=\"rate-bar-track\"><div class=\"rate-bar-fill\" style=\"width:" + barWidth + "%;\"></div></div></div></td>" +
        "<td class=\"num\">" + escapeHtml(ch.source_date || "2026-12-16") + "</td>" +
        "<td><button type=\"button\" class=\"row-calc-btn\" data-calc-channel=\"" + escapeHtml(ch.channel_key) + "\">Calculate</button></td>";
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
  }

  function initScrollReveals() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    if (!nodes.length) return;

    function revealVisible() {
      var vh = window.innerHeight || 900;
      var nearBottom = (window.scrollY + vh) >= (document.documentElement.scrollHeight - 160);
      nodes.forEach(function (el) {
        if (el.classList.contains("is-in")) return;
        var rect = el.getBoundingClientRect();
        if (nearBottom || rect.top <= vh + 140) {
          el.classList.add("is-in");
        }
      });
    }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "140px 0px 140px 0px", threshold: 0 }
      );
      nodes.forEach(function (el) { io.observe(el); });
    }

    window.addEventListener("scroll", revealVisible, { passive: true });
    window.addEventListener("resize", revealVisible, { passive: true });
    revealVisible();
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
        showToast("Added " + ch.channel_key + " to stack");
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
    initScrollReveals();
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
