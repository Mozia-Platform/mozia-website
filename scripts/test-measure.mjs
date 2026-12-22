// Tests public/mz/measure.js (the consent and measurement layer) in a minimal fake browser:
// nothing loads or is sent without a configured ID and consent, one event per interaction,
// no personal data in parameters. No dependencies: `node scripts/test-measure.mjs`.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const src = readFileSync(process.argv[2] ?? new URL('../public/mz/measure.js', import.meta.url), 'utf8');

function makeEnv({ gtm = '', ads = '0', path = '/', search = '', referrer = '', stored = null, session = null }) {
  const code = src.replace('__MZ_GTM_ID__', gtm).replace('__MZ_ADS__', ads);
  const ls = new Map(stored ? [['mz_consent', JSON.stringify(stored)]] : []);
  const ss = new Map(session || []);
  const listeners = {};
  const appended = [];
  const openers = [];
  const store = (m) => ({ getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) });
  class El {
    constructor(tag) { this.tagName = tag.toUpperCase(); this.attrs = {}; this.children = []; this.classList = { contains: () => false }; this.listeners = {}; }
    setAttribute(k, v) { this.attrs[k] = v; if (k === 'id') this.id = v; }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    hasAttribute(k) { return k in this.attrs; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) { this.children.push(c); appended.push(c); return c; }
    addEventListener(t, f) { this.listeners[t] = f; }
    remove() { this.removed = true; }
    querySelector() { return null; }
    closest(sel) { return sel.includes('a') && this.tagName === 'A' ? this : sel.includes('button') && this.tagName === 'BUTTON' ? this : null; }
    focus() {}
  }
  const doc = {
    readyState: 'complete', referrer, cookie: '',
    head: new El('head'), body: new El('body'),
    createElement: (t) => new El(t), createTextNode: (t) => ({ t }),
    getElementById: (id) => appended.find((e) => e.id === id) || null,
    querySelector: () => null, querySelectorAll: (sel) => (sel === '[data-mz-consent-open]' ? openers : []),
    addEventListener: (t, f) => { listeners[t] = f; },
  };
  const loc = new URL('https://mozia.zossia.com' + path + search);
  const win = { document: doc, location: loc, localStorage: store(ls), sessionStorage: store(ss), console: { debug() {} } };
  win.window = win;
  vm.runInNewContext(code, Object.assign(win, { URL, URLSearchParams, Date, JSON, setTimeout, clearTimeout }));
  const click = (el) => listeners.click({ target: el, preventDefault() {} });
  const banner = () => appended.find((e) => e.id === 'mz-consent' && !e.removed);
  const buttons = () => { const out = []; const walk = (e) => { if (e.tagName === 'BUTTON') out.push(e); (e.children || []).forEach(walk); }; const b = banner(); if (b) walk(b); return out; };
  const anchor = (href, attrs = {}) => { const a = new El('a'); a.href = new URL(href, loc).href; Object.assign(a.attrs, attrs); return a; };
  return { win, ls, ss, appended, openers, click, banner, buttons, anchor, El };
}

let pass = 0, fail = 0;
const t = (name, cond) => { if (cond) pass++; else { fail++; console.log('FAIL', name); } };
const events = (w) => (w.win.dataLayer || []).filter((x) => x && x.event && !x.event.startsWith('gtm')).map((x) => x.event);
const gtmScripts = (w) => w.appended.filter((e) => e.tagName === 'SCRIPT' && /googletagmanager/.test(e.src || ''));

// 1. Unconfigured: nothing loads, no banner, no storage, events dropped.
let w = makeEnv({ path: '/' });
t('off: no banner', !w.banner());
t('off: no GTM', gtmScripts(w).length === 0);
w.click(w.anchor('https://github.com/Mozia-Platform/mozia-core'));
t('off: no dataLayer events', events(w).length === 0);
t('off: no consent stored', !w.ls.has('mz_consent'));

// 2. Configured, no choice yet: banner, no GTM, events dropped.
w = makeEnv({ gtm: 'GTM-ABC1234', path: '/', search: '?utm_source=x&token=secret' });
t('on: banner shown', !!w.banner());
t('on: no GTM before consent', gtmScripts(w).length === 0);
w.click(w.anchor('https://www.npmjs.com/package/mozia-cli'));
t('on: events dropped before consent', events(w).length === 0);
t('on: attribution not stored before consent', !w.ss.has('mz_attribution'));

// 3. Decline: no GTM, stored refusal, banner gone, still no events.
let [allow, decline] = w.buttons();
decline.listeners.click();
t('decline: banner removed', !w.banner());
t('decline: refusal stored', JSON.parse(w.ls.get('mz_consent')).analytics === false);
t('decline: no GTM', gtmScripts(w).length === 0);
w.click(w.anchor('https://www.npmjs.com/package/mozia-cli'));
t('decline: no events', events(w).length === 0);

