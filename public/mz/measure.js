/*
 * Mozia consent and measurement layer, shared by the website (/) and the docs (/docs/).
 * Both load this one file from the same origin, so a visitor makes one choice for both.
 *
 * - Nothing optional runs until a measurement ID is configured (the deploy script replaces
 *   the placeholders below; an unreplaced placeholder means "off").
 * - With an ID configured, Google Tag Manager loads only after the visitor allows analytics
 *   (Google Consent Mode, basic implementation). Before that, events are dropped, not queued.
 * - Events carry no personal data: paths without query strings, redacted search terms, and
 *   first-touch campaign parameters (utm_*) only after consent.
 * - Page views come from here too (mz_page_view, one per page, sanitized URLs), so GA4's
 *   own history-based page views must stay off. A page viewed before the visitor allowed
 *   analytics is recorded once when they allow it.
 *
 * Debug: add ?mz_debug=1 to any URL. The banner then appears without loading any vendor
 * script, and events are recorded in window.mzMeasure.log and the console instead of sent.
 * Event plan: MOZIA_ANALYTICS_EVENT_PLAN.md in the launch workspace.
 */
(function () {
  "use strict";
  if (window.mzMeasure) return;

  var CONFIG = { gtmId: "__MZ_GTM_ID__", ads: "__MZ_ADS__" };
  var gtmId = /^GTM-[A-Z0-9]{4,12}$/.test(CONFIG.gtmId) ? CONFIG.gtmId : "";
  var adsConfigured = gtmId !== "" && CONFIG.ads === "1";

  var CONSENT_KEY = "mz_consent";
  var ATTRIBUTION_KEY = "mz_attribution";
  var CAMPAIGN_SENT_KEY = "mz_campaign_sent";
  var CONSENT_MAX_AGE = 365 * 24 * 60 * 60 * 1000;
  var EVENTS = [
    "mz_page_view", "view_home", "view_docs", "view_release",
    "click_get_started", "click_github", "click_npm", "click_sponsor", "click_contact",
    "copy_install_command", "docs_search", "docs_navigation",
  ];
  var PARAMS = [
    "cta_placement", "link_url", "link_domain", "command_type",
    "search_term", "docs_section", "from_path", "mz_page_referrer",
  ];
  var SPONSOR_HOSTS = /(^|\.)(opencollective\.com|ko-fi\.com|buymeacoffee\.com|liberapay\.com|polar\.sh|patreon\.com)$/;

  var debug = false;
  try {
    if (/[?&]mz_debug=1(&|$)/.test(location.search)) sessionStorage.setItem("mz_debug", "1");
    debug = sessionStorage.getItem("mz_debug") === "1";
  } catch { /* storage unavailable: no debug mode */ }

  var configured = gtmId !== "" || debug;
  var log = [];

  // ---- consent -----------------------------------------------------------------------

  function readConsent() {
    try {
      var c = JSON.parse(localStorage.getItem(CONSENT_KEY) || "null");
      if (c && c.v === 1 && Date.now() - c.ts < CONSENT_MAX_AGE) return c;
    } catch { /* unreadable: ask again */ }
    return null;
  }

  function saveConsent(analytics, ads) {
    var c = { v: 1, analytics: !!analytics, ads: !!(ads && adsConfigured), ts: Date.now() };
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(c)); } catch { /* session only */ }
    return c;
  }

  var consent = configured ? readConsent() : null;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  var gtmLoaded = false;

  function consentState(c) {
    var ads = c.ads ? "granted" : "denied";
    return {
      analytics_storage: c.analytics ? "granted" : "denied",
      ad_storage: ads,
      ad_user_data: ads,
      ad_personalization: ads,
    };
  }

  function applyConsent(c) {
    if (!gtmId) return;
    if (gtmLoaded) {
      gtag("consent", "update", consentState(c));
      return;
    }
    if (!c.analytics && !c.ads) return;
    gtag("consent", "default", {
      analytics_storage: "denied", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied",
    });
    gtag("consent", "update", consentState(c));
    window.dataLayer.push({ mz_page_location: cleanLocation() });
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(gtmId);
    document.head.appendChild(s);
    gtmLoaded = true;
  }

  // Withdrawing consent stops collection; this also removes the Google Analytics cookies
  // already set on this site.
  function clearAnalyticsCookies() {
    var host = location.hostname;
    var domains = ["", host, "." + host];
    var parts = host.split(".");
    if (parts.length > 2) domains.push("." + parts.slice(-2).join("."));
    document.cookie.split(";").forEach(function (pair) {
      var name = pair.split("=")[0].trim();
      if (!/^(_ga|_ga_.+|_gid|_gat.*|_gcl_.+)$/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + "=; Max-Age=0; path=/" + (d ? "; domain=" + d : "");
      });
    });
  }

  // ---- event layer -------------------------------------------------------------------

  function cleanUrl(href) {
    try {
      var u = new URL(href, location.href);
      if (u.protocol === "mailto:") return "mailto:";
      return u.origin + u.pathname;
    } catch { return ""; }
  }

  // The page URL with only campaign parameters kept (GTM sets GA4's page_location from it).
  function cleanLocation() {
    var keep = new URLSearchParams();
    new URLSearchParams(location.search).forEach(function (v, k) {
      if (/^utm_(source|medium|campaign|content|term)$/.test(k)) keep.set(k, v.slice(0, 100));
    });
    var q = keep.toString();
    return location.origin + location.pathname + (q ? "?" + q : "");
  }

  function redact(value) {
    var s = String(value).trim().slice(0, 80);
    // Anything that looks like a key, token or email address is never sent.
    if (/[A-Za-z0-9_\-]{24,}|@|\b(sk|pk|mz)_[A-Za-z0-9]/.test(s)) return "[redacted]";
    return s;
  }

  function pageCategory(path) {
    if (path === "/") return "home";
    if (path.indexOf("/docs/") === 0) return "docs";
    if (path === "/privacy/") return "legal";
    if (path === "/sponsor/") return "sponsor";
    if (path === "/support/" || path === "/community/" || path === "/roadmap/") return "community";
    return "marketing";
  }

  function docsSection(path) {
    var m = /^\/docs\/([^/]+)\//.exec(path);
    return m ? m[1] : "index";
  }

  // First-touch attribution, kept for the browser session. It is read on every page but
  // stored only once the visitor has allowed analytics.
  var attribution = (function () {
    var stored = null;
    try { stored = JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY) || "null"); } catch { /* none */ }
    if (stored) return stored;
    var a = { landing_page: location.pathname };
    new URLSearchParams(location.search).forEach(function (v, k) {
      if (/^utm_(source|medium|campaign|content|term)$/.test(k)) a[k] = v.slice(0, 100);
    });
    try {
      var ref = document.referrer ? new URL(document.referrer) : null;
      if (ref && ref.host !== location.host) a.referrer_host = ref.host;
    } catch { /* no referrer */ }
    return a;
  })();

  function persistAttribution() {
    try { sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(attribution)); } catch { /* memory only */ }
  }

  // The first page view sent after consent carries the landing page's campaign parameters
  // when the current URL has none (the visitor moved on before allowing analytics), so GA4
  // attributes the session to the campaign. Called only once analytics is allowed.
  var campaignSent = false;
  function consentedLocation() {
    var current = cleanLocation();
    try {
      campaignSent = campaignSent || sessionStorage.getItem(CAMPAIGN_SENT_KEY) === "1";
      sessionStorage.setItem(CAMPAIGN_SENT_KEY, "1");
    } catch { /* memory only */ }
    var first = !campaignSent;
    campaignSent = true;
    if (!first || current.indexOf("?") !== -1) return current;
    var keep = new URLSearchParams();
    for (var k in attribution) {
      if (/^utm_(source|medium|campaign|content|term)$/.test(k)) keep.set(k, attribution[k]);
    }
    var q = keep.toString();
    return current + (q ? "?" + q : "");
  }

  function track(name, params) {
    if (EVENTS.indexOf(name) === -1) return;
    var path = location.pathname;
    var allowed = !!(consent && consent.analytics);
    var payload = { event: name, page_category: pageCategory(path), page_path: path };
    if (name === "mz_page_view") payload.mz_page_location = allowed && gtmId ? consentedLocation() : cleanLocation();
    params = params || {};
    PARAMS.forEach(function (k) {
      if (params[k] !== undefined && params[k] !== null && params[k] !== "") {
        payload[k] = k === "search_term" ? redact(params[k]) : String(params[k]).slice(0, 200);
      }
    });
    if (/^(click_|copy_)/.test(name)) {
      for (var k in attribution) payload[k] = attribution[k];
    }
    if (debug) {
      log.push({ payload: payload, sent: allowed && gtmId !== "" });
      if (window.console) console.debug("[mz] " + (allowed ? "event" : "dropped (no consent)"), payload);
    }
    if (allowed && gtmId) window.dataLayer.push(payload);
    return allowed && gtmId !== "";
  }

  // The current page's events that were dropped for lack of consent; allowing analytics
  // on this page sends them once.
  var unsent = [];
  var lastPath = null;
  function page() {
    var path = location.pathname;
    if (path === lastPath) return;
    var previous = lastPath;
    var referrer = previous !== null ? location.origin + previous : document.referrer ? cleanUrl(document.referrer) : "";
    if (previous === null) {
      try {
        var ref = document.referrer ? new URL(document.referrer) : null;
        if (ref && ref.host === location.host) previous = ref.pathname;
      } catch { /* none */ }
    }
    lastPath = path;
    revealOpeners();

    var events = [["mz_page_view", { mz_page_referrer: referrer }]];
    if (path === "/") events.push(["view_home"]);
    if (document.querySelector('[data-mz-page="release"]')) events.push(["view_release"]);
    if (path.indexOf("/docs/") === 0) {
      if (previous && previous.indexOf("/docs/") === 0) {
        events.push(["docs_navigation", { from_path: previous, docs_section: docsSection(path) }]);
      } else {
        events.push(["view_docs", { docs_section: docsSection(path) }]);
      }
    }
    unsent = events.filter(function (e) { return !track(e[0], e[1]); });
  }

  // ---- automatic instrumentation -----------------------------------------------------

  function placementOf(el) {
    var tagged = el.closest("[data-mz-placement]");
    if (tagged) return tagged.getAttribute("data-mz-placement");
    if (el.closest("header, .VPNav")) return "header";
    if (el.closest("footer, .VPFooter")) return "footer";
    if (el.closest("nav, aside, .VPSidebar")) return "navigation";
    return "content";
  }

  function commandType(code) {
    if (/mozia-cli/.test(code)) return "cli";
    if (/@mozia\//.test(code)) return "sdk";
    if (/git clone|docker (build|run)|composer/.test(code)) return "core";
    return "";
  }

  // Exactly one event per click: an explicit data-mz-event wins; otherwise the target
  // decides (copy button, sponsor platform, npm, GitHub, email).
  document.addEventListener("click", function (e) {
    var el = e.target && e.target.closest ? e.target.closest("a, button") : null;
    if (!el) return;
    if (el.hasAttribute("data-mz-consent-open")) {
      e.preventDefault();
      openPreferences();
      return;
    }
    var explicit = el.getAttribute("data-mz-event");
    var placement = placementOf(el);
    if (explicit) {
      track(explicit, { cta_placement: placement, link_url: el.href ? cleanUrl(el.href) : "" });
      return;
    }
    if (el.tagName === "BUTTON") {
      var copyType = el.getAttribute("data-mz-copy");
      if (copyType === null && el.classList.contains("copy") && el.closest(".vp-doc")) {
        var pre = el.parentElement && el.parentElement.querySelector("pre");
        copyType = pre ? commandType(pre.textContent || "") : "";
        if (!copyType) return;
      }
      if (copyType) track("copy_install_command", { command_type: copyType, cta_placement: placement });
      return;
    }
    var url;
    try { url = new URL(el.href, location.href); } catch { return; }
    var params = { cta_placement: placement, link_url: cleanUrl(url.href), link_domain: url.host || url.protocol };
    if (url.protocol === "mailto:") track("click_contact", params);
    else if (SPONSOR_HOSTS.test(url.host) || (url.host === "github.com" && url.pathname.indexOf("/sponsors/") === 0)) track("click_sponsor", params);
    else if (/(^|\.)npmjs\.com$/.test(url.host)) track("click_npm", params);
    else if (url.host === "github.com") track("click_github", params);
  }, true);

  // Docs local search: one event per distinct term, after the visitor stops typing.
  var searchTimer = null;
  var lastTerm = "";
  document.addEventListener("input", function (e) {
    var t = e.target;
    if (!t || t.id !== "localsearch-input") return;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      var term = (t.value || "").trim();
      if (term.length < 3 || term === lastTerm) return;
      lastTerm = term;
      track("docs_search", { search_term: term });
    }, 1500);
  }, true);

  // ---- banner ------------------------------------------------------------------------

  var banner = null;

  var CSS =
    "#mz-consent{position:fixed;z-index:2147483000;left:16px;right:16px;bottom:16px;max-width:34rem;" +
    "box-sizing:border-box;padding:18px 20px;border-radius:12px;border:1px solid #27385c;" +
    "background:#051a47;color:#e8edf7;font:400 15px/1.55 Manrope,ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;" +
    "box-shadow:0 8px 24px rgb(0 0 0/.35)}" +
    "#mz-consent h2{margin:0 0 6px;font-size:16px;font-weight:700;color:#fbfbfc;line-height:1.4;border:0;padding:0}" +
    "#mz-consent p{margin:0 0 12px;color:#a9b4cc}" +
    "#mz-consent a{color:#8db3fe;text-decoration:underline}" +
    "#mz-consent label{display:flex;gap:8px;align-items:flex-start;margin:0 0 8px;color:#e8edf7}" +
    "#mz-consent .mz-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}" +
    "#mz-consent button{min-height:40px;padding:0 16px;border-radius:8px;border:1px solid #6f9dfd;" +
    "background:#6f9dfd;color:#051a47;font-family:inherit;font-size:14px;font-weight:600;line-height:1;cursor:pointer}" +
    "#mz-consent button:hover{background:#8db3fe;border-color:#8db3fe}" +
    "#mz-consent button:focus-visible,#mz-consent a:focus-visible,#mz-consent input:focus-visible{outline:2px solid #8db3fe;outline-offset:2px}";

  function make(tag, attrs, text) {
    var n = document.createElement(tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    return n;
  }

  function choose(analytics, ads) {
    var before = consent;
    consent = saveConsent(analytics, ads);
    if (before && before.analytics && !consent.analytics) {
      clearAnalyticsCookies();
      // The stored campaign is dropped too. mz_campaign_sent ("1", no data) stays, so allowing
      // analytics again in this tab never resends the campaign.
      try { sessionStorage.removeItem(ATTRIBUTION_KEY); } catch { /* nothing stored */ }
    }
    if (consent.analytics) persistAttribution();
    applyConsent(consent);
    if (consent.analytics) {
      var replay = unsent;
      unsent = [];
      replay.forEach(function (e) { track(e[0], e[1]); });
    }
    hideBanner();
    if (debug) log.push({ consent: consent });
  }

  function hideBanner() {
    if (banner) banner.remove();
    banner = null;
  }

  function showBanner() {
    if (banner || !configured) return;
    if (!document.getElementById("mz-consent-style")) {
      document.head.appendChild(make("style", { id: "mz-consent-style" }, CSS));
    }
    banner = make("section", { id: "mz-consent", role: "region", "aria-labelledby": "mz-consent-title" });
    banner.appendChild(make("h2", { id: "mz-consent-title" }, "Analytics preferences"));
    var intro = make("p", {}, adsConfigured
      ? "Mozia can measure which pages help developers (Google Analytics) and whether its ads work. Both stay off unless you turn them on. "
      : "Mozia can measure which pages help developers with Google Analytics. It stays off unless you allow it. ");
    intro.appendChild(make("a", { href: "/privacy/" }, "Privacy policy"));
    banner.appendChild(intro);

    var row = make("div", { class: "mz-row" });
    if (adsConfigured) {
      var a = make("input", { type: "checkbox", id: "mz-c-analytics" });
      var d = make("input", { type: "checkbox", id: "mz-c-ads" });
      a.checked = !!(consent && consent.analytics);
      d.checked = !!(consent && consent.ads);
      var la = make("label", { for: "mz-c-analytics" }); la.appendChild(a); la.appendChild(document.createTextNode("Analytics"));
      var ld = make("label", { for: "mz-c-ads" }); ld.appendChild(d); ld.appendChild(document.createTextNode("Advertising measurement"));
      banner.appendChild(la);
      banner.appendChild(ld);
      var save = make("button", { type: "button" }, "Save choices");
      save.addEventListener("click", function () { choose(a.checked, d.checked); });
      row.appendChild(save);
      var all = make("button", { type: "button" }, "Allow all");
      all.addEventListener("click", function () { choose(true, true); });
      row.appendChild(all);
    } else {
      var allow = make("button", { type: "button" }, "Allow analytics");
      allow.addEventListener("click", function () { choose(true, false); });
      row.appendChild(allow);
    }
    var decline = make("button", { type: "button" }, adsConfigured ? "Decline all" : "Decline");
    decline.addEventListener("click", function () { choose(false, false); });
    row.appendChild(decline);
    banner.appendChild(row);
    document.body.appendChild(banner);
  }

  function openPreferences() {
    hideBanner();
    showBanner();
    var first = banner && banner.querySelector("input, button");
    if (first) first.focus();
  }

  // "Cookie preferences" controls exist in the markup but stay hidden unless there is
  // something to choose. Client-side route changes can render new ones, so page() calls
  // this again.
  function revealOpeners() {
    if (!configured) return;
    var openers = document.querySelectorAll("[data-mz-consent-open]");
    for (var i = 0; i < openers.length; i++) openers[i].removeAttribute("hidden");
  }

  function init() {
    if (configured && !consent) showBanner();
    if (consent) {
      if (consent.analytics) persistAttribution();
      applyConsent(consent);
    }
    page();
  }

  window.mzMeasure = {
    track: track,
    page: page,
    openPreferences: openPreferences,
    consent: function () { return consent; },
    configured: configured,
    log: log,
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
