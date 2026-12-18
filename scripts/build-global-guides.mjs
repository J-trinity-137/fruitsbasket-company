import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FRUITS_BASKET_ADSENSE_CLIENT } from '../../app-kit/packages/core/src/businessInfo.ts';
import { injectSeoIntoHtmlTemplate } from '../../app-kit/packages/core/src/seoEngine.ts';
import {
  GLOBAL_LANGS,
  SITE_ORIGIN,
  SLUG_BY_GLOBAL,
  SLUG_MAP,
  UI_DICT,
  buildHreflangHtml,
  renderLangSwitcherHtml,
} from './global-locales/meta.mjs';
import { KOREAN_PHRASES } from './global-locales/shared-facts.mjs';
import guidesEn from './global-locales/guides-en.mjs';
import guidesJa from './global-locales/guides-ja.mjs';
import guidesZhHant from './global-locales/guides-zh-hant.mjs';
import guidesZhHans from './global-locales/guides-zh-hans.mjs';
import guidesTh from './global-locales/guides-th.mjs';
import guidesVi from './global-locales/guides-vi.mjs';
import guidesId from './global-locales/guides-id.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const OG_IMAGE = `${SITE_ORIGIN}/assets/og-image.png`;
const TODAY = new Date().toISOString().slice(0, 10);
const CSS_VER = '20261203v6';
const JS_VER = '20261203v1';

const OY_DATA = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'oliveyoung-picks.json'), 'utf8'),
);

const GUIDES_BY_LANG = {
  en: guidesEn,
  ja: guidesJa,
  'zh-hant': guidesZhHant,
  'zh-hans': guidesZhHans,
  th: guidesTh,
  vi: guidesVi,
  id: guidesId,
};