// 4. Accept: GTM loads once with consent update; events flow, sanitized.
w = makeEnv({ gtm: 'GTM-ABC1234', path: '/', search: '?utm_source=news&utm_medium=email&token=secret' });
[allow] = w.buttons();
allow.listeners.click();
t('accept: GTM loaded once', gtmScripts(w).length === 1);
const consentCalls = (w.win.dataLayer || []).filter((x) => x && x[0] === 'consent').map((x) => [x[1], x[2].analytics_storage, x[2].ad_storage]);
t('accept: consent default denied then analytics granted, ads denied', JSON.stringify(consentCalls) === JSON.stringify([['default', 'denied', 'denied'], ['update', 'granted', 'denied']]));
t('accept: attribution stored', JSON.parse(w.ss.get('mz_attribution')).utm_source === 'news');
const loc = (w.win.dataLayer || []).find((x) => x && x.mz_page_location);
t('accept: page_location keeps utm, drops token', loc && /utm_source=news/.test(loc.mz_page_location) && !/token/.test(loc.mz_page_location));
w.click(w.anchor('https://www.npmjs.com/package/mozia-cli'));
w.click(w.anchor('https://github.com/Mozia-Platform/mozia-core?tab=readme'));
w.click(w.anchor('mailto:contact@imokhles.com'));
w.click(w.anchor('https://github.com/sponsors/iMokhles'));
w.click(w.anchor('/#get-started', { 'data-mz-event': 'click_get_started', 'data-mz-placement': 'hero' }));
w.click(w.anchor('/pricing/'));
const ev = (w.win.dataLayer || []).filter((x) => x && x.event && /^(click|copy)/.test(x.event));
t('accept: exactly one event per tracked click', JSON.stringify(ev.map((e) => e.event)) === JSON.stringify(['click_npm', 'click_github', 'click_contact', 'click_sponsor', 'click_get_started']));
t('accept: link_url has no query string', ev[1].link_url === 'https://github.com/Mozia-Platform/mozia-core');
t('accept: mailto address not sent', ev[2].link_url === 'mailto:');
t('accept: explicit placement used', ev[4].cta_placement === 'hero');
t('accept: click events carry utm attribution', ev[0].utm_source === 'news' && ev[0].landing_page === '/');
const btn = new w.El('button'); btn.setAttribute('data-mz-copy', 'core'); w.click(btn);
t('accept: copy_install_command', events(w).includes('copy_install_command'));
w.win.mzMeasure.track('docs_search', { search_term: 'mz_pk_abcdefghijklmnopqrstuvwxyz123' });
w.win.mzMeasure.track('docs_search', { search_term: 'me@example.com' });
w.win.mzMeasure.track('docs_search', { search_term: 'live queries' });
const terms = (w.win.dataLayer || []).filter((x) => x && x.event === 'docs_search').map((x) => x.search_term);
t('search terms redacted', JSON.stringify(terms) === JSON.stringify(['[redacted]', '[redacted]', 'live queries']));
w.win.mzMeasure.track('not_an_event');
t('unknown events ignored', !events(w).includes('not_an_event'));

// 5. Page views: home once; docs entry vs in-docs navigation.
w = makeEnv({ gtm: 'GTM-ABC1234', path: '/', stored: { v: 1, analytics: true, ads: false, ts: Date.now() } });
t('stored consent: GTM loads without banner', gtmScripts(w).length === 1 && !w.banner());
w.win.mzMeasure.page();
t('view_home once (repeat ignored)', events(w).filter((e) => e === 'view_home').length === 1);
w = makeEnv({ gtm: 'GTM-ABC1234', path: '/docs/guide/quick-start', referrer: 'https://mozia.zossia.com/', stored: { v: 1, analytics: true, ads: false, ts: Date.now() } });
t('view_docs on docs entry from website', events(w).includes('view_docs') && !events(w).includes('docs_navigation'));
w = makeEnv({ gtm: 'GTM-ABC1234', path: '/docs/api/records', referrer: 'https://mozia.zossia.com/docs/guide/quick-start', stored: { v: 1, analytics: true, ads: false, ts: Date.now() } });
const nav = (w.win.dataLayer || []).find((x) => x && x.event === 'docs_navigation');
t('docs_navigation between docs pages', nav && nav.from_path === '/docs/guide/quick-start' && nav.docs_section === 'api');

// 6. Expired consent asks again; invalid GTM ID is treated as off.
w = makeEnv({ gtm: 'GTM-ABC1234', stored: { v: 1, analytics: true, ads: false, ts: Date.now() - 400 * 86400000 } });
t('consent older than 12 months asks again', !!w.banner() && gtmScripts(w).length === 0);
w = makeEnv({ gtm: 'not-an-id' });
t('invalid ID = off', !w.banner() && gtmScripts(w).length === 0);

