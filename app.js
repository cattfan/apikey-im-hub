/* APIKEY.IM — Live Quota-to-USDT Dispatch & 26-Channel Rate Ledger */
(function () {
  "use strict";

  var CANONICAL_REF_URL = "https://www.apikey.im/register?ref=D4E9C4460E04";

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
      { channel_key: "gpt-azure", provider: "gpt", suggested_rate: 20.0, max_rate: 26.4, source_date: "2026-12-16", notes: "text_update" },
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
    volumePreset: 1000,
    lenis: null,
    webgl: null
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
    if (num > 0 && num < 1) {
      var tiny = num.toFixed(4).replace(/0+$/, "");
      if (tiny.endsWith(".")) tiny += "00";
      else if (tiny.split(".")[1].length === 1) tiny += "0";
      return "$" + tiny;
    }
    return "$" + num.toLocaleString("en-US", {
      minimumFractionDigits: Number.isInteger(num) ? 0 : 2,
      maximumFractionDigits: 2
    });
  }

  function fmtMult(rate) {
    var s = Number(rate || 0).toFixed(4).replace(/0+$/, "");
    if (s.endsWith(".")) s += "00";
    else if (s.split(".")[1].length === 1) s += "0";
    return s;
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

  function scrollToElement(el) {
    if (!el) return;
    if (state.lenis && typeof state.lenis.scrollTo === "function") {
      state.lenis.scrollTo(el, { offset: -74 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function activateTab(tabId) {
    var el = document.getElementById(tabId);
    if (!el) return;
    if (el.tagName === "DETAILS") el.open = true;
    scrollToElement(el);
  }

  function getStationBadge(ch) {
    var key = ch.channel_key;
    var max = Number(ch.max_rate || 0);
    if (key === "gemini-google-vertex") return { code: "VT-150", cls: "code-vertex", color: "#10b981", tag: "PEAK 150%" };
    if (key === "gemini-google-aistudio") return { code: "AS-100", cls: "code-aistudio", color: "#14b8a6", tag: "1:1 PAR" };
    if (key === "gemini-openrouter") return { code: "OR-100", cls: "code-aistudio", color: "#14b8a6", tag: "1:1 PAR" };
    if (key === "claude-max-plan") return { code: "CM-37", cls: "code-plan", color: "#f59e0b", tag: "HIKED DEC 16" };
    if (key === "gemini-ultra-plan") return { code: "GU-37", cls: "code-plan", color: "#f59e0b", tag: "HIKED DEC 16" };
    if (key === "gpt-azure") return { code: "AZ-26", cls: "code-azure", color: "#3b82f6", tag: "URGENT EASTUS2" };
    if (ch.provider === "gemini") return { code: "GM-" + Math.floor(max), cls: "code-aistudio", color: "#14b8a6", tag: "" };
    if (ch.provider === "claude") return { code: "CL-" + Math.floor(max), cls: "code-claude", color: "#ea5833", tag: "" };
    if (ch.provider === "gpt") return { code: "GP-" + Math.floor(max), cls: "code-azure", color: "#3b82f6", tag: "" };
    if (ch.provider === "grok") return { code: "GK-" + Math.floor(max), cls: "code-neutral", color: "#94a3b8", tag: "" };
    if (ch.provider === "kimi") return { code: "KM-" + Math.floor(max), cls: "code-neutral", color: "#94a3b8", tag: "" };
    return { code: "GL-" + Math.floor(max), cls: "code-neutral", color: "#94a3b8", tag: "" };
  }

  function updatePresetIndicator(btn, immediate) {
    var indicator = document.getElementById("preset-indicator");
    var track = document.getElementById("volume-presets");
    if (!indicator || !track || !btn) return;
    var left = btn.offsetLeft;
    var width = btn.offsetWidth;
    var tech = window.ApikeyTech;
    if (!immediate && tech && tech.motion && tech.motion.animate && tech.motion.spring) {
      tech.motion.animate(
        indicator,
        { x: left - 3, width: width + "px" },
        { type: tech.motion.spring, stiffness: 420, damping: 32 }
      );
    } else {
      indicator.style.transform = "translateX(" + (left - 3) + "px)";
      indicator.style.width = width + "px";
    }
  }

  function animateValueText(el, targetVal, suffix) {
    var tech = window.ApikeyTech;
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!tech || !tech.gsap || prefersReduced) {
      el.textContent = fmtUsdClean(targetVal) + suffix;
      return;
    }
    var prev = Number(el.getAttribute("data-num") || targetVal);
    var obj = { v: prev };
    el.setAttribute("data-num", String(targetVal));
    tech.gsap.to(obj, {
      v: targetVal,
      duration: 0.48,
      ease: "power3.out",
      onUpdate: function () {
        var displayVal = targetVal < 1 ? obj.v : Math.round(obj.v * 100) / 100;
        el.textContent = fmtUsdClean(displayVal) + suffix;
      },
      onComplete: function () {
        el.textContent = fmtUsdClean(targetVal) + suffix;
      }
    });
  }

  function applyVolumePreset(vol, immediate) {
    state.volumePreset = Number(vol) || 1000;
    var volLabel = fmtUsdClean(state.volumePreset);

    document.querySelectorAll("#volume-presets .preset-btn").forEach(function (btn) {
      var isMatch = Number(btn.getAttribute("data-volume")) === state.volumePreset;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
      if (isMatch) updatePresetIndicator(btn, immediate);
    });

    document.querySelectorAll("#routes-stack .route-row").forEach(function (row) {
      var maxMult = Number(row.getAttribute("data-rate-max") || 0);
      var formulaEl = row.querySelector("[data-formula]");
      var payoutEl = row.querySelector("[data-payout]");
      var payoutVal = state.volumePreset * maxMult;
      if (formulaEl) {
        formulaEl.textContent = volLabel + " × " + fmtMult(maxMult) + " =";
      }
      if (payoutEl) {
        if (immediate) {
          payoutEl.setAttribute("data-num", String(payoutVal));
          payoutEl.textContent = fmtUsdClean(payoutVal) + " USDT";
        } else {
          animateValueText(payoutEl, payoutVal, " USDT");
        }
      }
    });

    var colHead = document.getElementById("ledger-payout-col");
    if (colHead) colHead.textContent = "Est. per " + volLabel + " Used";
    var cap = document.getElementById("ledger-preset-caption");
    if (cap) cap.textContent = "Showing payout per " + volLabel + " quota used (switch preset above)";

    renderRatesTable();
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
      tbody.innerHTML = "<tr><td colspan=\"5\">No channels match your search.</td></tr>";
      return;
    }

    var baseVol = state.volumePreset || 1000;
    filtered.forEach(function (ch) {
      var sug = Number(ch.suggested_rate || 0);
      var max = Number(ch.max_rate || 0);
      var sugOut = baseVol * (sug / 100.0);
      var maxOut = baseVol * (max / 100.0);
      var barW = Math.max(8, Math.min(100, Math.round((max / 150.0) * 100)));
      var meta = getStationBadge(ch);
      var tagHtml = meta.tag
        ? "<span class=\"micro-pill " + (ch.channel_key === "gpt-azure" ? "pill-urgent" : "pill-hike") + "\">" + escapeHtml(meta.tag) + "</span>"
        : "";
      var outStr = Math.abs(sugOut - maxOut) < 0.0001
        ? fmtUsdClean(maxOut)
        : fmtUsdClean(sugOut) + "–" + fmtUsdClean(maxOut);

      var tr = document.createElement("tr");
      tr.innerHTML =
        "<td><div class=\"channel-cell\"><span class=\"station-code " + meta.cls + "\">" + escapeHtml(meta.code) + "</span><button type=\"button\" class=\"copy-key-btn\" data-copy-key=\"" + escapeHtml(ch.channel_key) + "\" title=\"Copy channel key\"><code>" + escapeHtml(ch.channel_key) + "</code></button>" + tagHtml + "</div></td>" +
        "<td class=\"num col-sug\"><span>" + fmtPerDollar(sug) + "</span><span class=\"rate-pct\">(" + fmtPct(sug) + ")</span></td>" +
        "<td class=\"num\"><div class=\"max-cell\"><span class=\"payout-chip" + (max >= 100 ? " payout-chip-peak" : "") + "\">" + fmtPerDollar(max) + "</span><span class=\"rate-pct\">(" + fmtPct(max) + ")</span><span class=\"micro-bar\"><span class=\"micro-bar-fill\" style=\"width:" + barW + "%;background:" + meta.color + ";\"></span></span></div></td>" +
        "<td class=\"num\"><strong>" + outStr + "<span class=\"rate-pct\"> USDT</span></strong></td>" +
        "<td class=\"num col-status\"><a class=\"status-pill status-link\" href=\"" + CANONICAL_REF_URL + "\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"Register with Ref D4E9C4460E04\">Sell &nearr;</a></td>";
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
      "10 suppliers × $2,500 = " +
      fmtUsdClean(r.tier1_total) + " (T1) + " +
      fmtUsdClean(r.tier2_total) + " (T2) = <strong>" +
      fmtUsdClean(r.total_rewards) + " USDT</strong>";
  }

  function initSpotlightPointers() {
    document.querySelectorAll(".spotlight-card").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
        card.style.setProperty("--my", (e.clientY - rect.top) + "px");
      }, { passive: true });
    });
  }

  function initMagneticButtons() {
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !window.ApikeyTech || !window.ApikeyTech.gsap) return;
    var gsap = window.ApikeyTech.gsap;
    document.querySelectorAll(".magnetic-btn").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var rect = btn.getBoundingClientRect();
        var dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
        var dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        gsap.to(btn, { x: dx, y: dy, duration: 0.25, ease: "power2.out" });
      });
      btn.addEventListener("pointerleave", function () {
        gsap.to(btn, { x: 0, y: 0, duration: 0.4, ease: "elastic.out(1, 0.45)" });
      });
    });
  }

  function initKineticTracks() {
    var tech = window.ApikeyTech;
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!tech || !tech.gsap || prefersReduced) return;
    var gsap = tech.gsap;

    // 1. Entrance choreography: crisp draw-in of the 5 express paths & subtle hero lift
    gsap.from("[data-hero-reveal]", {
      y: 16,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform,opacity"
    });

    document.querySelectorAll(".track-path").forEach(function (pathEl, idx) {
      gsap.fromTo(
        pathEl,
        { strokeDasharray: 100, strokeDashoffset: 100 },
        { strokeDashoffset: 0, duration: 0.9, delay: 0.18 + idx * 0.08, ease: "power3.out" }
      );
    });

    // 2. Continuous glowing optical packets traveling along each SVG path
    var packetSpecs = [
      { sel: ".pulse-vertex", path: ".track-vertex", dur: 2.3 },
      { sel: ".pulse-aistudio", path: ".track-aistudio", dur: 2.8 },
      { sel: ".pulse-claude", path: ".track-claude", dur: 3.1 },
      { sel: ".pulse-plan", path: ".track-plan", dur: 3.4 },
      { sel: ".pulse-azure", path: ".track-azure", dur: 3.0 }
    ];

    packetSpecs.forEach(function (spec, idx) {
      var dot = document.querySelector(spec.sel);
      var pathEl = document.querySelector(spec.path);
      if (!dot || !pathEl || typeof pathEl.getTotalLength !== "function") return;
      var totalLen = pathEl.getTotalLength();
      var proxy = { p: 0 };
      gsap.set(dot, { opacity: 0.95 });
      gsap.to(proxy, {
        p: 1,
        duration: spec.dur,
        delay: 0.45 + idx * 0.25,
        repeat: -1,
        ease: "none",
        onUpdate: function () {
          var pt = pathEl.getPointAtLength(proxy.p * totalLen);
          dot.setAttribute("cx", pt.x.toFixed(1));
          dot.setAttribute("cy", pt.y.toFixed(1));
          var fade = proxy.p < 0.08 ? proxy.p / 0.08 : proxy.p > 0.9 ? (1 - proxy.p) / 0.1 : 1;
          dot.setAttribute("opacity", (fade * 0.95).toFixed(2));
        }
      });
    });

    // 3. ScrollTrigger choreography on Boarding Pipeline (always visible by default — never opacity:0!)
    var railFill = document.getElementById("pipeline-rail-fill");
    if (railFill) {
      gsap.fromTo(
        railFill,
        { scaleX: 0.18 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#boarding",
            start: "top 82%",
            once: true
          }
        }
      );
    }

    gsap.from(".stage-card", {
      y: 14,
      duration: 0.55,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: "#pipeline-grid",
        start: "top 85%",
        once: true
      }
    });
  }

  function bindUi() {
    // Volume preset buttons
    document.querySelectorAll("#volume-presets .preset-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyVolumePreset(Number(btn.getAttribute("data-volume")), false);
      });
    });

    // Route hover -> sync with Three.js WebGL2 shader & focus lane; click -> filter ledger
    var stack = document.getElementById("routes-stack");
    var readout = document.getElementById("console-active-readout");
    document.querySelectorAll("#routes-stack .route-row").forEach(function (row) {
      row.addEventListener("pointerenter", function () {
        if (stack) stack.classList.add("has-focus");
        document.querySelectorAll("#routes-stack .route-row").forEach(function (r) {
          r.classList.toggle("is-active", r === row);
        });
        var routeId = row.getAttribute("data-route");
        if (state.webgl) state.webgl.setHighlight(routeId);
        var nameEl = row.querySelector(".route-name");
        var resEl = row.querySelector("[data-payout]");
        if (readout && nameEl && resEl) {
          readout.textContent = nameEl.textContent.trim() + " → " + resEl.textContent.trim() + " (click to filter ledger)";
        }
      });

      row.addEventListener("click", function () {
        var prov = row.getAttribute("data-provider") || "all";
        state.activeProvider = prov;
        document.querySelectorAll("#provider-pills .pill").forEach(function (p) {
          var active = p.getAttribute("data-provider") === prov;
          p.classList.toggle("active", active);
          p.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderRatesTable();
        scrollToElement(document.getElementById("rates"));
      });
    });

    if (stack) {
      stack.addEventListener("pointerleave", function () {
        stack.classList.remove("has-focus");
        document.querySelectorAll("#routes-stack .route-row").forEach(function (r) {
          r.classList.remove("is-active");
        });
        if (state.webgl) state.webgl.setHighlight(null);
        if (readout) readout.textContent = "Hover or tap any line · Click to filter 26-channel ledger";
      });
    }

    // Copy referral code button with Framer Motion spring feedback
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
          setTimeout(function () { status.textContent = "Copy " + code; }, 1900);
        }
        if (window.ApikeyTech && window.ApikeyTech.motion && window.ApikeyTech.motion.animate) {
          window.ApikeyTech.motion.animate(copyBtn, { scale: [1, 0.95, 1.02, 1] }, { duration: 0.32 });
        }
        showToast("Copied invitation code " + code);
      });
    }

    // Copy channel key delegation in 26-channel table
    var tbody = document.getElementById("rates-tbody");
    if (tbody) {
      tbody.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-copy-key]");
        if (!btn) return;
        var key = btn.getAttribute("data-copy-key");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(key).catch(function () {});
        }
        showToast("Copied channel key: " + key);
      });
    }

    // Provider filter pills
    document.querySelectorAll("#provider-pills .pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        document.querySelectorAll("#provider-pills .pill").forEach(function (p) {
          p.classList.remove("active");
          p.setAttribute("aria-selected", "false");
        });
        pill.classList.add("active");
        pill.setAttribute("aria-selected", "true");
        state.activeProvider = pill.getAttribute("data-provider") || "all";
        renderRatesTable();
      });
    });

    // Live search input
    var ratesSearch = document.getElementById("rates-search");
    if (ratesSearch) {
      ratesSearch.addEventListener("input", function () {
        state.ratesQuery = ratesSearch.value;
        renderRatesTable();
      });
    }

    // Public APIs tab trigger links
    document.querySelectorAll("[data-open-public-apis]").forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        activateTab("public-apis-tab");
      });
    });

    // Smooth internal anchor navigation via Lenis
    document.querySelectorAll('a[href^="#"]:not([data-open-public-apis])').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        var id = (anchor.getAttribute("href") || "").slice(1);
        var target = id ? document.getElementById(id) : null;
        if (!target) return;
        e.preventDefault();
        scrollToElement(target);
      });
    });

    window.addEventListener("hashchange", function () {
      if ((window.location.hash || "").replace(/^#/, "") === "public-apis-tab") {
        activateTab("public-apis-tab");
      }
    });

    window.addEventListener("resize", function () {
      var activeBtn = document.querySelector("#volume-presets .preset-btn.active");
      if (activeBtn) updatePresetIndicator(activeBtn, true);
    });
  }

  function hydrateHeroFromRates(data) {
    if (!data || !Array.isArray(data.channels)) return;
    var byKey = {};
    data.channels.forEach(function (c) {
      byKey[c.channel_key] = c;
    });

    if (data.updated_date) {
      var tel = document.getElementById("telemetry-date");
      if (tel) {
        tel.innerHTML = "<i data-lucide=\"radio\" class=\"icon-xs\"></i> " + data.channels.length + " CHANNELS · " + data.updated_date;
        if (window.ApikeyTech) window.ApikeyTech.renderIcons();
      }
      var fd = document.getElementById("footer-updated-date");
      if (fd) fd.textContent = data.updated_date;
      var rd = document.getElementById("rates-updated-date");
      if (rd) rd.textContent = data.updated_date;
    }

    var pillVertex = document.getElementById("ex-pill-vertex");
    if (pillVertex && byKey["gemini-google-vertex"]) {
      var vm = byKey["gemini-google-vertex"].max_rate / 100;
      pillVertex.innerHTML = "<strong>Vertex AI:</strong> $1,000 × " + fmtMult(vm) + " = <em>" + fmtUsdClean(1000 * vm) + " USDT</em>";
    }
    var pillCm = document.getElementById("ex-pill-claude-max");
    if (pillCm && byKey["claude-max-plan"]) {
      var cm = byKey["claude-max-plan"].max_rate / 100;
      pillCm.innerHTML = "<strong>Claude Max:</strong> $500 × " + fmtMult(cm) + " = <em>" + fmtUsdClean(500 * cm) + " USDT</em>";
    }
    var pillAz = document.getElementById("ex-pill-azure");
    if (pillAz && byKey["gpt-azure"]) {
      var am = byKey["gpt-azure"].max_rate / 100;
      pillAz.innerHTML = "<strong>Azure EastUS2:</strong> $2,000 × " + fmtMult(am) + " = <em>" + fmtUsdClean(2000 * am) + " USDT</em>";
    }

    if (byKey["gemini-google-vertex"] && typeof byKey["gemini-google-vertex"].max_rate === "number") {
      var peak = byKey["gemini-google-vertex"].max_rate / 100;
      var peakEl = document.getElementById("hero-peak-usdt");
      if (peakEl) {
        peakEl.textContent = "$" + peak.toFixed(peak * 100 % 1 === 0 ? 2 : 3).replace(/0$/, "") + " USDT";
      }
    }

    document.querySelectorAll("#routes-stack .route-row[data-channel-key]").forEach(function (row) {
      var key = row.getAttribute("data-channel-key");
      var ch = byKey[key];
      if (!ch || typeof ch.max_rate !== "number") return;
      var maxMult = ch.max_rate / 100;
      var sugMult = typeof ch.suggested_rate === "number" ? ch.suggested_rate / 100 : maxMult;
      row.setAttribute("data-rate-max", String(maxMult));
      row.setAttribute("data-rate-sug", String(sugMult));

      var sub = row.querySelector(".route-sub");
      if (sub) {
        sub.innerHTML = "$1 used → <strong>$" + maxMult.toFixed(maxMult * 100 % 1 === 0 ? 2 : 3).replace(/0$/, "") + "</strong> max · $" + sugMult.toFixed(2) + " sug";
      }
    });

    var activeBtn = document.querySelector("#volume-presets .preset-btn.active");
    var vol = activeBtn ? Number(activeBtn.getAttribute("data-volume") || 1000) : 1000;
    applyVolumePreset(vol, true);
  }

  function loadJsonData() {
    fetch("./data/rates.json")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && Array.isArray(data.channels) && data.channels.length) {
          state.channels = data.channels;
          hydrateHeroFromRates(data);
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
      .catch(function () {
        var tbody = document.getElementById("public-apis-tbody");
        if (tbody && !state.publicApis.length) {
          tbody.innerHTML = "<tr><td colspan=\"6\">Unable to load live JSON feed. View the static directory at <a href=\"./guides/public-ai-apis-directory.html\" style=\"text-decoration:underline;\">Public AI &amp; Cloud APIs Guide</a>.</td></tr>";
        }
      });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var tech = window.ApikeyTech;
    if (tech) {
      tech.renderIcons();
      state.lenis = tech.initSmoothScroll();
      state.webgl = tech.initOpticalCanvas(document.getElementById("optical-canvas"));
    }

    bindUi();
    initSpotlightPointers();
    initMagneticButtons();
    applyVolumePreset(1000, true);
    renderReferralExample();
    loadJsonData();
    initKineticTracks();

    if ((window.location.hash || "").replace(/^#/, "") === "public-apis-tab") {
      activateTab("public-apis-tab");
    }
  });
})();