const CHECK_SVG = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
const COPY_SVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderToolCard(kind, ui, prefixId) {
  const c = ui.calc;
  if (kind === 'climate') {
    const t = c.climate;
    return `
      <div class="tool-card" data-tool="climate">
        <div class="tool-head">
          <span class="tool-title">${esc(t.title)}</span>
          <span class="live-pill"><span class="live-dot"></span>${esc(c.live)}</span>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-cl-days">${esc(t.daysLabel)}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-cl-days" data-cl-days>
              ${[1, 2, 3, 5, 7].map((d) => `<option value="${d}"${d === 3 ? ' selected' : ''}>${esc(t.daysOpts[d])}</option>`).join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-cl-rides">${esc(t.ridesLabel)}</label>
          <div class="tool-input-row">
            <input id="${prefixId}-cl-rides" type="number" min="1" max="15" value="4" inputmode="numeric" data-cl-rides />
            <span class="tool-unit">${esc(t.ridesUnit)}</span>
          </div>
        </div>
        <label class="tool-check"><input type="checkbox" checked data-cl-airport /><span>${esc(t.airportCheck)}</span></label>
        <label class="tool-check"><input type="checkbox" checked data-cl-card /><span>${esc(t.cardCheck)}</span></label>
        <div class="tool-out">
          <div class="tool-out-lbl" data-cl-verdict>—</div>
          <div class="tool-out-row">
            <span class="tool-out-big" data-cl-diff>+₩10,350</span>
            <span class="cat-tag" data-cl-usd>≈ $7.50</span>
          </div>
          <div class="tool-out-sub" data-cl-sub>—</div>
        </div>
        <div class="tool-foot">${esc(t.foot)}</div>
      </div>`;
  }

  if (kind === 'airport') {
    const t = c.airport;
    return `
      <div class="tool-card" data-tool="airport">
        <div class="tool-head">
          <span class="tool-title">${esc(t.title)}</span>
          <span class="live-pill"><span class="live-dot"></span>${esc(c.live)}</span>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-ap-term">${esc(t.termLabel)}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-ap-term" data-ap-term>
              <option value="t1" selected>${esc(t.t1)}</option>
              <option value="t2">${esc(t.t2)}</option>
            </select>
          </div>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-ap-dest">${esc(t.destLabel)}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-ap-dest" data-ap-dest>
              <option value="hongdae">${esc(t.dests.hongdae)}</option>
              <option value="seoul" selected>${esc(t.dests.seoul)}</option>
              <option value="gangnam">${esc(t.dests.gangnam)}</option>
            </select>
          </div>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-ap-ppl">${esc(t.pplLabel)}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-ap-ppl" data-ap-ppl>
              ${[1, 2, 3, 4].map((n) => `<option value="${n}"${n === 2 ? ' selected' : ''}>${esc(t.pplFmt.replace('{n}', String(n)))}</option>`).join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-ap-night">${esc(t.timeLabel)}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-ap-night" data-ap-night>
              <option value="day" selected>${esc(t.day)}</option>
              <option value="night">${esc(t.night)}</option>
            </select>
          </div>
        </div>
        <div class="tool-out">
          <div class="tool-out-lbl" data-ap-rec-lbl>—</div>
          <div class="tool-out-row"><span class="tool-out-big" style="font-size:19px;" data-ap-rec-title>—</span></div>
          <div class="tool-out-sub" data-ap-rec-sub>—</div>
        </div>
        <div class="tool-cmp-list" data-ap-list></div>
        <div class="tool-foot">${esc(t.foot)}</div>
      </div>`;
  }

  if (kind === 'intercity') {
    const t = c.intercity;
    return `
      <div class="tool-card" data-tool="intercity">
        <div class="tool-head">
          <span class="tool-title">${esc(t.title)}</span>
          <span class="live-pill"><span class="live-dot"></span>${esc(c.live)}</span>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-ic-city">${esc(t.cityLabel)}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-ic-city" data-ic-city>
              ${['busan', 'gangneung', 'gyeongju', 'jeonju', 'daegu', 'yeosu']
                .map((k) => `<option value="${k}"${k === 'busan' ? ' selected' : ''}>${esc(t.cities[k])}</option>`)
                .join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-ic-ppl">${esc(t.pplLabel)}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-ic-ppl" data-ic-ppl>
              ${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}"${n === 2 ? ' selected' : ''}>${esc(t.pplFmt.replace('{n}', String(n)))}</option>`).join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-ic-cls">${esc(t.clsLabel)}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-ic-cls" data-ic-cls>
              <option value="std" selected>${esc(t.std)}</option>
              <option value="first">${esc(t.first)}</option>
            </select>
          </div>
        </div>
        <label class="tool-check"><input type="checkbox" checked data-ic-rt /><span>${esc(t.rtCheck)}</span></label>
        <div class="tool-out">
          <div class="tool-out-lbl" data-ic-rec-lbl>—</div>
          <div class="tool-out-row"><span class="tool-out-big" style="font-size:19px;" data-ic-rec-title>—</span></div>
          <div class="tool-out-sub" data-ic-rec-sub>—</div>
        </div>
        <div class="tool-cmp-list" data-ic-list></div>
        <div class="tool-foot">${esc(t.foot)}</div>
      </div>`;
  }

  if (kind === 'size') {
    const t = c.size;
    return `
      <div class="tool-card" data-tool="size">
        <div class="tool-head">
          <span class="tool-title">${esc(t.title)}</span>
          <span class="live-pill"><span class="live-dot"></span>${esc(c.live)}</span>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-kr-cloth">${esc(t.clothLabel)}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-kr-cloth" data-size-cloth>
              <option value="44">KR 44 (XXS–XS)</option>
              <option value="55" selected>KR 55 (S)</option>
              <option value="55.5">KR 55.5 (S–M)</option>
              <option value="66">KR 66 (M)</option>
              <option value="77">KR 77 (L)</option>
              <option value="88">KR 88 (XL)</option>
              <option value="free">KR Free / One Size</option>
            </select>
          </div>
        </div>
        <div class="tool-out">
          <div class="tool-out-lbl">${esc(t.clothOutLbl)}</div>
          <div class="tool-out-row"><span class="tool-out-big" style="font-size:19px;" data-size-cloth-out>US 4 · UK 8 · EU 36</span></div>
          <div class="tool-out-sub" data-size-cloth-sub>${esc(t.clothDescs['55'])}</div>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-kr-shoe">${esc(t.shoeLabel)}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-kr-shoe" data-size-shoe>
              ${[220, 225, 230, 235, 240, 245, 250, 255, 260, 265, 270, 275, 280, 285, 290]
                .map((mm) => `<option value="${mm}"${mm === 240 ? ' selected' : ''}>${mm} mm</option>`)
                .join('')}
            </select>
          </div>
        </div>
        <div class="tool-out">
          <div class="tool-out-lbl">${esc(t.shoeOutLbl)}</div>
          <div class="tool-out-row"><span class="tool-out-big" style="font-size:18px;" data-size-shoe-out>US W 7 · US M 6 · EU 38</span></div>
          <div class="tool-out-sub" data-size-shoe-sub>UK 5 · 24.0 cm</div>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-kr-ring">${esc(t.ringLabel)}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-kr-ring" data-size-ring>
              ${[7, 9, 11, 13, 15, 17, 19, 21, 23]
                .map((r) => `<option value="${r}"${r === 11 ? ' selected' : ''}>KR ${r} (KS)</option>`)
                .join('')}
            </select>
          </div>
        </div>
        <div class="tool-foot" data-size-ring-out>KR 11 (KS) = 54mm · US 6.75</div>
      </div>`;
  }

  if (kind === 'tax') {
    const t = c.tax;
    return `
      <div class="tool-card" data-tool="tax">
        <div class="tool-head">
          <span class="tool-title">${esc(t.title)}</span>
          <span class="live-pill"><span class="live-dot"></span>${esc(c.live)}</span>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-krw">${esc(t.inputLabel)}</label>
          <div class="tool-input-row">
            <input id="${prefixId}-krw" type="text" inputmode="numeric" value="85,000" data-tax-input />
            <span class="tool-unit">KRW</span>
          </div>
        </div>
        <div class="tool-out">
          <div class="tool-out-lbl">${esc(t.outLabel)}</div>
          <div class="tool-out-row">
            <span class="tool-out-big" data-tax-refund>₩5,000</span>
            <span class="cat-tag" data-tax-usd>—</span>
          </div>
          <div class="tool-out-sub" data-tax-sub>—</div>
        </div>
        <div class="tool-foot">${esc(t.foot)}</div>
      </div>`;
  }

  // Default: split
  const t = c.split;
  return `
    <div class="tool-card" data-tool="split">
      <div class="tool-head">
        <span class="tool-title">${esc(t.title)}</span>
        <span class="live-pill"><span class="live-dot"></span>${esc(c.live)}</span>
      </div>
      <div>
        <label class="tool-lbl" for="${prefixId}-total">${esc(t.totalLabel)}</label>
        <div class="tool-input-row">
          <input id="${prefixId}-total" type="text" inputmode="numeric" value="100,000" data-split-total />
          <span class="tool-unit">KRW</span>
        </div>
      </div>
      <div>
        <label class="tool-lbl" for="${prefixId}-people">${esc(t.pplLabel)}</label>
        <div class="tool-input-row">
          <select id="${prefixId}-people" data-split-people>
            ${[2, 3, 4, 5, 6].map((n) => `<option value="${n}"${n === 2 ? ' selected' : ''}>${esc(t.pplFmt.replace('{n}', String(n)))}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="tool-out">
        <div class="tool-out-lbl">${esc(t.outLabel)}</div>
        <div class="tool-out-row">
          <span class="tool-out-big" data-split-per>₩50,000</span>
          <span class="cat-tag" data-split-usd>—</span>
        </div>
        <div class="tool-out-sub" data-split-sub>—</div>
      </div>
      <div class="tool-foot">${esc(t.foot)}</div>
    </div>`;
}

function renderTableHtml(title, headers, rows, id) {
  return `
    <section class="ht-sec" id="${id}">
      <h2>${esc(title)}</h2>
      <div class="ht-table-wrap">
        <table class="ht-table">
          <thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
          <tbody>
            ${rows.map((r) => `<tr>${r.map((cell, idx) => (idx === 0 ? `<td><strong>${esc(cell)}</strong></td>` : `<td>${esc(cell)}</td>`)).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>`;
}

function renderOliveYoungPicksHtml(page, ui) {
  const overrides = page.oyPicksOverride || {};
  const cards = OY_DATA.picks
    .map((p) => {
      const ov = overrides[p.id];
      const setBonus = ov ? ov.setBonus : p.setBonusEn;
      const why = ov ? ov.why : p.whyEn;
      const savings = ov ? ov.savings : p.savingsEn;
      const link = p.customAffiliateUrl || p.officialGlobalUrl;
      return `
        <article class="oy-card">
          <div class="oy-rank">${esc(p.rank)}</div>
          <div class="oy-body">
            <div class="oy-meta">
              <span class="oy-brand">${esc(p.brandEn)}</span>
              <span class="cat-tag">${esc(p.catLabelEn)}</span>
              <span class="oy-price">₩${Number(p.priceKrw).toLocaleString('en-US')}</span>
            </div>
            <h3 class="oy-name">${esc(p.nameEn)}</h3>
            <p class="oy-bonus">${esc(setBonus)} · <strong>${esc(savings)}</strong></p>
            <p class="oy-why">${esc(why)}</p>
            <div class="oy-actions">
              <button type="button" class="oy-bag-btn" data-oy-pick="${esc(p.id)}" data-oy-price="${p.priceKrw}">${esc(ui.oyAddBag)}</button>
              <a class="oy-shop-link" href="${esc(link)}" target="_blank" rel="noopener noreferrer sponsored">${esc(ui.oyShopBtn)}</a>
            </div>
          </div>
        </article>`;
    })
    .join('');

  return `
    <section class="ht-sec" id="picks">
      <h2>${esc(page.oliveYoungSectionTitle)}</h2>
      <div class="tldr-box" data-oy-bag style="margin-bottom:16px;">
        <div class="tldr-eyebrow">${esc(ui.oyBagTitle)}</div>
        <div data-oy-bag-out style="font-size:14.5px;font-weight:700;color:var(--olive-deep);">${esc(ui.oyBagEmpty)}</div>
      </div>
      <div class="oy-list">${cards}</div>
    </section>`;
}

function renderHeader(langMeta, ui, activeSlug) {
  const base = `/${langMeta.code}`;
  const navItems = [
    { slug: '', label: ui.hubNav },
    { slug: 'seoul-climate-card-calculator', label: ui.navClimate },
    { slug: 'incheon-airport-to-seoul-calculator', label: ui.navAirport },
    { slug: 'korea-ktx-srt-bus-calculator', label: ui.navKtx },
    { slug: 'korean-clothing-size-converter', label: ui.navSize },
    { slug: 'oliveyoung-shopping-guide', label: ui.navOy },
    { slug: 'seoul-popup-stores', label: ui.navPopup },
  ];
  const linksHtml = navItems
    .map((n) => {
      const href = n.slug ? `${base}/${n.slug}/` : `${base}/`;
      return `<a href="${href}"${activeSlug === n.slug ? ' class="is-active"' : ''}>${esc(n.label)}</a>`;
    })
    .join('');

  return `
  <a class="skip" href="#main">${esc(ui.skip)}</a>
  <header class="ht-hdr">
    <div class="ht-hdr-in">
      <a class="ht-brand" href="${base}/" aria-label="FRUITS BASKET ${esc(ui.brandSection)}">
        <span class="ht-wordmark">FRUITS BASKET</span>
        <span class="ht-slash">/</span>
        <span class="ht-section">${esc(ui.brandSection)}</span>
      </a>
      <nav class="ht-nav" aria-label="${esc(ui.hubNav)}">${linksHtml}</nav>
      ${renderLangSwitcherHtml(langMeta.code, activeSlug)}
    </div>
    <nav class="ht-mob-subnav" aria-label="${esc(ui.hubNav)}">${linksHtml}</nav>
  </header>`;
}

function renderFooter(langMeta, ui) {
  return `
  <footer class="ht-footer" role="contentinfo">
    <div class="ht-footer-in">
      <div class="ht-footer-top">
        <a class="ht-brand" href="/${langMeta.code}/">
          <span class="ht-wordmark">FRUITS BASKET</span>
          <span class="ht-slash">/</span>
          <span class="ht-section">${esc(ui.brandSection)}</span>
        </a>
        <nav class="ht-footer-links" aria-label="Footer links">
          <a href="/">${esc(ui.krTools)}</a>
          <a href="/${langMeta.code}/">${esc(ui.hubNav)}</a>
          <a href="https://play.google.com/store/apps/dev?id=5714852458849310162" target="_blank" rel="noopener noreferrer">Google Play Apps</a>
          <a href="/privacy.html">${esc(ui.privacy)}</a>
          <a href="/terms.html">${esc(ui.terms)}</a>
        </nav>
      </div>
      <div class="ht-footer-biz">${esc(ui.footerBiz)}</div>
    </div>
  </footer>`;
}

function writeHtmlPage(outRoute, html) {
  if (/<img\b/i.test(html)) {
    throw new Error(`[GUARD FAIL] <img> tag detected in ${outRoute}`);
  }
  if (/>\s*undefined\b|\bundefined\s*</i.test(html)) {
    throw new Error(`[GUARD FAIL] literal "undefined" detected in ${outRoute}`);
  }
  const dir = path.join(rootDir, outRoute);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
}

const emittedRoutes = [];
let totalPages = 0;

for (const langMeta of GLOBAL_LANGS) {
  const ui = UI_DICT[langMeta.code];
  const data = GUIDES_BY_LANG[langMeta.code];
  const fontLink = langMeta.fontHref
    ? `\n  <link rel="stylesheet" href="${langMeta.fontHref}" />`
    : '';
  const i18nScript = `<script>window.__FB_I18N=${JSON.stringify({
    currency: langMeta.currency,
    copied: ui.copied,
    oyAddBag: ui.oyAddBag,
    oyAddedBag: ui.oyAddedBag,
    oyBagEmpty: ui.oyBagEmpty,
    calc: ui.calc,
  })};</script><script defer src="/global-tools.js?v=${JS_VER}"></script>`;

  // 1. Build Hub page: /<lang>/
  {
    const hub = data.hub;
    const calcSlugs = SLUG_MAP.filter((s) => s.group === 'calc').map((s) => s.globalSlug);
    const guideSlugs = SLUG_MAP.filter((s) => s.group === 'guide').map((s) => s.globalSlug);

    const renderCards = (slugs, ctaLabel) =>
      slugs
        .map((slug, idx) => {
          const card = hub.cards[slug];
          const num = String(idx + 1).padStart(2, '0');
          return `
            <a class="hub-card" href="/${langMeta.code}/${slug}/">
              <div class="hub-card-top">
                <span class="hub-card-num">${num}</span>
                <span class="cat-tag">${esc(card.tag)}</span>
              </div>
              <h3 class="hub-card-title">${esc(card.title)}</h3>
              <p class="hub-card-desc">${esc(card.desc)}</p>
              <span class="hub-card-cta">${esc(ctaLabel)}</span>
            </a>`;
        })
        .join('');

    const enAppsSection =
      langMeta.code === 'en'
        ? `
      <section class="hub-group" id="android-apps">
        <h2 class="hub-group-title">Free Offline Android Apps by FRUITS BASKET (Google Play)</h2>
        <div class="hub-grid">
          <a class="hub-card" href="https://play.google.com/store/apps/details?id=com.passflit.exam" target="_blank" rel="noopener noreferrer">
            <div class="hub-card-top"><span class="hub-card-num">01</span><span class="cat-tag">US EXAM</span></div>
            <h3 class="hub-card-title">US Citizenship Test 2027 (128)</h3>
            <p class="hub-card-desc">All 128 official USCIS civics questions, oral interview simulator, audio drive &amp; reading/writing.</p>
            <span class="hub-card-cta">Get on Google Play →</span>
          </a>
          <a class="hub-card" href="https://play.google.com/store/apps/details?id=com.fruitsbasket.usdmv" target="_blank" rel="noopener noreferrer">
            <div class="hub-card-top"><span class="hub-card-num">02</span><span class="cat-tag">US EXAM</span></div>
            <h3 class="hub-card-title">US DMV Permit Test 2027: Signs</h3>
            <p class="hub-card-desc">50-state calibrated DMV permit simulator, 200 unique questions &amp; 50 MUTCD road signs offline.</p>
            <span class="hub-card-cta">Get on Google Play →</span>
          </a>
          <a class="hub-card" href="https://play.google.com/store/apps/details?id=com.fruitsbasket.uscdl" target="_blank" rel="noopener noreferrer">
            <div class="hub-card-top"><span class="hub-card-num">03</span><span class="cat-tag">US EXAM</span></div>
            <h3 class="hub-card-title">US CDL &amp; Pre-Trip Prep 2027</h3>
            <p class="hub-card-desc">220 FMCSA questions across all 7 endorsements, Air Brakes PSI drill &amp; Pre-Trip script.</p>
            <span class="hub-card-cta">Get on Google Play →</span>
          </a>
          <a class="hub-card" href="https://play.google.com/store/apps/details?id=com.fruitsbasket.part107" target="_blank" rel="noopener noreferrer">
            <div class="hub-card-top"><span class="hub-card-num">04</span><span class="cat-tag">US EXAM</span></div>
            <h3 class="hub-card-title">FAA Part 107 Drone Prep 2027</h3>
            <p class="hub-card-desc">200 14 CFR Part 107 questions, live METAR weather decoder, airspace legend &amp; 60Q timed exam.</p>
            <span class="hub-card-cta">Get on Google Play →</span>
          </a>
          <a class="hub-card" href="https://play.google.com/store/apps/details?id=com.fruitsbasket.asvab" target="_blank" rel="noopener noreferrer">
            <div class="hub-card-top"><span class="hub-card-num">05</span><span class="cat-tag">US EXAM</span></div>
            <h3 class="hub-card-title">ASVAB Military &amp; AFQT 2027</h3>
            <p class="hub-card-desc">All 9 ASVAB subtests, 55-question AFQT simulator &amp; 6-branch military score estimator.</p>
            <span class="hub-card-cta">Get on Google Play →</span>
          </a>
          <a class="hub-card" href="https://play.google.com/store/apps/details?id=com.fruitsbasket.hamradio" target="_blank" rel="noopener noreferrer">
            <div class="hub-card-top"><span class="hub-card-num">06</span><span class="cat-tag">US EXAM</span></div>
            <h3 class="hub-card-title">FCC Ham Radio Tech 2026-2030</h3>
            <p class="hub-card-desc">All 409 official NCVEC Element 2 questions, zoomable schematics &amp; Ohm's Law workbench.</p>
            <span class="hub-card-cta">Get on Google Play →</span>
          </a>
          <a class="hub-card" href="https://play.google.com/store/apps/details?id=com.fruitsbasket.rowlock" target="_blank" rel="noopener noreferrer">
            <div class="hub-card-top"><span class="hub-card-num">07</span><span class="cat-tag">UTILITY</span></div>
            <h3 class="hub-card-title">RowLock: Knitting Row Counter</h3>
            <p class="hub-card-desc">100% offline knitting &amp; crochet counter with volume-key counting, linked repeats &amp; PDF ruler.</p>
            <span class="hub-card-cta">Get on Google Play →</span>
          </a>
          <a class="hub-card" href="https://play.google.com/store/apps/details?id=com.fruitsbasket.bakerspercent" target="_blank" rel="noopener noreferrer">
            <div class="hub-card-top"><span class="hub-card-num">08</span><span class="cat-tag">UTILITY</span></div>
            <h3 class="hub-card-title">Baker's %: Sourdough Hydration</h3>
            <p class="hub-card-desc">Instant baker's percentage, levain hydration calculator &amp; multi-loaf dough scaler offline.</p>
            <span class="hub-card-cta">Get on Google Play →</span>
          </a>
          <a class="hub-card" href="https://play.google.com/store/apps/details?id=com.fruitsbasket.impulsepause" target="_blank" rel="noopener noreferrer">
            <div class="hub-card-top"><span class="hub-card-num">09</span><span class="cat-tag">UTILITY</span></div>
            <h3 class="hub-card-title">Impulse Pause: 48h Cart Jail</h3>
            <p class="hub-card-desc">48-hour impulse shopping cooldown timer and work-hour cost converter with zero accounts.</p>
            <span class="hub-card-cta">Get on Google Play →</span>
          </a>
          <a class="hub-card" href="https://play.google.com/store/apps/details?id=kr.fruitsbasket.mariq" target="_blank" rel="noopener noreferrer">
            <div class="hub-card-top"><span class="hub-card-num">10</span><span class="cat-tag">PUZZLE</span></div>
            <h3 class="hub-card-title">MARIQ: Number Brain Puzzle</h3>
            <p class="hub-card-desc">Minimalist daily number logic puzzle engineered for fast 3-minute mental focus sessions.</p>
            <span class="hub-card-cta">Get on Google Play →</span>
          </a>
          <a class="hub-card" href="https://play.google.com/store/apps/details?id=kr.fruitsbasket.palja" target="_blank" rel="noopener noreferrer">
            <div class="hub-card-top"><span class="hub-card-num">11</span><span class="cat-tag">ASTROLOGY</span></div>
            <h3 class="hub-card-title">Bazi &amp; Saju Birth Chart: PALJA</h3>
            <p class="hub-card-desc">Korean Four Pillars (Saju) and 144 Hexagram birth chart readings in crisp editorial English.</p>
            <span class="hub-card-cta">Get on Google Play →</span>
          </a>
          <a class="hub-card" href="https://play.google.com/store/apps/dev?id=5714852458849310162" target="_blank" rel="noopener noreferrer">
            <div class="hub-card-top"><span class="hub-card-num">ALL</span><span class="cat-tag">GOOGLE PLAY</span></div>
            <h3 class="hub-card-title">All 22 FRUITS BASKET Apps</h3>
            <p class="hub-card-desc">We build the apps we wished existed. Fast, focused, and free of bloat. Browse every release.</p>
            <span class="hub-card-cta">Open Google Play Store →</span>
          </a>
        </div>
      </section>`
        : '';

    const hubBody = `
      <section class="hub-hero">
        <div class="ht-kicker"><span class="kicker-dot"></span>${esc(hub.kicker)}</div>
        <h1>${esc(hub.h1)}</h1>
        <p class="ht-lead">${esc(hub.lead)}</p>
      </section>
      <section class="hub-group">
        <h2 class="hub-group-title">${esc(ui.hubCalcTitle)}</h2>
        <div class="hub-grid">${renderCards(calcSlugs, ui.openTool)}</div>
      </section>
      <section class="hub-group">
        <h2 class="hub-group-title">${esc(ui.hubGuideTitle)}</h2>
        <div class="hub-grid">${renderCards(guideSlugs, ui.readGuide)}</div>
      </section>${enAppsSection}`;

    const rawHtml = `<!doctype html>
<html lang="${langMeta.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#ffffff" />
  <link rel="icon" type="image/svg+xml" href="/assets/fruitsbasket-logo-color.svg" />${fontLink}
  <link rel="stylesheet" href="/howto.css?v=${CSS_VER}" />
  <meta name="google-adsense-account" content="${FRUITS_BASKET_ADSENSE_CLIENT}" />
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${FRUITS_BASKET_ADSENSE_CLIENT}" crossorigin="anonymous"></script>
</head>
<body>
${renderHeader(langMeta, ui, '')}
  <main id="main" class="ht-wrap ht-wrap--hub">${hubBody}</main>
${renderFooter(langMeta, ui)}
${i18nScript}
</body>
</html>`;

    const finalHtml = injectSeoIntoHtmlTemplate(rawHtml, {
      siteOrigin: SITE_ORIGIN,
      siteName: `FRUITS BASKET · ${ui.brandSection}`,
      route: langMeta.code,
      title: hub.seoTitle,
      description: hub.seoDesc,
      ogImageUrl: OG_IMAGE,
      ogLocale: langMeta.ogLocale,
      inLanguage: langMeta.htmlLang,
    }).replace('</head>', `${buildHreflangHtml('')}\n</head>`);

    writeHtmlPage(langMeta.code, finalHtml);
    emittedRoutes.push({
      url: `${SITE_ORIGIN}/${langMeta.code}`,
      lang: langMeta.code,
      title: hub.seoTitle,
      summary: hub.seoDesc,
    });
    totalPages++;
  }

  // 2. Build all 10 guide pages: /<lang>/<slug>/
  const articleSlugs = SLUG_MAP.filter((s) => s.globalSlug).map((s) => s.globalSlug);
  for (const slug of articleSlugs) {
    const meta = SLUG_BY_GLOBAL.get(slug);
    const page = data.pages[slug];
    if (!page) throw new Error(`Missing page ${slug} in lang ${langMeta.code}`);

    const route = `${langMeta.code}/${slug}`;
    const toc = [];
    const sections = [];

    // TL;DR box
    sections.push(`
      <section class="tldr-box" aria-label="${esc(ui.tldrEyebrow)}">
        <div class="tldr-eyebrow">${esc(ui.tldrEyebrow)}</div>
        <ul class="tldr-list">
          ${page.tldr
            .map(
              (item) => `<li><span class="tldr-check" aria-hidden="true">${CHECK_SVG}</span><span><strong>${esc(item.lead)}</strong> ${esc(item.body)}</span></li>`,
            )
            .join('')}
        </ul>
      </section>`);

    // Olive Young curated 6 picks (only on oliveyoung-shopping-guide)
    if (page.oliveYoungSectionTitle) {
      toc.push({ id: 'picks', label: page.oliveYoungSectionTitle });
      sections.push(renderOliveYoungPicksHtml(page, ui));
    }

    // Primary comparison table
    if (page.tableTitle && page.tableRows) {
      toc.push({ id: 'comparison', label: page.tableTitle });
      sections.push(renderTableHtml(page.tableTitle, page.tableHeaders, page.tableRows, 'comparison'));
    }

    // Secondary table (shoe chart on size converter)
    if (page.secondaryTableTitle && page.secondaryTableRows) {
      toc.push({ id: 'secondary-table', label: page.secondaryTableTitle });
      sections.push(
        renderTableHtml(page.secondaryTableTitle, page.secondaryTableHeaders, page.secondaryTableRows, 'secondary-table'),
      );
    }

    // Ranked editorial tips
    if (page.tips && page.tips.length) {
      toc.push({ id: 'tips', label: page.tipsTitle });
      sections.push(`
        <section class="ht-sec" id="tips">
          <h2>${esc(page.tipsTitle)}</h2>
          <div class="spot-stack">
            ${page.tips
              .map(
                (tip) => `
              <article class="spot-card">
                <div class="spot-head">
                  <span class="spot-rank">${esc(tip.num)}</span>
                  <span class="cat-tag">${esc(tip.tag)}</span>
                </div>
                <h3 class="spot-title">${esc(tip.title)}</h3>
                <p class="spot-body">${esc(tip.body)}</p>
              </article>`,
              )
              .join('')}
          </div>
        </section>`);
    }

    // Show-to-staff Korean phrase cards
    if (page.phrases && page.phrases.length) {
      toc.push({ id: 'phrases', label: ui.phrasesTitle });
      sections.push(`
        <section class="ht-sec" id="phrases">
          <h2>${esc(ui.phrasesTitle)}</h2>
          <p class="ht-sec-sub">${esc(ui.phrasesHint)}</p>
          <div class="phrase-stack">
            ${page.phrases
              .map((ph) => {
                const kp = KOREAN_PHRASES[ph.key];
                if (!kp) throw new Error(`Unknown phrase key: ${ph.key}`);
                return `
                  <div class="phrase-card">
                    <div class="phrase-top">
                      <span class="phrase-kr" lang="ko">${esc(kp.kr)}</span>
                      <button type="button" class="meta-copy-btn" data-copy-text="${esc(kp.kr)}">${COPY_SVG}${esc(ui.copyKorean)}</button>
                    </div>
                    <div class="phrase-rom">${esc(kp.rom)}</div>
                    <div class="phrase-mean">${esc(ph.meaning)}</div>
                  </div>`;
              })
              .join('')}
          </div>
        </section>`);
    }

    // Collapsible FAQ section
    if (page.faqs && page.faqs.length) {
      toc.push({ id: 'faq', label: ui.faqTitle });
      sections.push(`
        <section class="ht-sec" id="faq">
          <h2>${esc(ui.faqTitle)}</h2>
          <div class="faq-list">
            ${page.faqs
              .map(
                (f) => `
              <details class="faq-item">
                <summary class="faq-q"><span>${esc(f.q)}</span><span aria-hidden="true">▾</span></summary>
                <p class="faq-a">${esc(f.a)}</p>
              </details>`,
              )
              .join('')}
          </div>
        </section>`);
    }

    // Related guides (pick 4 peers from same language)
    const relatedSlugs = articleSlugs.filter((s) => s !== slug).slice(0, 4);
    const relatedHtml = relatedSlugs
      .map((rs) => {
        const card = data.hub.cards[rs];
        return `<a class="rel-link" href="/${langMeta.code}/${rs}/"><div class="rel-kicker">${esc(card.tag)}</div><div class="rel-title">${esc(card.title)}</div></a>`;
      })
      .join('');

    const rawHtml = `<!doctype html>
<html lang="${langMeta.htmlLang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#ffffff" />
  <link rel="icon" type="image/svg+xml" href="/assets/fruitsbasket-logo-color.svg" />${fontLink}
  <link rel="stylesheet" href="/howto.css?v=${CSS_VER}" />
  <meta name="google-adsense-account" content="${FRUITS_BASKET_ADSENSE_CLIENT}" />
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${FRUITS_BASKET_ADSENSE_CLIENT}" crossorigin="anonymous"></script>
</head>
<body>
${renderHeader(langMeta, ui, slug)}
  <main id="main" class="ht-wrap">
    <article class="ht-main">
      <nav class="ht-breadcrumb" aria-label="Breadcrumb">
        <a href="/${langMeta.code}/">${esc(ui.hubNav)}</a><span>›</span>
        <span>${esc(page.crumb)}</span>
      </nav>
      <div class="ht-kicker"><span class="kicker-dot"></span>${esc(page.kicker)}</div>
      <h1>${esc(page.h1)}</h1>
      <p class="ht-lead">${esc(page.lead)}</p>
      <div class="ht-meta-bar">
        <div class="ht-byline">
          <strong>${esc(ui.deskName)}</strong>
          <span style="white-space:nowrap;">· ${esc(ui.updatedPrefix)} ${TODAY} · ${esc(page.readTime)}</span>
        </div>
        <div class="meta-actions">
          <button type="button" class="meta-copy-btn" data-copy-text="${SITE_ORIGIN}/${route}/">${COPY_SVG}${esc(ui.copyLink)}</button>
        </div>
      </div>
      ${meta.tool ? `<div class="mob-tool-slot">${renderToolCard(meta.tool, ui, 'mob')}</div>` : ''}
      ${sections.join('\n')}
    </article>
    <aside class="ht-rail" aria-label="${esc(ui.tocTitle)}">
      ${meta.tool ? renderToolCard(meta.tool, ui, 'desk') : ''}
      <nav class="rail-box" aria-label="${esc(ui.tocTitle)}">
        <div class="rail-title">${esc(ui.tocTitle)}</div>
        <ul class="toc-ul">${toc.map((t) => `<li><a href="#${t.id}">${esc(t.label)}</a></li>`).join('')}</ul>
      </nav>
      <div class="rail-box">
        <div class="rail-title">${esc(ui.relatedTitle)}</div>
        ${relatedHtml}
      </div>
    </aside>
  </main>
${renderFooter(langMeta, ui)}
${i18nScript}
</body>
</html>`;

    const finalHtml = injectSeoIntoHtmlTemplate(rawHtml, {
      siteOrigin: SITE_ORIGIN,
      siteName: `FRUITS BASKET · ${ui.brandSection}`,
      route,
      title: page.seoTitle,
      description: page.seoDesc,
      ogImageUrl: OG_IMAGE,
      ogLocale: langMeta.ogLocale,
      inLanguage: langMeta.htmlLang,
      faqs: page.faqs.map((f) => ({ question: f.q, answer: f.a })),
    }).replace('</head>', `${buildHreflangHtml(slug)}\n</head>`);

    writeHtmlPage(route, finalHtml);
    emittedRoutes.push({
      url: `${SITE_ORIGIN}/${route}`,
      lang: langMeta.code,
      title: page.seoTitle,
      summary: page.seoDesc,
    });
    totalPages++;
  }
}

fs.writeFileSync(
  path.join(__dirname, 'global-routes.json'),
  JSON.stringify(emittedRoutes, null, 2),
  'utf8',
);

console.log(
  `[PASS] Built ${totalPages} 7-language global Korea guide pages (${GLOBAL_LANGS.map((l) => l.code).join(', ')}) — 0 <img> tags & 0 undefined verified!`,
);