// 7. Ads configured: two checkboxes, analytics-only choice keeps ads denied.
w = makeEnv({ gtm: 'GTM-ABC1234', ads: '1' });
const [save] = w.buttons();
save.listeners.click();
t('ads: saving with nothing checked loads nothing', gtmScripts(w).length === 0 && JSON.parse(w.ls.get('mz_consent')).ads === false);

// 8. First visit: allowing analytics records the page the visitor is on, once.
const count = (w, name) => events(w).filter((e) => e === name).length;
w = makeEnv({ gtm: 'GTM-ABC1234', path: '/', referrer: 'https://www.google.com/search?q=x' });
[allow] = w.buttons();
allow.listeners.click();
t('first visit: page view and view_home recorded once on allow', count(w, 'mz_page_view') === 1 && count(w, 'view_home') === 1);
w.win.mzMeasure.page();
t('first visit: no repeat after allow', count(w, 'mz_page_view') === 1 && count(w, 'view_home') === 1);
w = makeEnv({ gtm: 'GTM-ABC1234', path: '/docs/guide/quick-start' });
[allow] = w.buttons();
allow.listeners.click();
t('first visit: docs entry recorded on allow', count(w, 'view_docs') === 1 && count(w, 'docs_navigation') === 0);

// 9. Page views: one mz_page_view per page, sanitized, only with consent.
w = makeEnv({ gtm: 'GTM-ABC1234', path: '/docs/guide/quick-start', search: '?token=secret&utm_source=gh', referrer: 'https://news.example/item?id=1', stored: { v: 1, analytics: true, ads: false, ts: Date.now() } });
let views = () => (w.win.dataLayer || []).filter((x) => x && x.event === 'mz_page_view');
t('page view: one on load', views().length === 1);
t('page view: location sanitized', views()[0]?.mz_page_location === 'https://mozia.zossia.com/docs/guide/quick-start?utm_source=gh');
t('page view: external referrer without query', views()[0]?.mz_page_referrer === 'https://news.example/item');
w.win.location.pathname = '/docs/api/records';
w.win.location.search = '';
w.win.mzMeasure.page();
w.win.mzMeasure.page();
t('page view: one per client-side route change', views().length === 2 && views()[1]?.mz_page_location === 'https://mozia.zossia.com/docs/api/records');
t('page view: SPA referrer is the previous page', views()[1]?.mz_page_referrer === 'https://mozia.zossia.com/docs/guide/quick-start');
w.win.mzMeasure.openPreferences();
w.buttons()[1].listeners.click();
w.win.location.pathname = '/docs/sdks/';
w.win.mzMeasure.page();
t('page view: none after consent is withdrawn', views().length === 2 && count(w, 'docs_navigation') === 1);
w = makeEnv({ gtm: 'GTM-ABC1234', path: '/' });
t('page view: none before consent', count(w, 'mz_page_view') === 0);
w = makeEnv({ gtm: 'GTM-ABC1234', path: '/pricing/', stored: { v: 1, analytics: true, ads: false, ts: Date.now() } });
views = () => (w.win.dataLayer || []).filter((x) => x && x.event === 'mz_page_view');
t('page view: no referrer sent for a direct visit', views().length === 1 && !('mz_page_referrer' in views()[0]));

// 10. "Cookie preferences" controls rendered after a client-side route change are revealed too.
const opener = (w) => { const b = new w.El('button'); b.setAttribute('data-mz-consent-open', ''); b.setAttribute('hidden', ''); w.openers.push(b); return b; };
w = makeEnv({ gtm: 'GTM-ABC1234', path: '/docs/guide/quick-start', stored: { v: 1, analytics: false, ads: false, ts: Date.now() } });
let late = opener(w);
w.win.location.pathname = '/docs/guide/data';
w.win.mzMeasure.page();
t('preferences control rendered after a route change is shown', !late.hasAttribute('hidden'));
w = makeEnv({ path: '/docs/guide/quick-start' });
late = opener(w);
w.win.location.pathname = '/docs/guide/data';
w.win.mzMeasure.page();
t('unconfigured: preferences control stays hidden', late.hasAttribute('hidden'));

// 11. First-touch campaign: the first page view after consent carries the landing UTMs.
const pv = (w) => (w.win.dataLayer || []).filter((x) => x && x.event === 'mz_page_view').map((x) => x.mz_page_location);
const UTM = '?utm_source=linkedin&utm_medium=social&utm_campaign=launch-2026-12';
w = makeEnv({ gtm: 'GTM-ABC1234', path: '/', search: UTM + '&fbclid=abc' });
w.buttons()[0].listeners.click();
t('campaign: accept on landing keeps the URL UTMs only', JSON.stringify(pv(w)) === JSON.stringify(['https://mozia.zossia.com/' + UTM]));
w.win.location.pathname = '/docs/guide/quick-start';
w.win.location.search = '';
w.win.mzMeasure.page();
t('campaign: later page views carry no UTMs', pv(w)[1] === 'https://mozia.zossia.com/docs/guide/quick-start');

w = makeEnv({ gtm: 'GTM-ABC1234', path: '/', search: UTM + '&token=secret' });
w.win.location.pathname = '/support/';
w.win.location.search = '';
w.win.mzMeasure.page();
w.win.location.pathname = '/roadmap/';
w.win.mzMeasure.page();
t('campaign: nothing sent or stored while navigating before consent', count(w, 'mz_page_view') === 0 && w.ss.size === 0);
w.buttons()[0].listeners.click();
t('campaign: first page view after consent carries the landing UTMs', JSON.stringify(pv(w)) === JSON.stringify(['https://mozia.zossia.com/roadmap/' + UTM]));
w.win.location.pathname = '/community/';
w.win.mzMeasure.page();
w.win.mzMeasure.page();
t('campaign: added once, no duplicate page views', pv(w).length === 2 && pv(w)[1] === 'https://mozia.zossia.com/community/');

w = makeEnv({ gtm: 'GTM-ABC1234', path: '/', search: UTM });
w.win.location.pathname = '/sponsor/';
w.win.location.search = '?utm_source=x&utm_medium=social&utm_campaign=other';
w.win.mzMeasure.page();
w.buttons()[0].listeners.click();
t('campaign: UTMs on the current URL are never overwritten', pv(w)[0] === 'https://mozia.zossia.com/sponsor/?utm_source=x&utm_medium=social&utm_campaign=other');

w = makeEnv({ gtm: 'GTM-ABC1234', path: '/', referrer: 'https://news.ycombinator.com/' });
w.win.location.pathname = '/docs/';
w.win.mzMeasure.page();
w.buttons()[0].listeners.click();
t('campaign: no UTMs on landing adds none', pv(w)[0] === 'https://mozia.zossia.com/docs/');

w = makeEnv({ gtm: 'GTM-ABC1234', path: '/', search: UTM });
w.win.location.pathname = '/support/';
w.win.location.search = '';
w.win.mzMeasure.page();
w.buttons()[1].listeners.click();
t('campaign: declining sends and stores nothing campaign-related', count(w, 'mz_page_view') === 0 && !w.ss.has('mz_campaign_sent') && !w.ss.has('mz_attribution'));

w = makeEnv({ gtm: 'GTM-ABC1234', path: '/docs/guide/quick-start', search: UTM, stored: { v: 1, analytics: true, ads: false, ts: Date.now() } });
w.win.mzMeasure.openPreferences();
w.buttons()[1].listeners.click();
w.win.location.pathname = '/docs/guide/data';
w.win.location.search = '';
w.win.mzMeasure.page();
t('campaign: nothing after consent is withdrawn', pv(w).length === 1);
t('campaign: withdrawal drops the stored campaign, keeps the sent flag', !w.ss.has('mz_attribution') && w.ss.get('mz_campaign_sent') === '1');
w.win.mzMeasure.openPreferences();
w.buttons()[0].listeners.click();
w.win.location.pathname = '/docs/guide/files';
w.win.mzMeasure.page();
t('campaign: allowing again in the same tab never resends it', pv(w).length >= 2 && pv(w).slice(1).every((u) => !u.includes('utm_')));

// Website and docs are separate page loads sharing one tab session. After consent on the
// website, the docs' first page view does not resend the campaign; before consent, nothing is
// kept across page loads (no storage without consent), so the docs cannot add it.
const granted = { v: 1, analytics: true, ads: false, ts: Date.now() };
w = makeEnv({ gtm: 'GTM-ABC1234', path: '/', search: UTM, stored: granted });
w = makeEnv({ gtm: 'GTM-ABC1234', path: '/docs/guide/quick-start', referrer: 'https://mozia.zossia.com/', stored: granted, session: w.ss });
t('campaign: website to docs, one page view without resent UTMs', JSON.stringify(pv(w)) === JSON.stringify(['https://mozia.zossia.com/docs/guide/quick-start']));
w.win.location.pathname = '/docs/guide/data';
w.win.mzMeasure.page();
t('campaign: docs route changes, one page view each', pv(w).length === 2 && count(w, 'docs_navigation') === 1);
w = makeEnv({ gtm: 'GTM-ABC1234', path: '/', search: UTM });
t('campaign: before consent nothing is kept for the next page load', w.ss.size === 0);

console.log(`measure.js harness: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
