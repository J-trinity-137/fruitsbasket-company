import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  FRUITS_BASKET_ADSENSE_CLIENT,
  FRUITS_BASKET_BUSINESS,
} from '../../app-kit/packages/core/src/businessInfo.ts';
import { injectSeoIntoHtmlTemplate } from '../../app-kit/packages/core/src/seoEngine.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const SITE_ORIGIN = 'https://fruitsbasket.kr';
const OG_IMAGE = 'https://fruitsbasket.kr/assets/og-image.png';
const TODAY = new Date().toISOString().slice(0, 10);

const CHECK_SVG = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
const COPY_SVG = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderToolCard(tool, prefixId) {
  if (tool.kind === 'tax') {
    const isKo = tool.lang === 'ko';
    return `
      <div class="tool-card" data-tool="tax">
        <div class="tool-head">
          <span class="tool-title">${isKo ? '즉시환급(Tax-Free) 계산기' : 'Instant Tax Refund'}</span>
          <span class="live-pill"><span class="live-dot"></span>LIVE</span>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-krw">${isKo ? '결제 금액 (원)' : 'Receipt Total (KRW)'}</label>
          <div class="tool-input-row">
            <input id="${prefixId}-krw" type="text" inputmode="numeric" value="85,000" data-tax-input />
            <span class="tool-unit">KRW</span>
          </div>
        </div>
        <div class="tool-out">
          <div class="tool-out-lbl">${isKo ? '매장 즉시 차감 예상액' : 'Deducted instantly at register'}</div>
          <div class="tool-out-row">
            <span class="tool-out-big" data-tax-refund>₩5,000</span>
            <span class="cat-tag" data-tax-usd>≈ $3.60</span>
          </div>
          <div class="tool-out-sub" data-tax-sub>${isKo ? '실결제 ₩80,000 · 15,000원 이상 여권 필수' : 'You pay ₩80,000 · Eligible (₩15,000+ min)'}</div>
        </div>
        <div class="tool-foot">${isKo ? '1회 100만 원 / 1인 총 500만 원 한도 · 실물 여권 제시 시 계산대에서 즉시 차감' : 'Limit: ₩1,000,000 per receipt / ₩5,000,000 per trip. Physical passport required at checkout.'}</div>
      </div>`;
  }

  // Budget / Split calculator (Hangang / 20s Hotspots / Couple Date)
  const isKo = tool.lang === 'ko';
  const defTotal = tool.defaultTotal ?? 110000;
  const defPeople = tool.defaultPeople ?? 2;
  const perPerson = Math.round(defTotal / defPeople);
  const perUsd = (perPerson / 1380).toFixed(1);
  return `
    <div class="tool-card" data-tool="split">
      <div class="tool-head">
        <span class="tool-title">${esc(tool.title)}</span>
        <span class="live-pill"><span class="live-dot"></span>LIVE</span>
      </div>
      <div>
        <label class="tool-lbl" for="${prefixId}-total">${isKo ? '총 예상 예산 (원)' : 'Total Course Budget (KRW)'}</label>
        <div class="tool-input-row">
          <input id="${prefixId}-total" type="text" inputmode="numeric" value="${defTotal.toLocaleString('en-US')}" data-split-total />
          <span class="tool-unit">KRW</span>
        </div>
      </div>
      <div>
        <label class="tool-lbl" for="${prefixId}-people">${isKo ? '인원 수' : 'People Splitting'}</label>
        <div class="tool-input-row">
          <select id="${prefixId}-people" data-split-people>
            ${[2, 3, 4, 5, 6]
              .map(
                (n) =>
                  `<option value="${n}"${n === defPeople ? ' selected' : ''}>${isKo ? `${n}명${n === 2 ? ' (커플·2인)' : ''}` : `${n} people${n === 2 ? ' (Couple)' : ''}`}</option>`,
              )
              .join('')}
          </select>
        </div>
      </div>
      <div class="tool-out">
        <div class="tool-out-lbl">${isKo ? '1인당 예상 부담액' : 'Estimated Cost Per Person'}</div>
        <div class="tool-out-row">
          <span class="tool-out-big" data-split-per>₩${perPerson.toLocaleString('en-US')}</span>
          <span class="cat-tag" data-split-usd>≈ $${perUsd}</span>
        </div>
        <div class="tool-out-sub" data-split-sub>${isKo ? `총 ₩${defTotal.toLocaleString('en-US')} ÷ ${defPeople}명 기준` : `Total ₩${defTotal.toLocaleString('en-US')} split by ${defPeople}`}</div>
      </div>
      <div class="tool-foot">${esc(tool.footnote)}</div>
    </div>`;
}

const INTERACTIVE_SCRIPT = `<script>
(function(){
  var USD_RATE = 1380;
  function parseNum(v){ return Math.max(0, parseInt(String(v||'').replace(/[^0-9]/g,''),10)||0); }
  function fmt(n){ return Number(n||0).toLocaleString('en-US'); }

  // 2026 Korean Immediate VAT Tax-Refund approximate bracket (15,000 ~ 1,000,000 KRW)
  function calcKoreaTaxRefund(total){
    if(total < 15000) return 0;
    var capped = Math.min(total, 1000000);
    if(capped < 30000) return 1000;
    if(capped < 50000) return 2000;
    if(capped < 75000) return 3000;
    if(capped < 100000) return 5000;
    if(capped < 125000) return 7000;
    if(capped < 150000) return 8000;
    if(capped < 175000) return 10000;
    if(capped < 200000) return 12000;
    return Math.round((capped * 0.068) / 1000) * 1000;
  }

  document.querySelectorAll('[data-tool="tax"]').forEach(function(card){
    var inp = card.querySelector('[data-tax-input]');
    var out = card.querySelector('[data-tax-refund]');
    var usd = card.querySelector('[data-tax-usd]');
    var sub = card.querySelector('[data-tax-sub]');
    var isKo = document.documentElement.lang === 'ko';
    function update(){
      var v = parseNum(inp.value);
      var refund = calcKoreaTaxRefund(v);
      var pay = Math.max(0, v - refund);
      out.textContent = '₩' + fmt(refund);
      usd.textContent = '≈ $' + (refund / USD_RATE).toFixed(2);
      if(v < 15000){
        sub.textContent = isKo ? '15,000원 미만은 즉시환급 대상이 아닙니다.' : 'Minimum ₩15,000 per receipt required.';
      } else {
        sub.textContent = isKo
          ? ('실결제 ₩' + fmt(pay) + ' · 여권 제시 시 즉시 차감')
          : ('You pay ₩' + fmt(pay) + ' · Eligible (₩15,000+ min)');
      }
    }
    inp.addEventListener('input', function(){
      var raw = parseNum(inp.value);
      inp.value = raw > 0 ? fmt(raw) : '';
      update();
    });
    update();
  });

  document.querySelectorAll('[data-tool="split"]').forEach(function(card){
    var totalEl = card.querySelector('[data-split-total]');
    var peopleEl = card.querySelector('[data-split-people]');
    var perEl = card.querySelector('[data-split-per]');
    var usdEl = card.querySelector('[data-split-usd]');
    var subEl = card.querySelector('[data-split-sub]');
    var isKo = document.documentElement.lang === 'ko';
    function update(){
      var total = parseNum(totalEl.value);
      var people = Math.max(1, parseInt(peopleEl.value, 10) || 2);
      var per = Math.round(total / people);
      perEl.textContent = '₩' + fmt(per);
      usdEl.textContent = '≈ $' + (per / USD_RATE).toFixed(1);
      subEl.textContent = isKo
        ? ('총 ₩' + fmt(total) + ' ÷ ' + people + '명 기준')
        : ('Total ₩' + fmt(total) + ' split by ' + people);
    }
    totalEl.addEventListener('input', function(){
      var raw = parseNum(totalEl.value);
      totalEl.value = raw > 0 ? fmt(raw) : '';
      update();
    });
    peopleEl.addEventListener('change', update);
    update();
  });

  // Pop-Up Schedule Filter
  var filterRoot = document.querySelector('[data-popup-filter]');
  if(filterRoot){
    var activeDistrict = 'all';
    var activeBooking = 'all';
    var rows = Array.from(document.querySelectorAll('[data-popup-row]'));
    var countEl = document.querySelector('[data-popup-count]');
    function applyFilter(){
      var visible = 0;
      rows.forEach(function(r){
        var okD = activeDistrict === 'all' || r.getAttribute('data-district') === activeDistrict;
        var okB = activeBooking === 'all' || r.getAttribute('data-booking') === activeBooking;
        var show = okD && okB;
        r.style.display = show ? '' : 'none';
        if(show) visible++;
      });
      if(countEl) countEl.textContent = String(visible);
    }
    filterRoot.querySelectorAll('[data-filter-district]').forEach(function(btn){
      btn.addEventListener('click', function(){
        activeDistrict = btn.getAttribute('data-filter-district');
        filterRoot.querySelectorAll('[data-filter-district]').forEach(function(b){ b.classList.toggle('is-active', b === btn); });
        applyFilter();
      });
    });
    filterRoot.querySelectorAll('[data-filter-booking]').forEach(function(btn){
      btn.addEventListener('click', function(){
        activeBooking = btn.getAttribute('data-filter-booking');
        filterRoot.querySelectorAll('[data-filter-booking]').forEach(function(b){ b.classList.toggle('is-active', b === btn); });
        applyFilter();
      });
    });
  }

  // Copy buttons
  document.querySelectorAll('[data-copy-text]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var text = btn.getAttribute('data-copy-text') || window.location.href;
      var orig = btn.innerHTML;
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).catch(function(){});
      }
      var isKo = document.documentElement.lang === 'ko';
      btn.textContent = isKo ? '복사됨 ✓' : 'Copied ✓';
      setTimeout(function(){ btn.innerHTML = orig; }, 1400);
    });
  });
})();
</script>`;

function renderPageHtml(cfg) {
  const isKo = cfg.lang === 'ko';
  const navItems = isKo
    ? [
        { href: '/howto/', label: '하우투 홈', key: 'hub' },
        { href: '/howto/20s-seoul-hotspots/', label: '20대 서울 핫플', key: 'hotspots' },
        { href: '/howto/seoul-popups/', label: '팝업 일정', key: 'popups' },
        { href: '/howto/couple-date-courses/', label: '2030 데이트 코스', key: 'couple' },
        { href: '/howto/hangang-picnic/', label: '한강 피크닉', key: 'hangang' },
        { href: '/', label: '계산기 58종', key: 'calc' },
      ]
    : [
        { href: '/seoul/', label: 'Seoul Guides', key: 'hub' },
        { href: '/seoul/where-korean-20s-hang-out/', label: '20s Hotspots', key: 'hotspots' },
        { href: '/seoul/seoul-popup-stores/', label: 'Pop-Up Calendar', key: 'popups' },
        { href: '/seoul/korean-couple-date-courses/', label: 'Couple Dates', key: 'couple' },
        { href: '/seoul/hangang-picnic-guide/', label: 'Hangang Picnic', key: 'hangang' },
        { href: '/', label: 'Tools (KR)', key: 'calc' },
      ];

  const navHtml = navItems
    .map(
      (n) =>
        `<a href="${n.href}"${n.key === cfg.navKey ? ' class="is-active"' : ''}>${esc(n.label)}</a>`,
    )
    .join('\n        ');

  const hreflangTags = `
  <link rel="alternate" hreflang="ko" href="${SITE_ORIGIN}/${cfg.koRoute}" />
  <link rel="alternate" hreflang="en" href="${SITE_ORIGIN}/${cfg.enRoute}" />
  <link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}/${cfg.enRoute}" />`;

  const headerHtml = `
  <a class="skip" href="#main">${isKo ? '본문 바로가기' : 'Skip to content'}</a>
  <header class="ht-hdr">
    <div class="ht-hdr-in">
      <a class="ht-brand" href="${isKo ? '/howto/' : '/seoul/'}">
        <span class="ht-wordmark">FRUITS BASKET</span>
        <span class="ht-slash">/</span>
        <span class="ht-section">${isKo ? 'HOW-TO' : 'SEOUL'}</span>
      </a>
      <nav class="ht-nav" aria-label="${isKo ? '하우투 탐색' : 'Guide navigation'}">
        ${navHtml}
      </nav>
      <div class="lang-pill" aria-label="Language switch">
        <a href="/${cfg.koRoute}/"${isKo ? ' class="is-on"' : ''}>KR</a>
        <a href="/${cfg.enRoute}/"${!isKo ? ' class="is-on"' : ''}>EN</a>
      </div>
    </div>
    <nav class="ht-mob-subnav" aria-label="${isKo ? '모바일 섹션 이동' : 'Mobile sections'}">
      ${navHtml}
    </nav>
  </header>`;

  const footerHtml = `
  <footer class="ht-footer">
    <div class="ht-footer-in">
      <div class="ht-footer-top">
        <a class="ht-brand" href="/">
          <span class="ht-wordmark">FRUITS BASKET</span>
          <span class="ht-slash">/</span>
          <span class="ht-section">${isKo ? '후르츠 바스켓' : 'SEOUL LOCAL DESK'}</span>
        </a>
        <nav class="ht-footer-links" aria-label="${isKo ? '법적 고지 및 바로가기' : 'Footer links'}">
          <a href="/">${isKo ? '무료 계산기 58종' : '58 Free Calculators'}</a>
          <a href="/howto/">${isKo ? '하우투 홈' : 'Korean How-To'}</a>
          <a href="/seoul/">Seoul EN Guides</a>
          <a href="/privacy.html">${isKo ? '개인정보처리방침' : 'Privacy Policy'}</a>
          <a href="/terms.html">${isKo ? '이용약관' : 'Terms'}</a>
        </nav>
      </div>
      <div class="ht-footer-biz">
        ${isKo
          ? `상호: ${FRUITS_BASKET_BUSINESS.companyNameKo} (${FRUITS_BASKET_BUSINESS.companyNameEn}) · 사업자등록번호: ${FRUITS_BASKET_BUSINESS.businessRegNumber} · 통신판매업신고: ${FRUITS_BASKET_BUSINESS.ecommerceLicense} · 문의: ${FRUITS_BASKET_BUSINESS.supportEmail}`
          : `Operated by ${FRUITS_BASKET_BUSINESS.companyNameEn} (Biz Reg. ${FRUITS_BASKET_BUSINESS.businessRegNumber}) · Independent Seoul local editorial & free utility studio · Contact: ${FRUITS_BASKET_BUSINESS.supportEmail}`}
      </div>
    </div>
  </footer>`;

  const mainHtml = cfg.isHub
    ? `<main id="main" class="ht-wrap ht-wrap--hub">${cfg.bodyHtml}</main>`
    : `<main id="main" class="ht-wrap">
        <article class="ht-main">
          <nav class="ht-breadcrumb" aria-label="Breadcrumb">
            <a href="/">${isKo ? '홈' : 'Home'}</a><span>›</span>
            <a href="${isKo ? '/howto/' : '/seoul/'}">${isKo ? '하우투 · 서울' : 'Seoul Guides'}</a><span>›</span>
            <span>${esc(cfg.crumb)}</span>
          </nav>
          <div class="ht-kicker"><span class="kicker-dot"></span>${esc(cfg.kicker)}</div>
          <h1>${esc(cfg.h1)}</h1>
          <p class="ht-lead">${esc(cfg.lead)}</p>
          <div class="ht-meta-bar">
            <div class="ht-byline">
              <strong>${isKo ? '후르츠 바스켓 서울 데스크' : 'Fruits Basket Seoul Desk'}</strong>
              <span style="white-space:nowrap;">· ${isKo ? `${TODAY} 기준 · ${cfg.readTime}` : `Updated ${TODAY} · ${cfg.readTime}`}</span>
            </div>
            <div class="meta-actions">
              <button type="button" class="meta-copy-btn" data-copy-text="${SITE_ORIGIN}/${cfg.route}/">
                ${COPY_SVG}${isKo ? '링크 복사' : 'Copy link'}
              </button>
            </div>
          </div>
          ${cfg.tool ? `<div class="mob-tool-slot">${renderToolCard(cfg.tool, 'mob')}</div>` : ''}
          ${cfg.bodyHtml}
        </article>
        <aside class="ht-rail" aria-label="${isKo ? '실시간 도구 및 목차' : 'Live tools and outline'}">
          ${cfg.tool ? renderToolCard(cfg.tool, 'desk') : ''}
          ${
            cfg.toc && cfg.toc.length
              ? `<nav class="rail-box" aria-label="${isKo ? '목차' : 'In this guide'}">
                  <div class="rail-title">${isKo ? '이 가이드 목차' : 'In this guide'}</div>
                  <ul class="toc-ul">
                    ${cfg.toc.map((t) => `<li><a href="#${t.id}">${esc(t.label)}</a></li>`).join('')}
                  </ul>
                </nav>`
              : ''
          }
          ${
            cfg.related && cfg.related.length
              ? `<div class="rail-box">
                  <div class="rail-title">${isKo ? '함께 보는 서울 가이드' : 'More Seoul Local Guides'}</div>
                  ${cfg.related
                    .map(
                      (r) => `<a class="rel-link" href="${r.href}">
                        <div class="rel-kicker">${esc(r.kicker)}</div>
                        <div class="rel-title">${esc(r.title)}</div>
                      </a>`,
                    )
                    .join('')}
                </div>`
              : ''
          }
        </aside>
      </main>`;

  const rawHtml = `<!doctype html>
<html lang="${cfg.lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="theme-color" content="#ffffff" />
  <link rel="icon" type="image/svg+xml" href="/assets/fruitsbasket-logo-color.svg" />
  <link rel="stylesheet" href="/howto.css?v=20261203v3" />${hreflangTags}
  <meta name="google-adsense-account" content="${FRUITS_BASKET_ADSENSE_CLIENT}" />
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${FRUITS_BASKET_ADSENSE_CLIENT}" crossorigin="anonymous"></script>
</head>
<body>
${headerHtml}
${mainHtml}
${footerHtml}
${INTERACTIVE_SCRIPT}
</body>
</html>`;

  return injectSeoIntoHtmlTemplate(rawHtml, {
    siteOrigin: SITE_ORIGIN,
    siteName: isKo ? '후르츠 바스켓 · 하우투 서울 가이드' : 'Fruits Basket · Seoul Local Guides',
    route: cfg.route,
    title: cfg.title,
    description: cfg.description,
    ogImageUrl: OG_IMAGE,
    inLanguage: cfg.lang,
    faqs: cfg.faqs || [],
  });
}

function renderTldr(eyebrow, bullets) {
  return `
    <section class="tldr-box" aria-label="${esc(eyebrow)}">
      <div class="tldr-eyebrow">${esc(eyebrow)}</div>
      <ul class="tldr-list">
        ${bullets
          .map(
            (b) =>
              `<li><span class="tldr-check">${CHECK_SVG}</span><span><strong>${esc(b.lead)}</strong> ${esc(b.body)}</span></li>`,
          )
          .join('')}
      </ul>
    </section>`;
}

function renderRankCards(items) {
  return `<div class="pick-list">
    ${items
      .map(
        (it) => `<div class="pick-card">
      <span class="rank-tile" aria-hidden="true">${esc(it.rank)}</span>
      <div class="pick-body">
        <div class="pick-tags">
          <span class="olive-tag">${esc(it.tag)}</span>
          <span class="cat-tag">${esc(it.area)}</span>
        </div>
        <h3 class="pick-title">${esc(it.title)}</h3>
        <p class="pick-tip">${esc(it.tip)}</p>
        <div class="pick-facts">${it.facts.map((f) => `<span>${f}</span>`).join('')}</div>
      </div>
    </div>`,
      )
      .join('')}
  </div>`;
}

function renderCourses(courses) {
  return courses
    .map(
      (c) => `<section class="course-box" id="${c.id}">
    <div class="course-head">
      <div class="course-title-wrap">
        <span class="course-badge">${esc(c.badge)}</span>
        <h3 class="course-name">${esc(c.name)}</h3>
      </div>
      <span class="course-budget">${esc(c.budget)}</span>
    </div>
    <ol class="timeline-list">
      ${c.stops
        .map(
          (s) => `<li class="timeline-row">
        <span class="tl-time">${esc(s.time)}</span>
        <div>
          <div class="tl-stop">${esc(s.stop)}</div>
          <div class="tl-desc">${esc(s.desc)}</div>
          <div class="tl-meta">${esc(s.meta)}</div>
        </div>
      </li>`,
        )
        .join('')}
    </ol>
  </section>`,
    )
    .join('');
}

function renderPhrases(phrases, lang) {
  const isKo = lang === 'ko';
  return `<div class="phrase-stack">
    ${phrases
      .map(
        (p) => `<div class="phrase-card">
      <div class="phrase-top">
        <span class="phrase-lbl">${esc(p.label)}</span>
        <button type="button" class="copy-mini" data-copy-text="${esc(p.kr)}">${COPY_SVG}${isKo ? '복사' : 'Copy'}</button>
      </div>
      <div class="phrase-kr">“${esc(p.kr)}”</div>
      <div class="phrase-rom">${esc(p.sub)}</div>
    </div>`,
      )
      .join('')}
  </div>`;
}

function renderFaqHtml(faqs, headingId, headingNum, headingTitle) {
  return `
    <div class="sec-head" id="${headingId}">
      <span class="sec-num">${headingNum}</span>
      <h2 class="sec-title">${esc(headingTitle)}</h2>
    </div>
    <div class="faq-list">
      ${faqs
        .map(
          (f) => `<details class="faq-item">
        <summary>${esc(f.question)}</summary>
        <div class="faq-ans">${esc(f.answer)}</div>
      </details>`,
        )
        .join('')}
    </div>`;
}

/* ==========================================================================
   DATA: 10 TEXT-FIRST HOW-TO & SEOUL LOCAL GUIDES (5 KO + 5 EN)
   ========================================================================== */

const POPUP_HUBS_KO = [
  {
    name: '더현대 서울 지하 2층 아이코닉 팝업존',
    sub: '여의도역 3번 출구 지하 연결 · 매주 목요일 브랜드 3~5곳 교체',
    district: 'yeouido',
    districtLabel: '여의도 · 더현대',
    booking: 'prebook',
    bookingLabel: '사전예약 + 현장대기',
    timing: '매주 목 10:30 오픈 · 네이버 예약 / 캐치테이블',
    tip: '오전 10:00 이전 지하 2층 웨이팅 태블릿 등록 또는 10:30 정각 원격줄서기',
  },
  {
    name: '성수 연무장길 메인 스트리트 팝업 블록',
    sub: '성수역 3·4번 출구 도보 4분 · 뷰티·패션·F&B 집중 구역',
    district: 'seongsu',
    districtLabel: '성수동',
    booking: 'walkin',
    bookingLabel: '현장대기 · 무료입장',
    timing: '보통 금~일 피크 · 화~목 11:00~14:00 쾌적',
    tip: '인기 뷰티 팝업은 네이버 사전예약 오픈(보통 1주 전) 놓쳐도 평일 오전 현장 입장 가능',
  },
  {
    name: '올리브영 N 성수 (1~5F 상설 체험·뷰티 팝업)',
    sub: '성수역 4번 출구 바로 앞 · 피부진단·퍼스널컬러·브랜드 존',
    district: 'seongsu',
    districtLabel: '성수동',
    booking: 'prebook',
    bookingLabel: '당일 현장예약 · 무료',
    timing: '매일 10:00~22:00 · 오픈런 태블릿 예약 필수',
    tip: '스킨 스캔·메이크업 체험은 오전 10:00 입장 직후 층별 키오스크 선점',
  },
  {
    name: '무신사 스퀘어 성수 1~4 · 무신사 엠프티',
    sub: '성수역 3번 출구 5분 · 패션·스트리트 브랜드 주간 팝업 로테이션',
    district: 'seongsu',
    districtLabel: '성수동',
    booking: 'free',
    bookingLabel: '무료입장 · 상시',
    timing: '주말 12:00~19:00 웨이팅 발생 · 평일 바로 입장',
    tip: '무신사 앱 내 팝업 탭에서 이번 주 진행 브랜드와 굿즈 증정 조건 확인',
  },
  {
    name: '아모레 성수 · LCDC SEOUL · EQL 성수',
    sub: '성수역 2·3번 출구 · 상설 쇼룸 + 시즌 협업 팝업',
    district: 'seongsu',
    districtLabel: '성수동',
    booking: 'prebook',
    bookingLabel: '사전예약 + 무료입장',
    timing: '화~일 10:30~20:30 (아모레 성수 월요일 휴무)',
    tip: '아모레 성수 커스텀 파운데이션/립은 공식 사이트에서 2주 전 00시 예약',
  },
  {
    name: '한남동 이태원로 54길 · 꼼데가르송길 쇼룸 팝업',
    sub: '한강진역 1·3번 출구 도보 6분 · 니치 향수·디자이너 브랜드',
    district: 'hannam',
    districtLabel: '한남 · 압구정',
    booking: 'free',
    bookingLabel: '무료입장 · 소규모',
    timing: '화~일 11:00~20:00 · 성수보다 웨이팅 적음',
    tip: '논픽션·탬버린즈·마르디·이미스 쇼룸을 한 동선으로 묶어 돌기 좋음',
  },
  {
    name: '하우스 도산 · 압구정 로데오 플래그십 팝업',
    sub: '압구정로데오역 5번 출구 도보 7분 · 전시형 공간 팝업',
    district: 'hannam',
    districtLabel: '한남 · 압구정',
    booking: 'walkin',
    bookingLabel: '현장대기 · 무료',
    timing: '매일 11:00~21:00 · 오후 2~5시 가장 혼잡',
    tip: '지하 1층 카페와 1~4층 전시형 쇼룸을 오전 11시 직후 방문하면 대기 10분 이내',
  },
];

const POPUP_HUBS_EN = [
  {
    name: 'The Hyundai Seoul B2 Iconic Pop-Up Zone',
    sub: 'Yeouido Station Exit 3 (underground) · 3–5 brands rotate every Thursday',
    district: 'yeouido',
    districtLabel: 'Yeouido',
    booking: 'prebook',
    bookingLabel: 'Pre-Book + Walk-In',
    timing: 'New pop-ups launch Thu 10:30 AM · CatchTable / Naver',
    tip: 'Arrive at B2 kiosks before 10:00 AM for walk-in QR queues if you lack a Korean phone number.',
  },
  {
    name: 'Seongsu Yeonmujang-gil Main Pop-Up Strip',
    sub: 'Seongsu Station Exit 3 or 4 (4 min walk) · Beauty, fashion & dessert pop-ups',
    district: 'seongsu',
    districtLabel: 'Seongsu',
    booking: 'walkin',
    bookingLabel: 'Walk-In · Free',
    timing: 'Tue–Thu 11:00–14:00 calm · Fri–Sun heavy queues',
    tip: 'Even when Korean Naver pre-bookings sell out, almost all Seongsu pop-ups hold a daily walk-in quota.',
  },
  {
    name: 'Olive Young N Seongsu (1F–5F Permanent Experience Pop-Up)',
    sub: 'Right outside Seongsu Station Exit 4 · Skin scan, shade matching & brand zones',
    district: 'seongsu',
    districtLabel: 'Seongsu',
    booking: 'prebook',
    bookingLabel: 'Same-Day Kiosk · Free',
    timing: 'Daily 10:00–22:00 · Morning kiosk registration fills fast',
    tip: 'Head straight to the experience floor kiosk at 10:00 AM sharp for free skin analysis slots.',
  },
  {
    name: 'Musinsa Square Seongsu 1–4 & Musinsa Empty',
    sub: 'Seongsu Station Exit 3 (5 min walk) · Rotating K-fashion & streetwear pop-ups',
    district: 'seongsu',
    districtLabel: 'Seongsu',
    booking: 'free',
    bookingLabel: 'Free Walk-In',
    timing: 'Daily 11:00–20:00 · Weekdays zero wait',
    tip: 'Best spot to catch emerging Korean designer brands before they hit department stores.',
  },
  {
    name: 'Amore Seongsu · LCDC Seoul · EQL Grove',
    sub: 'Seongsu Station Exit 2–3 · Architectural flagship & curated seasonal pop-ups',
    district: 'seongsu',
    districtLabel: 'Seongsu',
    booking: 'prebook',
    bookingLabel: 'Pre-Book + Free Entry',
    timing: 'Tue–Sun 10:30–20:30 (Amore Seongsu closed Mondays)',
    tip: 'Walk-in cleanser bar and sample room are free; custom shade labs require booking 2 weeks ahead.',
  },
  {
    name: 'Hannam-dong Itaewon-ro 54-gil Showroom Cluster',
    sub: 'Hangangjin Station Exit 1 or 3 (6 min walk) · Niche fragrance & boutique fashion',
    district: 'hannam',
    districtLabel: 'Hannam / Apgujeong',
    booking: 'free',
    bookingLabel: 'Free Walk-In',
    timing: 'Tue–Sun 11:00–20:00 · Quieter than Seongsu',
    tip: 'Combine Nonfiction, Tamburins, Mardi Mercredi, and Emis in one walkable uphill loop.',
  },
  {
    name: 'Haus Dosan & Apgujeong Rodeo Flagship Pop-Ups',
    sub: 'Apgujeong Rodeo Exit 5 (7 min walk) · Art-gallery style beauty & eyewear spaces',
    district: 'hannam',
    districtLabel: 'Hannam / Apgujeong',
    booking: 'walkin',
    bookingLabel: 'Walk-In · Free',
    timing: 'Daily 11:00–21:00 · Least crowded 11:00–12:30',
    tip: 'Pair the basement dessert cafe with the upper-floor exhibition space in under 60 minutes.',
  },
];

function renderPopupTable(items, lang) {
  const isKo = lang === 'ko';
  return `
    <div class="filter-bar" data-popup-filter>
      <div class="filter-group" role="group" aria-label="${isKo ? '구역 필터' : 'District filter'}">
        <button type="button" class="f-chip is-active" data-filter-district="all">${isKo ? '전체 구역' : 'All Districts'}</button>
        <button type="button" class="f-chip" data-filter-district="seongsu">${isKo ? '성수동' : 'Seongsu'}</button>
        <button type="button" class="f-chip" data-filter-district="yeouido">${isKo ? '더현대 서울' : 'The Hyundai'}</button>
        <button type="button" class="f-chip" data-filter-district="hannam">${isKo ? '한남 · 압구정' : 'Hannam / Dosan'}</button>
      </div>
      <div class="filter-group" role="group" aria-label="${isKo ? '입장 방식 필터' : 'Entry filter'}">
        <button type="button" class="f-chip is-active" data-filter-booking="all">${isKo ? '입장 전체' : 'All Entry'}</button>
        <button type="button" class="f-chip" data-filter-booking="prebook">${isKo ? '사전예약' : 'Pre-Book'}</button>
        <button type="button" class="f-chip" data-filter-booking="walkin">${isKo ? '현장대기' : 'Walk-In'}</button>
        <button type="button" class="f-chip" data-filter-booking="free">${isKo ? '무료상시' : 'Free Always'}</button>
      </div>
      <span class="cat-tag" style="margin-left:auto;">${isKo ? '표시 ' : 'Showing '}<strong data-popup-count>${items.length}</strong>${isKo ? '곳' : ' hubs'}</span>
    </div>
    <div class="data-table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>${isKo ? '팝업 허브 · 위치' : 'Pop-Up Hub & Subway Exit'}</th>
            <th>${isKo ? '구역' : 'Area'}</th>
            <th>${isKo ? '입장 방식' : 'Entry'}</th>
            <th>${isKo ? '교체 주기 · 공략 팁' : 'Rotation & Local Hack'}</th>
          </tr>
        </thead>
        <tbody>
          ${items
            .map(
              (it) => `<tr data-popup-row data-district="${it.district}" data-booking="${it.booking}">
            <td><strong>${esc(it.name)}</strong><span class="sub-note">${esc(it.sub)}</span></td>
            <td style="white-space:nowrap;">${esc(it.districtLabel)}</td>
            <td><span class="status-tag ${it.booking === 'prebook' ? 'status-tag--olive' : 'status-tag--ink'}">${esc(it.bookingLabel)}</span></td>
            <td><strong>${esc(it.timing)}</strong><span class="sub-note">${esc(it.tip)}</span></td>
          </tr>`,
            )
            .join('')}
        </tbody>
      </table>
    </div>`;
}

const PAGES = [
  /* ======================= 1. KO HUB ======================= */
  {
    lang: 'ko',
    isHub: true,
    navKey: 'hub',
    route: 'howto',
    koRoute: 'howto',
    enRoute: 'seoul',
    title: '하우투 · 서울 로컬 가이드 — 20대 핫플 · 팝업 일정 · 2030 커플 데이트 코스 | 후르츠 바스켓',
    description:
      '20대 한국 여자들이 실제로 놀러 가는 한강·성수·홍대/연남 루틴, 성수·더현대 팝업스토어 일정 공략, 2030 커플 데이트 코스 시간표와 실시간 예산 계산기를 정리한 실용 하우투 허브입니다.',
    bodyHtml: `
      <section>
        <div class="ht-kicker"><span class="kicker-dot"></span>FRUITS BASKET · HOW-TO &amp; SEOUL LOCAL</div>
        <h1>서울 로컬 하우투 · 팝업 · 데이트 코스</h1>
        <p class="ht-lead">광고성 추천 대신 2030 한국인들이 실제로 움직이는 동선, 한강 배달존, 성수·더현대 팝업 웨이팅 규칙, 커플 데이트 실비 시간표를 한곳에 정리했습니다.</p>
      </section>

      <div class="sec-head" style="margin-top:8px;">
        <span class="sec-num">01</span>
        <h2 class="sec-title">지금 많이 찾는 서울 하우투 4선</h2>
      </div>

      <div class="hub-grid">
        <a class="hub-card" href="/howto/20s-seoul-hotspots/">
          <div class="hub-card-top">
            <span class="olive-tag">20대 로컬 루틴</span>
            <span class="cat-tag">한강 · 성수 · 홍대/연남</span>
          </div>
          <h3 class="hub-card-title">20대 한국 여자들이 실제로 놀러 가는 서울 코스 TOP 3</h3>
          <p class="hub-card-desc">여의도·뚝섬 한강 피크닉부터 성수동 연무장길 평일 공략, 홍대·연남동 경의선숲길 야간 루틴까지 실제 동선과 1인당 예산을 정리했습니다.</p>
          <div class="hub-card-foot"><span>예산 1/N 계산기 포함 · 5분 읽기</span><span class="hub-card-arrow">가이드 보기 →</span></div>
        </a>

        <a class="hub-card" href="/howto/seoul-popups/">
          <div class="hub-card-top">
            <span class="olive-tag">팝업 일정 · 웨이팅</span>
            <span class="cat-tag">성수 · 더현대 · 한남</span>
          </div>
          <h3 class="hub-card-title">성수동 · 더현대 서울 · 한남 팝업스토어 일정 &amp; 예약 공략표</h3>
          <p class="hub-card-desc">구역·입장 방식별 필터표로 주간 교체 팝업 허브 7곳을 한눈에 비교하고, 캐치테이블 원격줄서기·네이버 사전예약 성공 타이밍을 정리했습니다.</p>
          <div class="hub-card-foot"><span>실시간 필터표 내장 · 4분 읽기</span><span class="hub-card-arrow">일정표 보기 →</span></div>
        </a>

        <a class="hub-card" href="/howto/couple-date-courses/">
          <div class="hub-card-top">
            <span class="olive-tag">2030 커플 데이트</span>
            <span class="cat-tag">시간표 · 2인 실비</span>
          </div>
          <h3 class="hub-card-title">2030 한국인 커플 서울 데이트 코스 4선 (14:00~21:00 시간표)</h3>
          <p class="hub-card-desc">성수+서울숲, 서촌+을지로, 연남+망원한강, 한남+이태원까지 이동 피로가 적고 실패 없는 4개 반일·종일 코스와 2인 실비 계산기를 담았습니다.</p>
          <div class="hub-card-foot"><span>커플 예산 계산기 포함 · 6분 읽기</span><span class="hub-card-arrow">코스 보기 →</span></div>
        </a>

        <a class="hub-card" href="/howto/hangang-picnic/">
          <div class="hub-card-top">
            <span class="olive-tag">한강 피크닉</span>
            <span class="cat-tag">여의도 · 뚝섬 · 반포</span>
          </div>
          <h3 class="hub-card-title">한강 피크닉 완벽 가이드: 배달존 · 한강라면 · 돗자리 대여 총정리</h3>
          <p class="hub-card-desc">여의도·뚝섬·반포 3대 공원 분위기 비교, 배달앱 주소 찍는 법, 편의점 한강라면 조리 순서, 일몰 골든아워 타임테이블을 한 장에 압축했습니다.</p>
          <div class="hub-card-foot"><span>공원 비교표 · 예산 계산기 · 4분 읽기</span><span class="hub-card-arrow">가이드 보기 →</span></div>
        </a>
      </div>

      <div class="sec-head">
        <span class="sec-num">02</span>
        <h2 class="sec-title">외국인 친구에게 공유하기 좋은 영문 서울 가이드 (EN)</h2>
      </div>
      <div class="hub-grid">
        <a class="hub-card" href="/seoul/where-korean-20s-hang-out/">
          <div class="hub-card-top">
            <span class="olive-tag">ENGLISH GUIDE</span>
            <span class="cat-tag">Global Visitors</span>
          </div>
          <h3 class="hub-card-title">Where Korean Women in Their 20s Actually Hang Out in Seoul</h3>
          <p class="hub-card-desc">Hangang ramen picnics, Seongsu-dong weekday flagships, and Yeonnam-dong evening walks — plus Korean staff phrase cards &amp; Instant Tax Refund calculator.</p>
          <div class="hub-card-foot"><span>Live Tax-Free Calculator · EN</span><span class="hub-card-arrow">Read EN →</span></div>
        </a>
        <a class="hub-card" href="/seoul/korean-couple-date-courses/">
          <div class="hub-card-top">
            <span class="olive-tag">ENGLISH GUIDE</span>
            <span class="cat-tag">Couple Itineraries</span>
          </div>
          <h3 class="hub-card-title">4 Real Korean 20s–30s Couple Date Courses in Seoul</h3>
          <p class="hub-card-desc">Timed 14:00–21:00 local itineraries across Seongsu, Seochon + Euljiro, Yeonnam + Hangang, and Hannam with exact KRW/USD costs.</p>
          <div class="hub-card-foot"><span>Live KRW/USD Split Tool · EN</span><span class="hub-card-arrow">Read EN →</span></div>
        </a>
      </div>
    `,
    faqs: [
      {
        question: '후르츠 바스켓 하우투 가이드는 회원가입이나 결제가 필요한가요?',
        answer: '아니요. 모든 서울 로컬 가이드, 팝업 허브 필터표, 실시간 예산·즉시환급 계산기는 회원가입 없이 100% 무료로 이용할 수 있습니다.',
      },
      {
        question: '영문 버전(Seoul EN)은 어떤 독자를 위한 페이지인가요?',
        answer: '명동 패키지 관광 대신 20~30대 한국인 현지인처럼 한강·성수·홍대·팝업·데이트 코스를 경험하고 싶은 외국인 여행객을 위해 한국어 질문 카드와 즉시환급 계산기를 함께 제공합니다.',
      },
    ],
  },

  /* ======================= 2. KO 20s HOTSPOTS ======================= */
  {
    lang: 'ko',
    navKey: 'hotspots',
    route: 'howto/20s-seoul-hotspots',
    koRoute: 'howto/20s-seoul-hotspots',
    enRoute: 'seoul/where-korean-20s-hang-out',
    crumb: '20대 서울 놀거리',
    kicker: 'SEOUL LOCAL ROUTINE · 20S HOTSPOTS',
    h1: '20대 한국 여자들이 실제로 놀러 가는 서울 코스 TOP 3 (한강 · 성수 · 홍대/연남)',
    lead: '관광지 명동 대신 20대 여성들이 주말·평일 오후에 실제로 약속 잡는 3대 구역(한강·성수동·홍대/연남)의 시간대별 동선, 웨이팅 피하는 요령, 1인당 실비 예산을 정리했습니다.',
    readTime: '5분 읽기',
    title: '20대 여자 서울 놀거리 코스 TOP 3 — 한강 · 성수동 · 홍대/연남 로컬 루틴 | 후르츠 바스켓',
    description:
      '20대 한국 여자들이 실제로 놀러 가는 한강 피크닉(여의도·뚝섬), 성수동 연무장길 팝업·카페, 홍대·연남동 경의선숲길 코스와 1인당 실비 예산 계산기를 정리했습니다.',
    tool: {
      kind: 'split',
      lang: 'ko',
      title: '서울 나들이 1/N 예산 계산기',
      defaultTotal: 84000,
      defaultPeople: 2,
      footnote: '카페(1.4만) + 식사(4.2만) + 소품·네컷사진(2.8만) 기준 2인 평균 8~10만 원 선입니다.',
    },
    toc: [
      { id: 'sec-top3', label: '01 · 20대 실제 약속 성지 TOP 3' },
      { id: 'sec-timing', label: '02 · 요일·시간대별 웨이팅 피하는 공식' },
      { id: 'sec-faq', label: '03 · 자주 묻는 질문' },
    ],
    related: [
      { href: '/howto/hangang-picnic/', kicker: 'HANGANG · 4분', title: '한강 피크닉 완벽 가이드: 배달존·한강라면·돗자리' },
      { href: '/howto/seoul-popups/', kicker: 'POP-UP · 4분', title: '성수·더현대·한남 팝업 일정 & 웨이팅 공략표' },
      { href: '/howto/couple-date-courses/', kicker: 'DATE · 6분', title: '2030 커플 서울 데이트 코스 4선 (시간표)' },
    ],
    faqs: [
      {
        question: '성수동은 주말과 평일 중 언제 가는 게 가장 좋나요?',
        answer: '화~목 오전 11시~오후 2시가 팝업스토어와 디저트 카페 대기가 가장 짧습니다. 주말 방문이라면 오전 10시 30분 성수역 도착 후 캐치테이블 원격줄서기를 켜고 움직이는 편이 안전합니다.',
      },
      {
        question: '한강 피크닉은 여의도, 뚝섬, 반포 중 어디가 20대에게 가장 인기인가요?',
        answer: '접근성과 배달·대여 편의성은 여의나루(여의도), 20대 감성 피크닉과 성수동 연계 동선은 자양역(뚝섬), 해 질 녘 분수 야경은 반포 한강공원이 가장 선호됩니다.',
      },
      {
        question: '홍대와 연남동은 어떻게 동선을 잡으면 좋나요?',
        answer: '홍대입구역 3번 출구로 나와 연트럴파크(경의선숲길) 카페·소품샵을 낮에 둘러본 뒤, 저녁에는 연남동 골목 비스트로 또는 서교동 감성 포차로 이동하는 반일 코스가 가장 흔합니다.',
      },
    ],
    bodyHtml: `
      ${renderTldr('30초 핵심 요약 · 20대 서울 약속 공식', [
        { lead: '오후 1~5시 (성수동):', body: '성수역 3·4번 출구 연무장길 팝업 2곳 + 베이커리 카페 + 서울숲 산책 조합이 가장 많습니다.' },
        { lead: '오후 4~8시 (한강):', body: '여의나루역 2번 출구 또는 자양역(뚝섬)에서 돗자리 대여 → 한강라면 → 치킨 배달존 수령 루틴입니다.' },
        { lead: '오후 5~10시 (홍대·연남):', body: '홍대입구역 3번 출구 경의선숲길 소품샵 → 인생네컷/포토부스 → 연남동 다이닝·와인바로 마무리합니다.' },
      ])}

      <div class="sec-head" id="sec-top3">
        <span class="sec-num">01</span>
        <h2 class="sec-title">20대 한국 여자들이 실제로 놀러 가는 곳 TOP 3</h2>
      </div>
      ${renderRankCards([
        {
          rank: '01',
          tag: 'PEAK TREND',
          area: '성수동 · 서울숲',
          title: '성수 연무장길 플래그십 · 팝업 · 디저트 카페 투어',
          tip: '올리브영 N 성수, 아모레 성수, 무신사 엠프티와 주간 뷰티·패션 팝업을 묶어 돌고, 오후 4시쯤 서울숲 갈비골목/아틀리에길 카페로 빠져 쉬는 동선입니다.',
          facts: ['<strong>출구</strong> 성수역 3·4번', '<strong>추천 시간</strong> 화~목 11:00~16:00', '<strong>1인 예산</strong> ₩35,000~55,000'],
        },
        {
          rank: '02',
          tag: 'LOCAL CLASSIC',
          area: '여의도 · 뚝섬 · 반포',
          title: '한강 피크닉: 편의점 즉석 한강라면 + 배달존 치킨 루틴',
          tip: '지하철 출구 앞 대여소에서 돗자리·미니테이블 세트를 빌린 뒤 편의점 즉석 라면기계로 끓여 먹고, 일몰 1시간 전 배달존에 치킨·떡볶이를 시켜 먹는 가장 한국적인 힐링 코스입니다.',
          facts: ['<strong>출구</strong> 여의나루 2번 · 자양 2번', '<strong>골든아워</strong> 일몰 90분 전', '<strong>1인 예산</strong> ₩18,000~28,000'],
        },
        {
          rank: '03',
          tag: 'NIGHT & INDIE',
          area: '홍대 · 연남동 · 망원',
          title: '홍대입구 3번 출구 경의선숲길 · 소품샵 · 포토부스 · 야간 비스트로',
          tip: '메인 클럽거리보다 연남동 미로길의 문구·향수·빈티지 소품샵과 감성 포토부스(하루필름·포토이즘)를 들른 뒤, 저녁에는 예약제 퓨전 한식·파스타 바로 넘어가는 흐름이 주류입니다.',
          facts: ['<strong>출구</strong> 홍대입구역 3번', '<strong>추천 시간</strong> 15:00~22:00', '<strong>1인 예산</strong> ₩40,000~60,000'],
        },
      ])}

      <div class="sec-head" id="sec-timing">
        <span class="sec-num">02</span>
        <h2 class="sec-title">요일·시간대별 웨이팅 피하는 실전 공식</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>구역</th>
              <th>피해야 할 시간</th>
              <th>현지인 추천 시간</th>
              <th>필수 준비 앱</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>성수동</strong></td>
              <td>토·일 13:00~17:00</td>
              <td>화~목 11:00~14:00</td>
              <td>캐치테이블 · 네이버 지도</td>
            </tr>
            <tr>
              <td><strong>한강공원</strong></td>
              <td>주말 17:30 이후 (명당 마감)</td>
              <td>일몰 90분 전 도착</td>
              <td>배달의민족 · 쿠팡이츠</td>
            </tr>
            <tr>
              <td><strong>홍대 · 연남</strong></td>
              <td>금·토 19:00 무예약 저녁</td>
              <td>14:30 카페 → 18:00 이른 저녁</td>
              <td>캐치테이블 · 카카오맵</td>
            </tr>
          </tbody>
        </table>
      </div>

      ${renderFaqHtml(
        [
          {
            question: '성수동은 주말과 평일 중 언제 가는 게 가장 좋나요?',
            answer: '화~목 오전 11시~오후 2시가 팝업스토어와 디저트 카페 대기가 가장 짧습니다. 주말 방문이라면 오전 10시 30분 성수역 도착 후 캐치테이블 원격줄서기를 켜고 움직이는 편이 안전합니다.',
          },
          {
            question: '한강 피크닉은 여의도, 뚝섬, 반포 중 어디가 20대에게 가장 인기인가요?',
            answer: '접근성과 배달·대여 편의성은 여의나루(여의도), 20대 감성 피크닉과 성수동 연계 동선은 자양역(뚝섬), 해 질 녘 분수 야경은 반포 한강공원이 가장 선호됩니다.',
          },
          {
            question: '홍대와 연남동은 어떻게 동선을 잡으면 좋나요?',
            answer: '홍대입구역 3번 출구로 나와 연트럴파크(경의선숲길) 카페·소품샵을 낮에 둘러본 뒤, 저녁에는 연남동 골목 비스트로 또는 서교동 감성 포차로 이동하는 반일 코스가 가장 흔합니다.',
          },
        ],
        'sec-faq',
        '03',
        '자주 묻는 질문',
      )}
    `,
  },

  /* ======================= 3. KO HANGANG PICNIC ======================= */
  {
    lang: 'ko',
    navKey: 'hangang',
    route: 'howto/hangang-picnic',
    koRoute: 'howto/hangang-picnic',
    enRoute: 'seoul/hangang-picnic-guide',
    crumb: '한강 피크닉 가이드',
    kicker: 'HANGANG PICNIC · LOCAL MANUAL',
    h1: '한강 피크닉 완벽 가이드: 여의도·뚝섬·반포 배달존 · 한강라면 · 돗자리 총정리',
    lead: '처음 가도 헤매지 않도록 3대 한강공원 분위기 비교, 돗자리 대여 시세, 편의점 한강라면 조리법, 배달존 주소 찍는 법까지 한 번에 정리했습니다.',
    readTime: '4분 읽기',
    title: '한강 피크닉 가이드 — 여의도·뚝섬·반포 배달존 · 한강라면 · 돗자리 대여 | 후르츠 바스켓',
    description:
      '여의도·뚝섬·반포 한강공원 피크닉 비교표, 배달존 주문 방법, 편의점 즉석 한강라면 조리 순서, 돗자리·피크닉 세트 대여 시세와 1/N 예산 계산기를 제공합니다.',
    tool: {
      kind: 'split',
      lang: 'ko',
      title: '한강 피크닉 1/N 정산 계산기',
      defaultTotal: 46000,
      defaultPeople: 2,
      footnote: '2인 기준 돗자리 세트 대여(1.2만) + 한강라면 2개(0.9만) + 치킨 배달(2.5만) = 약 4.6만 원.',
    },
    toc: [
      { id: 'sec-parks', label: '01 · 여의도 vs 뚝섬 vs 반포 비교표' },
      { id: 'sec-steps', label: '02 · 한강라면 · 배달존 실전 순서' },
      { id: 'sec-faq', label: '03 · 자주 묻는 질문' },
    ],
    related: [
      { href: '/howto/20s-seoul-hotspots/', kicker: '20S HOTSPOTS · 5분', title: '20대 여자 서울 놀거리 코스 TOP 3 (한강·성수·홍대)' },
      { href: '/howto/couple-date-courses/', kicker: 'DATE · 6분', title: '2030 커플 서울 데이트 코스 4선 (망원한강 포함)' },
      { href: '/howto/seoul-popups/', kicker: 'POP-UP · 4분', title: '성수·더현대·한남 팝업 일정 & 공략표' },
    ],
    faqs: [
      {
        question: '한강 배달존은 배달앱에서 주소를 어떻게 입력하나요?',
        answer: '여의도는 "여의도 한강공원 배달존 1"(또는 2·3), 뚝섬은 "뚝섬 한강공원 배달존"으로 검색해 선택하고, 요청사항에 "도착 5분 전 전화 부탁드려요"를 적으면 픽업 구역에서 바로 받을 수 있습니다.',
      },
      {
        question: '돗자리와 피크닉 세트는 미리 예약해야 하나요?',
        answer: '여의나루역 2번 출구와 자양역(뚝섬) 출구 앞 상가에 당일 현장 대여소가 많습니다. 다만 봄·가을 토요일 오후에는 인기 감성 세트가 빨리 빠져 네이버 예약으로 당일 오전 예약하면 안전합니다.',
      },
      {
        question: '한강 편의점 즉석 라면은 카드 결제가 되나요?',
        answer: '네, 모든 한강공원 편의점에서 카드와 모바일 페이 결제가 가능합니다. 라면과 종이용기·젓가락을 계산한 뒤 야외 즉석 조리기에 바코드를 스캔하거나 번호를 누르면 3~4분 만에 완성됩니다.',
      },
    ],
    bodyHtml: `
      ${renderTldr('30초 핵심 요약 · 실패 없는 한강 피크닉 3단계', [
        { lead: '1단계 대여:', body: '지하철 출구 앞 대여소에서 돗자리 + 미니테이블 + 담요 세트(약 10,000~15,000원, 4시간 기준)를 빌립니다.' },
        { lead: '2단계 한강라면:', body: '강변 편의점에서 봉지라면 + 알루미늄 종이용기 구매 후 야외 즉석 조리기에 올려 끓입니다(약 4,500원).' },
        { lead: '3단계 배달존 픽업:', body: '치킨·떡볶이는 공원 내 공식 "배달존 1·2·3" 번호를 주소로 찍고 기사님 도착 알림에 맞춰 수령합니다.' },
      ])}

      <div class="sec-head" id="sec-parks">
        <span class="sec-num">01</span>
        <h2 class="sec-title">여의도 · 뚝섬 · 반포 한강공원 비교표</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>공원 · 지하철</th>
              <th>분위기 · 추천 조합</th>
              <th>배달·대여 편의</th>
              <th>추천 포인트</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>여의도 한강공원</strong><span class="sub-note">5호선 여의나루역 2·3번 출구</span></td>
              <td>활기찬 정석 피크닉 · 더현대 서울 연계</td>
              <td><span class="status-tag status-tag--olive">최상</span></td>
              <td>배달존 1·2·3 완비, 돗자리 대여점 최다</td>
            </tr>
            <tr>
              <td><strong>뚝섬 한강공원</strong><span class="sub-note">7호선 자양역(구 뚝섬유원지) 2·3번</span></td>
              <td>20대 감성 피크닉 · 성수동/건대 연계</td>
              <td><span class="status-tag status-tag--olive">우수</span></td>
              <td>자벌레 전망·롯데타워 뷰·오리배 체험</td>
            </tr>
            <tr>
              <td><strong>반포 한강공원</strong><span class="sub-note">3·7·9호선 고속터미널역 8-1번</span></td>
              <td>야경·커플 데이트 · 세빛섬 산책</td>
              <td><span class="status-tag status-tag--ink">보통 (도보 12분)</span></td>
              <td>4~10월 달빛무지개분수 야간 가동</td>
            </tr>
            <tr>
              <td><strong>망원 한강공원</strong><span class="sub-note">6호선 망원역 도보 12분</span></td>
              <td>로컬 감성 · 망원시장 닭강정 포장 연계</td>
              <td><span class="status-tag status-tag--ink">시장 포장 추천</span></td>
              <td>여의도보다 한적하고 노을 사진 명소</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-steps">
        <span class="sec-num">02</span>
        <h2 class="sec-title">현지인 한강 피크닉 준비물 &amp; 조리 루틴</h2>
      </div>
      ${renderRankCards([
        {
          rank: '01',
          tag: 'ESSENTIAL',
          area: '체온 · 바람 대비',
          title: '해 지면 강바람이 확 차가워집니다 — 얇은 겉옷·보조배터리 필수',
          tip: '낮 기온이 22°C여도 일몰 직후 한강 변 체감온도는 5°C 이상 내려갑니다. 대여 세트에 무릎담요가 포함됐는지 꼭 확인하고 물티슈·휴지·쓰레기봉투를 챙기세요.',
          facts: ['<strong>대여 보증금</strong> 신분증 또는 1만 원', '<strong>반납 마감</strong> 보통 22:00~23:00'],
        },
        {
          rank: '02',
          tag: 'RAMEN HACK',
          area: '강변 편의점',
          title: '한강라면은 계란 + 슬라이스 치즈를 같이 사야 완성',
          tip: '조리 버튼 누른 뒤 2분쯤 지났을 때 날계란을 톡 깨 넣고 젓지 않고 뚜껑(또는 나무젓가락)으로 눌러 익히면 국물이 탁해지지 않습니다.',
          facts: ['<strong>조리 시간</strong> 3분 30초~4분', '<strong>평균 비용</strong> ₩4,500~5,500'],
        },
        {
          rank: '03',
          tag: 'DELIVERY ZONE',
          area: '배달앱 팁',
          title: '배달은 일몰 1시간 전 미리 주문 — 주말 저녁은 60분 대기',
          tip: '토요일 18:00~19:30은 배달앱 주문이 몰립니다. 자리 잡자마자 치킨·피자를 미리 예약 주문하거나, 지하철역 근처 시장/매장에서 포장해 들어오는 편이 훨씬 빠릅니다.',
          facts: ['<strong>공식 구역</strong> 배달존 표지판 앞 수령', '<strong>분리배출</strong> 클린하우스 분리수거 필수'],
        },
      ])}

      ${renderFaqHtml(
        [
          {
            question: '한강 배달존은 배달앱에서 주소를 어떻게 입력하나요?',
            answer: '여의도는 "여의도 한강공원 배달존 1"(또는 2·3), 뚝섬은 "뚝섬 한강공원 배달존"으로 검색해 선택하고, 요청사항에 "도착 5분 전 전화 부탁드려요"를 적으면 픽업 구역에서 바로 받을 수 있습니다.',
          },
          {
            question: '돗자리와 피크닉 세트는 미리 예약해야 하나요?',
            answer: '여의나루역 2번 출구와 자양역(뚝섬) 출구 앞 상가에 당일 현장 대여소가 많습니다. 다만 봄·가을 토요일 오후에는 인기 감성 세트가 빨리 빠져 네이버 예약으로 당일 오전 예약하면 안전합니다.',
          },
          {
            question: '한강 편의점 즉석 라면은 카드 결제가 되나요?',
            answer: '네, 모든 한강공원 편의점에서 카드와 모바일 페이 결제가 가능합니다. 라면과 종이용기·젓가락을 계산한 뒤 야외 즉석 조리기에 바코드를 스캔하거나 번호를 누르면 3~4분 만에 완성됩니다.',
          },
        ],
        'sec-faq',
        '03',
        '자주 묻는 질문',
      )}
    `,
  },

  /* ======================= 4. KO SEOUL POPUPS ======================= */
  {
    lang: 'ko',
    navKey: 'popups',
    route: 'howto/seoul-popups',
    koRoute: 'howto/seoul-popups',
    enRoute: 'seoul/seoul-popup-stores',
    crumb: '성수·더현대 팝업 일정',
    kicker: 'SEOUL POP-UP SCHEDULE · WAITING HACKS',
    h1: '성수동 · 더현대 서울 · 한남동 팝업스토어 일정 & 웨이팅 공략표',
    lead: '매주 브랜드가 바뀌는 서울 3대 팝업 성지(성수·더현대 서울·한남/도산)의 교체 주기, 지하철 출구, 사전예약·현장대기 방식을 한 표로 필터링하고 웨이팅 실패 없는 동선을 정리했습니다.',
    readTime: '4분 읽기',
    title: '성수동 · 더현대 서울 · 한남 팝업스토어 일정 & 캐치테이블 웨이팅 공략표 | 후르츠 바스켓',
    description:
      '성수 연무장길, 올리브영 N 성수, 더현대 서울 B2 아이코닉존, 한남동 팝업스토어 교체 주기·입장 방식 필터표와 캐치테이블·네이버 예약 성공 요령을 제공합니다.',
    tool: {
      kind: 'split',
      lang: 'ko',
      title: '팝업 투어 예산 · 굿즈 계산기',
      defaultTotal: 68000,
      defaultPeople: 2,
      footnote: '대부분의 팝업스토어는 입장 무료이며, 한정판 굿즈·인근 카페·식사 비용만 예산으로 잡으면 됩니다.',
    },
    toc: [
      { id: 'sec-table', label: '01 · 서울 3대 구역 팝업 허브 필터표' },
      { id: 'sec-reserve', label: '02 · 캐치테이블 · 네이버 예약 성공 루틴' },
      { id: 'sec-faq', label: '03 · 자주 묻는 질문' },
    ],
    related: [
      { href: '/howto/20s-seoul-hotspots/', kicker: '20S HOTSPOTS · 5분', title: '20대 여자 서울 놀거리 코스 TOP 3 (한강·성수·홍대)' },
      { href: '/howto/couple-date-courses/', kicker: 'DATE · 6분', title: '2030 커플 성수동 + 서울숲 데이트 시간표' },
      { href: '/howto/hangang-picnic/', kicker: 'HANGANG · 4분', title: '한강 피크닉 가이드 (더현대·성수 연계)' },
    ],
    faqs: [
      {
        question: '성수동 팝업스토어는 사전예약을 놓치면 아예 못 들어가나요?',
        answer: '아닙니다. 거의 모든 성수동 팝업은 사전예약 인원과 별도로 현장 웨이팅(입구 태블릿 등록 또는 QR 줄서기)을 운영합니다. 평일 오전 11시~오후 1시 사이에 방문하면 10~20분 이내 입장하는 경우가 많습니다.',
      },
      {
        question: '더현대 서울 지하 2층 팝업은 매주 무슨 요일에 바뀌나요?',
        answer: '더현대 서울 B2 아이코닉 팝업존과 대행사장은 보통 매주 목요일 오전 10시 30분에 새 브랜드로 교체되어 다음 주 수요일까지 1~2주 단위로 운영됩니다.',
      },
      {
        question: '이번 주 실시간 진행 중인 개별 팝업 브랜드는 어디서 확인하나요?',
        answer: '팝플리(Popply), 캐치테이블 팝업 탭, 더현대 서울 공식 인스타그램, 네이버 지도에서 "성수 팝업"을 검색하면 당일 오픈 브랜드와 웨이팅 팀 수를 바로 확인할 수 있습니다.',
      },
    ],
    bodyHtml: `
      ${renderTldr('30초 핵심 요약 · 팝업 웨이팅 실패 안 하는 3원칙', [
        { lead: '더현대 서울은 목요일 교체:', body: 'B2 아이코닉존은 매주 목요일 10:30 새 팝업이 열립니다. 인기 캐릭터·패션 팝업은 10:00 이전 현장 웨이팅 등록이 핵심입니다.' },
        { lead: '성수동은 화~목 오전이 정답:', body: '월요일 휴무인 쇼룸(아모레 성수 등)이 많으므로 화~목 11:00~14:00에 연무장길 3~4곳을 한 번에 도는 효율이 가장 높습니다.' },
        { lead: '사전예약 실패해도 현장 입장 가능:', body: '네이버 예약 매진 시 오픈 시간 15분 전 현장 QR 줄서기 + 캐치테이블 원격 웨이팅을 병행하세요.' },
      ])}

      <div class="sec-head" id="sec-table">
        <span class="sec-num">01</span>
        <h2 class="sec-title">서울 3대 구역 팝업스토어 허브 &amp; 입장 방식표</h2>
      </div>
      <p class="prose-p">아래 필터에서 원하는 구역과 입장 방식을 누르면 즉시 추려 볼 수 있습니다. 모든 허브는 상설 운영 또는 주간 로테이션 기준입니다.</p>
      ${renderPopupTable(POPUP_HUBS_KO, 'ko')}

      <div class="sec-head" id="sec-reserve">
        <span class="sec-num">02</span>
        <h2 class="sec-title">예약 · 원격줄서기 3단계 공략 루틴</h2>
      </div>
      ${renderRankCards([
        {
          rank: '01',
          tag: 'D-7 PRE-BOOK',
          area: '네이버 예약 · 카카오',
          title: '대형 뷰티·캐릭터 팝업은 오픈 1주 전 정각 사전예약 체크',
          tip: '브랜드 공식 인스타그램 공지 후 네이버 예약이나 카카오톡 예약하기 링크가 열립니다. 로그인·본인인증 상태를 미리 켜 두고 1분 전 대기하면 성공률이 높습니다.',
          facts: ['<strong>오픈 시각</strong> 보통 낮 12:00 또는 자정 00:00', '<strong>입장료</strong> 95% 무료 (일부 전시 유료)'],
        },
        {
          rank: '02',
          tag: 'SAME-DAY QUEUE',
          area: '캐치테이블 · 태블릿',
          title: '성수동 도착 즉시 첫 번째 팝업 태블릿 등록 → 옆 매장 구경',
          tip: '줄 서서 기다리지 말고 대기 30분 이상 걸리는 1순위 팝업에 전화번호를 먼저 걸어 둔 뒤, 대기 알림이 올 때까지 2분 거리 올리브영 N이나 소품샵을 둘러보는 것이 현지인 루틴입니다.',
          facts: ['<strong>호출 유예</strong> 보통 알림 후 10분 이내 입장', '<strong>주의</strong> 2팀 연속 미입장 시 자동 취소'],
        },
        {
          rank: '03',
          tag: 'GIFT MISSION',
          area: '미션 · 샘플 증정',
          title: '인스타그램 팔로우·스토리 인증만으로 본품급 미니어처 수령',
          tip: '뷰티 팝업은 스탬프 투어(테스트 3곳 + SNS 태그)를 완료하면 트래블 키트나 럭키드로우 코인을 줍니다. 에코백이나 작은 파우치를 챙겨 가면 편합니다.',
          facts: ['<strong>소요 시간</strong> 팝업당 평균 20~35분', '<strong>추천 개수</strong> 반나절 3~4곳'],
        },
      ])}

      ${renderFaqHtml(
        [
          {
            question: '성수동 팝업스토어는 사전예약을 놓치면 아예 못 들어가나요?',
            answer: '아닙니다. 거의 모든 성수동 팝업은 사전예약 인원과 별도로 현장 웨이팅(입구 태블릿 등록 또는 QR 줄서기)을 운영합니다. 평일 오전 11시~오후 1시 사이에 방문하면 10~20분 이내 입장하는 경우가 많습니다.',
          },
          {
            question: '더현대 서울 지하 2층 팝업은 매주 무슨 요일에 바뀌나요?',
            answer: '더현대 서울 B2 아이코닉 팝업존과 대행사장은 보통 매주 목요일 오전 10시 30분에 새 브랜드로 교체되어 다음 주 수요일까지 1~2주 단위로 운영됩니다.',
          },
          {
            question: '이번 주 실시간 진행 중인 개별 팝업 브랜드는 어디서 확인하나요?',
            answer: '팝플리(Popply), 캐치테이블 팝업 탭, 더현대 서울 공식 인스타그램, 네이버 지도에서 "성수 팝업"을 검색하면 당일 오픈 브랜드와 웨이팅 팀 수를 바로 확인할 수 있습니다.',
          },
        ],
        'sec-faq',
        '03',
        '자주 묻는 질문',
      )}
    `,
  },

  /* ======================= 5. KO COUPLE DATE COURSES ======================= */
  {
    lang: 'ko',
    navKey: 'couple',
    route: 'howto/couple-date-courses',
    koRoute: 'howto/couple-date-courses',
    enRoute: 'seoul/korean-couple-date-courses',
    crumb: '2030 커플 데이트 코스',
    kicker: '2030 COUPLE ITINERARY · SEOUL',
    h1: '2030 한국인 커플 서울 데이트 코스 4선 (14:00~21:00 실전 시간표 · 예산)',
    lead: '지하철 갈아타느라 지치지 않고 걸어서 이어지는 2030 한국인 커플 인기 데이트 코스 4개를 시간대별 동선, 2인 실비 예산, 예약 팁과 함께 정리했습니다.',
    readTime: '6분 읽기',
    title: '2030 한국인 커플 서울 데이트 코스 4선 — 성수·서촌·연남·한남 시간표 & 예산 | 후르츠 바스켓',
    description:
      '성수+서울숲, 서촌+을지로, 연남+망원한강, 한남+이태원 2030 한국인 커플 서울 데이트 코스 4선 시간표와 2인 실비·더치페이 예산 계산기를 제공합니다.',
    tool: {
      kind: 'split',
      lang: 'ko',
      title: '커플 데이트 예산 · 1인 부담 계산기',
      defaultTotal: 115000,
      defaultPeople: 2,
      footnote: '2030 서울 주말 반일 데이트(카페 + 전시/팝업 + 저녁 + 바) 2인 평균 실비는 9~13만 원입니다.',
    },
    toc: [
      { id: 'course-1', label: '코스 01 · 성수동 + 서울숲 선셋' },
      { id: 'course-2', label: '코스 02 · 서촌 한옥 + 을지로 힙지로' },
      { id: 'course-3', label: '코스 03 · 연남동 + 망원시장 + 망원한강' },
      { id: 'course-4', label: '코스 04 · 한남동 전시 + 이태원 디너' },
      { id: 'sec-faq', label: '05 · 자주 묻는 질문' },
    ],
    related: [
      { href: '/howto/seoul-popups/', kicker: 'POP-UP · 4분', title: '성수·더현대·한남 팝업 일정 & 공략표' },
      { href: '/howto/hangang-picnic/', kicker: 'HANGANG · 4분', title: '한강 피크닉 가이드 (망원·여의도·반포)' },
      { href: '/howto/20s-seoul-hotspots/', kicker: '20S HOTSPOTS · 5분', title: '20대 여자 서울 놀거리 코스 TOP 3' },
    ],
    faqs: [
      {
        question: '2030 서울 커플 주말 데이트 2인 평균 비용은 어느 정도인가요?',
        answer: '카페(1.5만~2만) + 팝업/전시(0~3만) + 저녁 식사(5만~7만) + 포토부스/간단한 한 잔(2만~3만)을 합치면 2인 기준 보통 9만~13만 원 선입니다. 우측 계산기에서 코스별 예산을 바로 나눠볼 수 있습니다.',
      },
      {
        question: '비 오는 날 실내 위주로 바꾸려면 어느 코스가 가장 좋나요?',
        answer: '코스 04(한남동 리움미술관·쇼룸 실내 위주)나 여의도 더현대 서울 지하 2층 팝업 + IFC몰 영화/식사 동선으로 전환하면 우산 이동을 최소화할 수 있습니다.',
      },
      {
        question: '식당 예약은 얼마나 미리 하는 게 안전한가요?',
        answer: '성수·서촌·한남동 인기 다이닝은 금·토 저녁 기준 1~2주 전 캐치테이블 예약을 권장합니다. 당일 데이트라면 오후 5시 10분~5시 30분 이른 저녁 오픈런으로 워크인 성공률을 높일 수 있습니다.',
      },
    ],
    bodyHtml: `
      ${renderTldr('30초 핵심 요약 · 2030 커플 동선 설계 원칙', [
        { lead: '도보 15분 이내 묶기:', body: '택시·지하철 환승을 1회 이하로 줄여 대화 흐름이 끊기지 않게 설계했습니다.' },
        { lead: '웨이팅 분산:', body: '가장 줄이 긴 저녁 식당은 사전예약 또는 17:30 이른 입장으로 잡고, 카페·산책으로 빈 시간을 채웁니다.' },
        { lead: '분위기 전환:', body: '낮(트렌디한 팝업·전시·소품샵) → 일몰(공원·한강 산책) → 밤(조명 좋은 비스트로·바) 3박자 리듬입니다.' },
      ])}

      <div class="sec-head">
        <span class="sec-num">01</span>
        <h2 class="sec-title">실전 커플 데이트 코스 4선 (14:00 → 21:00)</h2>
      </div>
      ${renderCourses([
        {
          id: 'course-1',
          badge: 'COURSE 01',
          name: '성수 연무장길 팝업 + 서울숲 노을 산책',
          budget: '2인 약 ₩110,000',
          stops: [
            { time: '14:00', stop: '성수역 3·4번 출구 팝업 & 플래그십 2곳', desc: '연무장길 메인 팝업 1곳 웨이팅 등록 후 인근 편집숍·향수 쇼룸 구경.', meta: '입장 무료 · 90분 소요' },
            { time: '15:40', stop: '성수 로스터리 / 베이커리 카페', desc: '대형 창고 개조 카페에서 시그니처 라떼와 디저트로 휴식.', meta: '2인 약 ₩22,000' },
            { time: '17:10', stop: '서울숲 공원 산책 & 아틀리에길', desc: '도보 12분 이동해 해 질 녘 잔디밭·메타세쿼이아 길 산책.', meta: '입장 무료 · 골든아워 사진' },
            { time: '18:40', stop: '서울숲역·뚝섬역 인근 퓨전 한식 / 와인바', desc: '캐치테이블 사전예약 식당에서 저녁 식사 후 인생네컷으로 마무리.', meta: '2인 약 ₩88,000 (식사+포토)' },
          ],
        },
        {
          id: 'course-2',
          badge: 'COURSE 02',
          name: '서촌 한옥 골목 + 을지로(힙지로) 야간 포차',
          budget: '2인 약 ₩98,000',
          stops: [
            { time: '14:30', stop: '경복궁역 2번 출구 서촌 독립서점 · 소품샵', desc: '통인동·누하동 골목의 조용한 서점과 소규모 갤러리 산책.', meta: '2인 약 ₩15,000 (소품/전시)' },
            { time: '16:10', stop: '서촌 한옥 찻집 / 필터커피 바', desc: '중정이 보이는 한옥 카페에서 여유롭게 대화.', meta: '2인 약 ₩18,000' },
            { time: '18:00', stop: '을지로 3가 이동 (지하철 3호선 3정거장)', desc: '간판 없는 골목 노포 또는 캐주얼 이자카야에서 저녁 식사.', meta: '2인 약 ₩45,000' },
            { time: '20:00', stop: '을지로 LP바 / 와인바 2차', desc: '레트로 조명과 바이닐 음악이 흐르는 2층·3층 숨은 바에서 1잔.', meta: '2인 약 ₩20,000~30,000' },
          ],
        },
        {
          id: 'course-3',
          badge: 'COURSE 03',
          name: '연남동 카페 + 망원시장 포장 + 망원한강 야경',
          budget: '2인 약 ₩76,000',
          stops: [
            { time: '14:00', stop: '홍대입구 3번 출구 경의선숲길 & 소품샵', desc: '연남동 골목 소품샵 구경 후 감성 포토부스 촬영.', meta: '2인 약 ₩14,000' },
            { time: '15:40', stop: '연남·망원 사이 조용한 디저트 카페', desc: '망원동 쪽으로 천천히 걸어가며 케이크·커피 타임.', meta: '2인 약 ₩18,000' },
            { time: '17:15', stop: '망원시장 먹거리 테이크아웃', desc: '닭강정·고로케·과일컵 등 한강 피크닉용 안주 포장.', meta: '2인 약 ₩24,000' },
            { time: '18:00', stop: '망원한강공원 일몰 & 한강라면', desc: '도보 10분 이동해 강변 노을 감상 + 편의점 즉석 라면 마무리.', meta: '2인 약 ₩20,000 (대여+라면)' },
          ],
        },
        {
          id: 'course-4',
          badge: 'COURSE 04',
          name: '한남동 미술관·향수 쇼룸 + 이태원·한강진 디너',
          budget: '2인 약 ₩138,000',
          stops: [
            { time: '14:00', stop: '한강진역 리움미술관 상설전(사전예약 무료)', desc: '건축미가 돋보이는 로비와 고미술·현대미술 관람.', meta: '상설전 무료 · 90분 소요' },
            { time: '15:45', stop: '이태원로 54길 쇼룸 & 에스프레소 바', desc: '향수·패션 플래그십 시향 후 테라스 카페에서 짧은 휴식.', meta: '2인 약 ₩18,000' },
            { time: '18:00', stop: '한남동 파스타 / 우드파이어 그릴 디너', desc: '기념일에도 어울리는 예약제 다이닝 레스토랑 저녁.', meta: '2인 약 ₩95,000' },
            { time: '20:15', stop: '이태원·해방촌 남산뷰 칵테일 바', desc: '남산타워 야경이 보이는 루프톱 또는 바에서 하루 마무리.', meta: '2인 약 ₩25,000~35,000' },
          ],
        },
      ])}

      ${renderFaqHtml(
        [
          {
            question: '2030 서울 커플 주말 데이트 2인 평균 비용은 어느 정도인가요?',
            answer: '카페(1.5만~2만) + 팝업/전시(0~3만) + 저녁 식사(5만~7만) + 포토부스/간단한 한 잔(2만~3만)을 합치면 2인 기준 보통 9만~13만 원 선입니다. 우측 계산기에서 코스별 예산을 바로 나눠볼 수 있습니다.',
          },
          {
            question: '비 오는 날 실내 위주로 바꾸려면 어느 코스가 가장 좋나요?',
            answer: '코스 04(한남동 리움미술관·쇼룸 실내 위주)나 여의도 더현대 서울 지하 2층 팝업 + IFC몰 영화/식사 동선으로 전환하면 우산 이동을 최소화할 수 있습니다.',
          },
          {
            question: '식당 예약은 얼마나 미리 하는 게 안전한가요?',
            answer: '성수·서촌·한남동 인기 다이닝은 금·토 저녁 기준 1~2주 전 캐치테이블 예약을 권장합니다. 당일 데이트라면 오후 5시 10분~5시 30분 이른 저녁 오픈런으로 워크인 성공률을 높일 수 있습니다.',
          },
        ],
        'sec-faq',
        '02',
        '자주 묻는 질문',
      )}
    `,
  },

  /* ======================= 6. EN HUB ======================= */
  {
    lang: 'en',
    isHub: true,
    navKey: 'hub',
    route: 'seoul',
    koRoute: 'howto',
    enRoute: 'seoul',
    title: 'Seoul Like a Real Korean Local — Hangang, Seongsu, Pop-Ups & Couple Dates | Fruits Basket',
    description:
      'Skip tourist traps in Myeongdong. Real local Seoul routines used by 20s–30s Koreans: Hangang ramen picnics, Seongsu pop-up calendars, Hongdae/Yeonnam nights, and couple date itineraries with live KRW calculators.',
    bodyHtml: `
      <section>
        <div class="ht-kicker"><span class="kicker-dot"></span>FRUITS BASKET / SEOUL LOCAL DESK</div>
        <h1>How to Do Seoul Like a Real Korean Local</h1>
        <p class="ht-lead">Skip generic tourist brochures. Practical, timed local playbooks covering where Korean women in their 20s actually hang out, weekly Seongsu &amp; The Hyundai pop-up hubs, and real 20s–30s couple date routes — paired with Korean staff phrase cards and live KRW tools.</p>
      </section>

      <div class="sec-head" style="margin-top:8px;">
        <span class="sec-num">01</span>
        <h2 class="sec-title">Essential Seoul Local Playbooks</h2>
      </div>

      <div class="hub-grid">
        <a class="hub-card" href="/seoul/where-korean-20s-hang-out/">
          <div class="hub-card-top">
            <span class="olive-tag">20s Local Routine</span>
            <span class="cat-tag">Hangang · Seongsu · Hongdae</span>
          </div>
          <h3 class="hub-card-title">Where Korean Women in Their 20s Actually Hang Out in Seoul</h3>
          <p class="hub-card-desc">The exact three neighborhoods locals meet every week — Seongsu flagship streets, Hangang ramen picnics, and Yeonnam-dong evening spots — with subway exits and realistic budgets.</p>
          <div class="hub-card-foot"><span>Live Instant Tax Refund Tool · 5 min</span><span class="hub-card-arrow">Read guide →</span></div>
        </a>

        <a class="hub-card" href="/seoul/seoul-popup-stores/">
          <div class="hub-card-top">
            <span class="olive-tag">Pop-Up Calendar</span>
            <span class="cat-tag">Seongsu · The Hyundai · Hannam</span>
          </div>
          <h3 class="hub-card-title">Seoul Pop-Up Store Calendar &amp; Foreigner Waiting Guide</h3>
          <p class="hub-card-desc">Filterable directory of Seoul’s 7 rotating pop-up hubs, Thursday launch cycles at The Hyundai Seoul, and how to walk in without a Korean phone number.</p>
          <div class="hub-card-foot"><span>Interactive Hub Filter · 4 min</span><span class="hub-card-arrow">Open schedule →</span></div>
        </a>

        <a class="hub-card" href="/seoul/korean-couple-date-courses/">
          <div class="hub-card-top">
            <span class="olive-tag">Couple Itineraries</span>
            <span class="cat-tag">14:00 – 21:00 Timed Routes</span>
          </div>
          <h3 class="hub-card-title">4 Real Korean 20s–30s Couple Date Courses in Seoul</h3>
          <p class="hub-card-desc">Zero-stress walkable half-day routes across Seongsu + Seoul Forest, Seochon + Euljiro, Yeonnam + Mangwon Hangang, and Hannam + Itaewon with exact KRW/USD budgets.</p>
          <div class="hub-card-foot"><span>Live KRW/USD Split Tool · 6 min</span><span class="hub-card-arrow">View courses →</span></div>
        </a>

        <a class="hub-card" href="/seoul/hangang-picnic-guide/">
          <div class="hub-card-top">
            <span class="olive-tag">Hangang Picnic</span>
            <span class="cat-tag">Yeouido · Ttukseom · Banpo</span>
          </div>
          <h3 class="hub-card-title">How to Do a Real Hangang River Picnic (Ramen, Delivery &amp; Mats)</h3>
          <p class="hub-card-desc">Compare Yeouido, Ttukseom, Banpo, and Mangwon parks, learn how the outdoor ramen machines work, and use Korean phrase cards to rent a picnic mat effortlessly.</p>
          <div class="hub-card-foot"><span>Korean Staff Cards + Budget Tool · 4 min</span><span class="hub-card-arrow">Read guide →</span></div>
        </a>
      </div>
    `,
    faqs: [
      {
        question: 'Are these Seoul guides written for tourists without a Korean phone number?',
        answer: 'Yes. Every guide notes which pop-ups, cafes, and picnic rentals accept foreign cards and walk-in queues without a Korean mobile number, plus copyable Korean phrase cards to show staff.',
      },
      {
        question: 'Do I need cash for Hangang picnics, Seongsu pop-ups, or Yeonnam cafes?',
        answer: 'Almost all Seoul cafes, convenience stores, and pop-ups accept Visa/Mastercard and Apple Pay. Carry ₩20,000–30,000 cash only for small market stalls (like Mangwon Market) or mat rental deposits.',
      },
    ],
  },

  /* ======================= 7. EN 20s HOTSPOTS ======================= */
  {
    lang: 'en',
    navKey: 'hotspots',
    route: 'seoul/where-korean-20s-hang-out',
    koRoute: 'howto/20s-seoul-hotspots',
    enRoute: 'seoul/where-korean-20s-hang-out',
    crumb: 'Where 20s Koreans Hang Out',
    kicker: 'SEOUL LOCAL ROUTINE · 20S HOTSPOTS',
    h1: 'Where Korean Women in Their 20s Actually Hang Out in Seoul (Hangang · Seongsu · Hongdae)',
    lead: 'Forget crowded souvenir alleys in Myeongdong. Here are the three real neighborhoods Korean women in their 20s meet every week — exact subway exits, best hours to avoid queues, realistic budgets, and Korean phrases to show staff.',
    readTime: '5 min read',
    title: 'Where Korean Women in Their 20s Actually Hang Out in Seoul (Hangang, Seongsu, Hongdae)',
    description:
      'Discover the real Seoul hangout routine of Korean women in their 20s: Seongsu-dong flagships & pop-ups, Hangang River ramen picnics, and Yeonnam-dong evening spots, plus live Instant Tax Refund calculator.',
    tool: {
      kind: 'tax',
      lang: 'en',
    },
    toc: [
      { id: 'sec-top3', label: '01 · The 3 real hangout zones' },
      { id: 'sec-timing', label: '02 · Local timing & crowd chart' },
      { id: 'sec-phrases', label: '03 · Korean cards to show staff' },
      { id: 'sec-faq', label: '04 · Frequently asked questions' },
    ],
    related: [
      { href: '/seoul/hangang-picnic-guide/', kicker: 'HANGANG · 4 MIN', title: 'How to Do a Real Hangang River Picnic (Ramen & Mat Rentals)' },
      { href: '/seoul/seoul-popup-stores/', kicker: 'POP-UPS · 4 MIN', title: 'Seoul Pop-Up Store Calendar & Foreigner Waiting Guide' },
      { href: '/seoul/korean-couple-date-courses/', kicker: 'COUPLE DATES · 6 MIN', title: '4 Real Korean 20s–30s Couple Date Courses in Seoul' },
    ],
    faqs: [
      {
        question: 'Is Seongsu-dong better to visit on weekdays or weekends?',
        answer: 'Tuesday through Thursday between 11:00 AM and 2:00 PM is dramatically calmer for beauty pop-ups and cafes. Avoid Mondays because several flagship spaces (such as Amore Seongsu) close.',
      },
      {
        question: 'Which Hangang River park is best for first-time visitors?',
        answer: 'Yeouido Hangang Park (Yeouinaru Station Exit 2) is the easiest for mat rentals and ramen convenience stores, while Ttukseom (Jayang Station Exit 2) pairs naturally with an afternoon in Seongsu-dong.',
      },
      {
        question: 'Can foreigners claim Instant Tax-Free at Seongsu and Hongdae beauty stores?',
        answer: 'Yes. At Olive Young flagships and major skincare boutiques, spend at least ₩15,000 in one receipt and show your physical passport before paying so the VAT refund is deducted right at the register.',
      },
    ],
    bodyHtml: `
      ${renderTldr('IN 30 SECONDS · THE REAL 20S SEOUL PLAYBOOK', [
        { lead: '11:00–16:00 (Seongsu-dong):', body: 'Exit Seongsu Station 3 or 4 for Yeonmujang-gil beauty flagships, free brand pop-ups, bakery cafes, and Seoul Forest.' },
        { lead: '16:30–20:00 (Hangang River):', body: 'Rent a picnic mat outside Yeouinaru or Jayang Station, cook convenience-store instant ramen, and watch sunset by the river.' },
        { lead: '17:00–22:00 (Hongdae & Yeonnam):', body: 'Skip the loud main strip — take Hongik Univ. Exit 3 for Yeontral Park indie boutiques, 4-cut photo booths, and cozy bistros.' },
      ])}

      <div class="sec-head" id="sec-top3">
        <span class="sec-num">01</span>
        <h2 class="sec-title">The 3 Hangout Zones Locals Actually Choose</h2>
      </div>
      ${renderRankCards([
        {
          rank: '01',
          tag: 'BEAUTY & POP-UPS',
          area: 'Seongsu-dong · Seoul Forest',
          title: 'Seongsu Yeonmujang-gil: Flagships, Pop-Ups & Specialty Coffee',
          tip: 'Often called Seoul’s Brooklyn, this former shoe-factory district is where Korean women in their 20s test K-beauty releases at Olive Young N and Amore Seongsu, browse Musinsa Empty, and unwind in brick-warehouse cafes.',
          facts: ['<strong>Subway</strong> Line 2 Seongsu Exit 3–4', '<strong>Best Window</strong> Tue–Thu 11:00–15:00', '<strong>Spend</strong> ₩35,000–55,000 (~$25–40)'],
        },
        {
          rank: '02',
          tag: 'ICONIC LOCAL RITUAL',
          area: 'Yeouido · Ttukseom · Banpo',
          title: 'Hangang River Picnic: Outdoor Ramen Machines & Sunset Mats',
          tip: 'Pick up a rental picnic mat and mini table outside the subway exit, boil instant ramen in aluminum foil bowls at the riverside convenience store, and stay through sunset.',
          facts: ['<strong>Subway</strong> Yeouinaru Exit 2 / Jayang Exit 2', '<strong>Best Window</strong> 90 min before sunset', '<strong>Spend</strong> ₩18,000–28,000 (~$13–20)'],
        },
        {
          rank: '03',
          tag: 'EVENING & INDIE SHOPS',
          area: 'Hongdae · Yeonnam-dong',
          title: 'Yeontral Park Walk, Indie Select Shops & 4-Cut Photo Booths',
          tip: 'Instead of the noisy Hongdae busking strip, locals stroll Yeonnam-dong’s side alleys for stationery, fragrance, vintage shops, self-photo booths (Life4Cuts / Photoism), and reservation bistros.',
          facts: ['<strong>Subway</strong> Hongik Univ. Station Exit 3', '<strong>Best Window</strong> 15:00–22:00', '<strong>Spend</strong> ₩40,000–60,000 (~$29–43)'],
        },
      ])}

      <div class="sec-head" id="sec-timing">
        <span class="sec-num">02</span>
        <h2 class="sec-title">When to Go (and When to Skip)</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Neighborhood</th>
              <th>Peak Crowds (Avoid)</th>
              <th>Sweet Spot</th>
              <th>Essential Apps</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Seongsu-dong</strong></td>
              <td>Sat–Sun 13:00–17:00</td>
              <td>Tue–Thu 11:00–14:30</td>
              <td>Naver Map · CatchTable Global</td>
            </tr>
            <tr>
              <td><strong>Hangang River</strong></td>
              <td>Sat 17:30+ (prime lawns full)</td>
              <td>Arrive 90 min pre-sunset</td>
              <td>Naver Map · Papago</td>
            </tr>
            <tr>
              <td><strong>Yeonnam / Hongdae</strong></td>
              <td>Fri–Sat 19:00 walk-in dinner</td>
              <td>14:30 cafe → 17:30 early dinner</td>
              <td>CatchTable Global · Kakao T</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-phrases">
        <span class="sec-num">03</span>
        <h2 class="sec-title">Show These Korean Cards to Staff</h2>
      </div>
      ${renderPhrases(
        [
          {
            label: 'At Olive Young / Beauty Stores',
            kr: '혹시 이 제품 기획 세트나 1+1 재고 있나요?',
            sub: 'Hoksi i jepum gihwaek seteu-na won-peul-won jaego innayo? — “Do you have the bonus set or 1+1 pack in stock?”',
          },
          {
            label: 'At Checkout (Instant Tax-Free)',
            kr: '여권 여기 있어요. 즉시 환급(택스프리) 해주세요.',
            sub: 'Yeogwon yeogi isseoyo. Jeuksi hwangeup haejuseyo. — “Here is my passport. Please apply instant tax-free.”',
          },
          {
            label: 'At Cafes / Pop-Up Queues Without Korean Phone',
            kr: '한국 번호가 없는데 이메일이나 현장 대기로 등록할 수 있나요?',
            sub: 'Hanguk beonho-ga eomneunde imeil-ina hyeonjang daegiro deungnok hal su innayo? — “I don’t have a Korean phone number; can I register by email or walk-in?”',
          },
        ],
        'en',
      )}

      ${renderFaqHtml(
        [
          {
            question: 'Is Seongsu-dong better to visit on weekdays or weekends?',
            answer: 'Tuesday through Thursday between 11:00 AM and 2:00 PM is dramatically calmer for beauty pop-ups and cafes. Avoid Mondays because several flagship spaces (such as Amore Seongsu) close.',
          },
          {
            question: 'Which Hangang River park is best for first-time visitors?',
            answer: 'Yeouido Hangang Park (Yeouinaru Station Exit 2) is the easiest for mat rentals and ramen convenience stores, while Ttukseom (Jayang Station Exit 2) pairs naturally with an afternoon in Seongsu-dong.',
          },
          {
            question: 'Can foreigners claim Instant Tax-Free at Seongsu and Hongdae beauty stores?',
            answer: 'Yes. At Olive Young flagships and major skincare boutiques, spend at least ₩15,000 in one receipt and show your physical passport before paying so the VAT refund is deducted right at the register.',
          },
        ],
        'sec-faq',
        '04',
        'Frequently Asked Questions',
      )}
    `,
  },

  /* ======================= 8. EN HANGANG PICNIC ======================= */
  {
    lang: 'en',
    navKey: 'hangang',
    route: 'seoul/hangang-picnic-guide',
    koRoute: 'howto/hangang-picnic',
    enRoute: 'seoul/hangang-picnic-guide',
    crumb: 'Hangang Picnic Guide',
    kicker: 'HANGANG RIVER · STEP-BY-STEP',
    h1: 'How to Do a Real Hangang River Picnic (Ramen Machines, Delivery Zones & Mat Rentals)',
    lead: 'Eating convenience-store ramen on a mat by the Han River is one of Seoul’s most beloved local rituals. Compare Yeouido, Ttukseom, Banpo, and Mangwon parks, learn the ramen machine trick, and budget in KRW & USD.',
    readTime: '4 min read',
    title: 'Hangang River Picnic Guide — Ramen Machines, Delivery Zones & Mat Rentals | Fruits Basket',
    description:
      'Step-by-step guide to a real Hangang River picnic in Seoul: Yeouido vs Ttukseom vs Banpo comparison, convenience store ramen machines, mat rentals, Korean phrases, and live budget splitter.',
    tool: {
      kind: 'split',
      lang: 'en',
      title: 'Hangang Picnic Budget Split',
      defaultTotal: 46000,
      defaultPeople: 2,
      footnote: 'Typical 2-person picnic: Mat & table rental (₩12,000) + 2 ramen bowls (₩9,000) + fried chicken (₩25,000) ≈ ₩46,000 ($33).',
    },
    toc: [
      { id: 'sec-parks', label: '01 · Which Hangang park to pick' },
      { id: 'sec-steps', label: '02 · Ramen machine & rental steps' },
      { id: 'sec-phrases', label: '03 · Korean phrases for rental shops' },
      { id: 'sec-faq', label: '04 · Frequently asked questions' },
    ],
    related: [
      { href: '/seoul/where-korean-20s-hang-out/', kicker: '20S HOTSPOTS · 5 MIN', title: 'Where Korean Women in Their 20s Actually Hang Out' },
      { href: '/seoul/korean-couple-date-courses/', kicker: 'COUPLE DATES · 6 MIN', title: '4 Real Korean Couple Date Courses (Includes Mangwon Hangang)' },
      { href: '/seoul/seoul-popup-stores/', kicker: 'POP-UPS · 4 MIN', title: 'Seoul Pop-Up Store Calendar & Waiting Guide' },
    ],
    faqs: [
      {
        question: 'Can tourists without a Korean phone number order fried chicken to Hangang?',
        answer: 'Korean delivery apps usually require a Korean phone number. The easiest foreigner workaround is picking up fried chicken or tteokbokki from a shop right outside Yeouinaru or Mangwon Market before walking into the park, or asking a local mat-rental shop that offers pickup ordering.',
      },
      {
        question: 'How do the Hangang outdoor ramen machines work?',
        answer: 'Buy a packet of instant ramen inside the riverside convenience store (the cashier automatically includes a special foil-lined paper bowl and chopsticks). Outside, empty noodles and seasoning into the bowl, place it on the induction plate, and press Start — hot water dispenses and boils automatically in 3.5 minutes.',
      },
      {
        question: 'What deposit is needed to rent a Hangang picnic mat?',
        answer: 'Rental shops outside Yeouinaru Exit 2 and Jayang Exit 2 typically hold either a photo ID or a refundable ₩10,000 cash deposit until you return the mat and mini table (usually before 10:00 PM).',
      },
    ],
    bodyHtml: `
      ${renderTldr('IN 30 SECONDS · THE 3-STEP HANGANG RITUAL', [
        { lead: 'Step 1 — Rent a mat:', body: 'Grab a mat + low folding table + blanket set right outside Yeouinaru Exit 2 or Jayang Exit 2 (₩10,000–15,000 for 4 hours).' },
        { lead: 'Step 2 — Boil Hangang Ramen:', body: 'Buy ramen + foil bowl at the riverside CU / GS25 / 7-Eleven (₩4,500) and cook it on the outdoor induction machine.' },
        { lead: 'Step 3 — Bring chicken & stay for sunset:', body: 'Pick up crispy Korean fried chicken on your way in (no Korean delivery app needed) and stay 30 minutes past sunset for skyline lights.' },
      ])}

      <div class="sec-head" id="sec-parks">
        <span class="sec-num">01</span>
        <h2 class="sec-title">Yeouido vs. Ttukseom vs. Banpo vs. Mangwon</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Park &amp; Subway Exit</th>
              <th>Vibe &amp; Best Pairing</th>
              <th>Rental Ease</th>
              <th>Highlight</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Yeouido Hangang Park</strong><span class="sub-note">Line 5 Yeouinaru Exit 2–3</span></td>
              <td>Lively classic · Pairs with The Hyundai Seoul</td>
              <td><span class="status-tag status-tag--olive">Easiest</span></td>
              <td>Most mat rental shops &amp; iconic skyline</td>
            </tr>
            <tr>
              <td><strong>Ttukseom Hangang Park</strong><span class="sub-note">Line 7 Jayang Exit 2–3</span></td>
              <td>Young 20s crowd · Pairs with Seongsu-dong</td>
              <td><span class="status-tag status-tag--olive">Very Easy</span></td>
              <td>Lotte World Tower sunset view &amp; swan boats</td>
            </tr>
            <tr>
              <td><strong>Banpo Hangang Park</strong><span class="sub-note">Express Bus Terminal Exit 8-1</span></td>
              <td>Romantic night lights · Couple favorite</td>
              <td><span class="status-tag status-tag--ink">12 min walk</span></td>
              <td>Moonlight Rainbow Fountain (Apr–Oct evenings)</td>
            </tr>
            <tr>
              <td><strong>Mangwon Hangang Park</strong><span class="sub-note">Line 6 Mangwon (12 min walk)</span></td>
              <td>Chill local vibe · Mangwon Market snacks</td>
              <td><span class="status-tag status-tag--ink">Market Takeout</span></td>
              <td>Calmer grass lawns &amp; golden sunset photos</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-steps">
        <span class="sec-num">02</span>
        <h2 class="sec-title">3 Local Tricks First-Timers Miss</h2>
      </div>
      ${renderRankCards([
        {
          rank: '01',
          tag: 'RAMEN UPGRADE',
          area: 'Riverside Convenience Store',
          title: 'Add a raw egg & one slice of cheddar cheese to your Hangang ramen',
          tip: 'Drop the egg in around the 2-minute mark without stirring so the broth stays clean, then lay a slice of cheese on top right as the timer hits zero.',
          facts: ['<strong>Cook Time</strong> 3 min 30 sec', '<strong>Price</strong> ₩4,500–5,500 (~$3.50)'],
        },
        {
          rank: '02',
          tag: 'WIND CHECK',
          area: 'Sunset Prep',
          title: 'River breeze drops 5°C right after sunset — ask for a blanket set',
          tip: 'Even on warm spring or autumn afternoons, riverside wind cools down fast once the sun dips behind the bridges. Pack a light cardigan and wet wipes.',
          facts: ['<strong>Deposit</strong> ₩10,000 cash or ID', '<strong>Return By</strong> ~22:00'],
        },
        {
          rank: '03',
          tag: 'NO KOREAN APP?',
          area: 'Food Hack',
          title: 'Grab fried chicken or market snacks BEFORE entering the park',
          tip: 'Korean delivery apps like Baemin require local ID verification. Skip the hassle by picking up hot chicken near Yeouinaru Station or Mangwon Market on your walk in.',
          facts: ['<strong>Zero Wait</strong> Skip 60-min weekend delivery queues', '<strong>Trash</strong> Sort at park recycling stations'],
        },
      ])}

      <div class="sec-head" id="sec-phrases">
        <span class="sec-num">03</span>
        <h2 class="sec-title">Korean Cards for Rental Shops &amp; Convenience Stores</h2>
      </div>
      ${renderPhrases(
        [
          {
            label: 'At Mat Rental Shop',
            kr: '돗자리랑 작은 테이블 세트 2인용 대여하고 싶어요. 몇 시까지 반납하면 되나요?',
            sub: 'Dotjari-rang jageun teibeul seteu i-inyong daeyeo-hago sipeoyo. Myeot si-kkaji bannap-hamyeon doenayo? — “We’d like to rent a 2-person mat and mini table set. What time is return?”',
          },
          {
            label: 'At Convenience Store Counter',
            kr: '한강 라면 기계에서 끓여 먹을 용기 같이 주세요.',
            sub: 'Hangang ramyeon gigye-eseo kkeuryeo meogeul yonggi gachi juseyo. — “Please include a bowl for the Hangang ramen machine.”',
          },
        ],
        'en',
      )}

      ${renderFaqHtml(
        [
          {
            question: 'Can tourists without a Korean phone number order fried chicken to Hangang?',
            answer: 'Korean delivery apps usually require a Korean phone number. The easiest foreigner workaround is picking up fried chicken or tteokbokki from a shop right outside Yeouinaru or Mangwon Market before walking into the park, or asking a local mat-rental shop that offers pickup ordering.',
          },
          {
            question: 'How do the Hangang outdoor ramen machines work?',
            answer: 'Buy a packet of instant ramen inside the riverside convenience store (the cashier automatically includes a special foil-lined paper bowl and chopsticks). Outside, empty noodles and seasoning into the bowl, place it on the induction plate, and press Start — hot water dispenses and boils automatically in 3.5 minutes.',
          },
          {
            question: 'What deposit is needed to rent a Hangang picnic mat?',
            answer: 'Rental shops outside Yeouinaru Exit 2 and Jayang Exit 2 typically hold either a photo ID or a refundable ₩10,000 cash deposit until you return the mat and mini table (usually before 10:00 PM).',
          },
        ],
        'sec-faq',
        '04',
        'Frequently Asked Questions',
      )}
    `,
  },

  /* ======================= 9. EN SEOUL POPUPS ======================= */
  {
    lang: 'en',
    navKey: 'popups',
    route: 'seoul/seoul-popup-stores',
    koRoute: 'howto/seoul-popups',
    enRoute: 'seoul/seoul-popup-stores',
    crumb: 'Seoul Pop-Up Stores',
    kicker: 'SEOUL POP-UP CALENDAR · WAITING GUIDE',
    h1: 'Seoul Pop-Up Store Calendar & Waiting Guide (Seongsu · The Hyundai Seoul · Hannam)',
    lead: 'Seoul runs more limited-edition beauty, fashion, and character pop-ups every week than almost any city on earth. Filter the 7 main pop-up hubs below, learn the Thursday rotation rule, and get in even without a Korean phone number.',
    readTime: '4 min read',
    title: 'Seoul Pop-Up Store Calendar & Foreigner Waiting Guide (Seongsu · The Hyundai · Hannam)',
    description:
      'Filterable Seoul pop-up hub schedule for Seongsu-dong, The Hyundai Seoul B2, and Hannam-dong, plus CatchTable Global tips, foreigner walk-in workarounds, and Instant Tax Refund calculator.',
    tool: {
      kind: 'tax',
      lang: 'en',
    },
    toc: [
      { id: 'sec-table', label: '01 · Filterable Seoul pop-up hubs' },
      { id: 'sec-hacks', label: '02 · Foreigner entry & queue hacks' },
      { id: 'sec-phrases', label: '03 · Korean queue phrase cards' },
      { id: 'sec-faq', label: '04 · Frequently asked questions' },
    ],
    related: [
      { href: '/seoul/where-korean-20s-hang-out/', kicker: '20S HOTSPOTS · 5 MIN', title: 'Where Korean Women in Their 20s Actually Hang Out' },
      { href: '/seoul/korean-couple-date-courses/', kicker: 'COUPLE DATES · 6 MIN', title: 'Seongsu + Seoul Forest Couple Date Itinerary' },
      { href: '/seoul/hangang-picnic-guide/', kicker: 'HANGANG · 4 MIN', title: 'Hangang River Picnic Guide (Pairs with The Hyundai)' },
    ],
    faqs: [
      {
        question: 'Can foreigners enter Seongsu pop-ups if Naver pre-booking requires Korean ID?',
        answer: 'Yes. Almost all Seongsu pop-ups reserve daily walk-in slots via on-site tablets or QR check-in. Show up between 11:00 AM and 1:00 PM on Tuesday–Thursday and ask staff for email or on-site registration.',
      },
      {
        question: 'When do new pop-up stores open at The Hyundai Seoul?',
        answer: 'The Hyundai Seoul B2 Iconic Pop-Up Zone rotates brands every Thursday at 10:30 AM. Most pop-ups run for 7 to 14 days.',
      },
      {
        question: 'Are Seoul pop-up stores free to enter?',
        answer: 'Over 95% of beauty and fashion pop-ups in Seongsu, The Hyundai, and Hannam are completely free to enter and often give away deluxe skincare miniatures if you complete a quick stamp mission.',
      },
    ],
    bodyHtml: `
      ${renderTldr('IN 30 SECONDS · HOW SEOUL POP-UPS WORK FOR VISITORS', [
        { lead: 'The Hyundai Seoul rotates Thursdays:', body: 'B2 Iconic Zone launches fresh pop-ups every Thursday at 10:30 AM — queue at the basement kiosk before 10:00 AM for mega launches.' },
        { lead: 'Seongsu is walk-in friendly Tue–Thu:', body: 'Skip Mondays (many showrooms close) and walk Yeonmujang-gil between 11:00 AM and 2:00 PM for 10–20 minute lines.' },
        { lead: 'No Korean phone? Ask for email/QR:', body: 'Most Seongsu staff can register foreign visitors with an email address or paper ticket on the spot.' },
      ])}

      <div class="sec-head" id="sec-table">
        <span class="sec-num">01</span>
        <h2 class="sec-title">Seoul’s 7 Rotating Pop-Up Hubs (Filterable)</h2>
      </div>
      <p class="prose-p">Filter by neighborhood or entry method below to plan an efficient 3-to-4 stop route without crisscrossing Seoul.</p>
      ${renderPopupTable(POPUP_HUBS_EN, 'en')}

      <div class="sec-head" id="sec-hacks">
        <span class="sec-num">02</span>
        <h2 class="sec-title">3 Foreigner-Proof Waiting &amp; Freebie Hacks</h2>
      </div>
      ${renderRankCards([
        {
          rank: '01',
          tag: 'CATCHTABLE GLOBAL',
          area: 'App Setup',
          title: 'Install CatchTable Global before landing in Seoul',
          tip: 'Unlike Korean Naver Booking, CatchTable Global lets international visitors join remote queues and reserve trendy cafes/pop-ups using an overseas email address.',
          facts: ['<strong>Best For</strong> Seongsu cafes &amp; major pop-ups', '<strong>Cost</strong> Free app'],
        },
        {
          rank: '02',
          tag: 'QUEUE STACKING',
          area: 'Seongsu Strategy',
          title: 'Register for your #1 pop-up first, then browse nearby shops while waiting',
          tip: 'Never stand idle for 45 minutes. Check in at the door kiosk of your top beauty pop-up, then explore Olive Young N or Musinsa Empty two minutes away until your turn arrives.',
          facts: ['<strong>Grace Window</strong> Usually 10 min after alert', '<strong>Pace</strong> 3–4 pop-ups per afternoon'],
        },
        {
          rank: '03',
          tag: 'FREE MINIATURES',
          area: 'Stamp Missions',
          title: 'Follow + test 3 stations to unlock full travel-size beauty gifts',
          tip: 'Bring a light tote bag — K-beauty pop-ups in Seongsu generously hand out serum minis, sheet masks, and claw-machine prizes just for trying textures.',
          facts: ['<strong>Entry Fee</strong> 95% Free', '<strong>Tax-Free</strong> Available on purchases ₩15,000+'],
        },
      ])}

      <div class="sec-head" id="sec-phrases">
        <span class="sec-num">03</span>
        <h2 class="sec-title">Korean Cards for Pop-Up Staff</h2>
      </div>
      ${renderPhrases(
        [
          {
            label: 'Joining Walk-In Queue Without Korean Phone',
            kr: '안녕하세요, 한국 전화번호가 없는데 현장 대기 등록 도와주실 수 있나요?',
            sub: 'Annyeonghaseyo, hanguk jeonhwabeonho-ga eomneunde hyeonjang daegi deungnok dowajusil su innayo? — “Hi, I don’t have a Korean phone number; could you help me join the walk-in queue?”',
          },
          {
            label: 'Asking Wait Time',
            kr: '지금 현장 대기하면 대략 몇 분 정도 걸릴까요?',
            sub: 'Jigeum hyeonjang daegi-hamyeon daeryak myeot bun jeongdo geollilkkayo? — “Roughly how many minutes is the walk-in wait right now?”',
          },
        ],
        'en',
      )}

      ${renderFaqHtml(
        [
          {
            question: 'Can foreigners enter Seongsu pop-ups if Naver pre-booking requires Korean ID?',
            answer: 'Yes. Almost all Seongsu pop-ups reserve daily walk-in slots via on-site tablets or QR check-in. Show up between 11:00 AM and 1:00 PM on Tuesday–Thursday and ask staff for email or on-site registration.',
          },
          {
            question: 'When do new pop-up stores open at The Hyundai Seoul?',
            answer: 'The Hyundai Seoul B2 Iconic Pop-Up Zone rotates brands every Thursday at 10:30 AM. Most pop-ups run for 7 to 14 days.',
          },
          {
            question: 'Are Seoul pop-up stores free to enter?',
            answer: 'Over 95% of beauty and fashion pop-ups in Seongsu, The Hyundai, and Hannam are completely free to enter and often give away deluxe skincare miniatures if you complete a quick stamp mission.',
          },
        ],
        'sec-faq',
        '04',
        'Frequently Asked Questions',
      )}
    `,
  },

  /* ======================= 10. EN COUPLE DATE COURSES ======================= */
  {
    lang: 'en',
    navKey: 'couple',
    route: 'seoul/korean-couple-date-courses',
    koRoute: 'howto/couple-date-courses',
    enRoute: 'seoul/korean-couple-date-courses',
    crumb: 'Korean Couple Date Courses',
    kicker: '20S–30S SEOUL ITINERARIES · COUPLE DATES',
    h1: '4 Real Korean 20s–30s Couple Date Courses in Seoul (Timed 14:00–21:00 Routes + Costs)',
    lead: 'Korean couples plan dates in seamless walkable arcs: trendy afternoon stop → golden-hour walk → moody dinner & drinks. Follow these 4 authentic routes across Seongsu, Seochon + Euljiro, Yeonnam + Hangang, and Hannam with realistic KRW/USD budgets.',
    readTime: '6 min read',
    title: '4 Real Korean 20s–30s Couple Date Courses in Seoul (Timed Itineraries & Costs)',
    description:
      'Authentic Korean couple date itineraries in Seoul: Seongsu + Seoul Forest, Seochon + Euljiro, Yeonnam + Mangwon Hangang, and Hannam + Itaewon with 14:00–21:00 timelines and live KRW/USD budget splitter.',
    tool: {
      kind: 'split',
      lang: 'en',
      title: 'Couple Date Budget (KRW ↔ USD)',
      defaultTotal: 115000,
      defaultPeople: 2,
      footnote: 'A realistic half-day Seoul date (cafe + gallery/pop-up + dinner + 1 drink) costs ₩90,000–130,000 ($65–95) total for two.',
    },
    toc: [
      { id: 'course-1', label: 'Course 01 · Seongsu + Seoul Forest Sunset' },
      { id: 'course-2', label: 'Course 02 · Seochon Hanok + Euljiro Night' },
      { id: 'course-3', label: 'Course 03 · Yeonnam + Mangwon Hangang' },
      { id: 'course-4', label: 'Course 04 · Hannam Gallery + Itaewon Dinner' },
      { id: 'sec-faq', label: '05 · Frequently asked questions' },
    ],
    related: [
      { href: '/seoul/where-korean-20s-hang-out/', kicker: '20S HOTSPOTS · 5 MIN', title: 'Where Korean Women in Their 20s Actually Hang Out' },
      { href: '/seoul/seoul-popup-stores/', kicker: 'POP-UPS · 4 MIN', title: 'Seoul Pop-Up Store Calendar & Waiting Guide' },
      { href: '/seoul/hangang-picnic-guide/', kicker: 'HANGANG · 4 MIN', title: 'How to Do a Real Hangang River Picnic' },
    ],
    faqs: [
      {
        question: 'How much does a typical Korean couple date in Seoul cost for two?',
        answer: 'Expect ₩90,000–130,000 (roughly $65–95 USD) total for two people covering specialty coffee, free pop-ups or a museum, a sit-down dinner, and a 4-cut photo booth or nightcap.',
      },
      {
        question: 'Which couple route is best if it rains in Seoul?',
        answer: 'Course 04 (Hannam-dong: Leeum Museum + indoor fragrance showrooms + cozy dining) keeps walking minimal and feels upscale even in heavy rain.',
      },
      {
        question: 'Do we need reservations for dinner on Friday or Saturday?',
        answer: 'Yes for popular Seongsu, Seochon, and Hannam bistros. Book 1–2 weeks out on CatchTable Global, or arrive right at 17:15–17:30 for walk-in seating.',
      },
    ],
    bodyHtml: `
      ${renderTldr('IN 30 SECONDS · THE KOREAN COUPLE DATE FORMULA', [
        { lead: 'Walkable clusters only:', body: 'Every stop sits within a 10–15 minute walk so you spend the afternoon exploring, not transferring subways.' },
        { lead: '3-act pacing:', body: 'Daylight aesthetic spot (pop-up/gallery/cafe) → Sunset stroll (park/river) → Warm-lit bistro or vinyl bar.' },
        { lead: '4-cut photo souvenir:', body: 'Almost every Korean date ends with a ₩4,000–5,000 self-photo strip at Life4Cuts or Photoism.' },
      ])}

      <div class="sec-head">
        <span class="sec-num">01</span>
        <h2 class="sec-title">4 Authentic Seoul Couple Date Itineraries</h2>
      </div>
      ${renderCourses([
        {
          id: 'course-1',
          badge: 'COURSE 01',
          name: 'Seongsu Pop-Ups + Seoul Forest Golden Hour',
          budget: '₩110,000 / couple (~$80)',
          stops: [
            { time: '14:00', stop: 'Seongsu Station Exit 3–4 Flagships & Pop-Ups', desc: 'Check in at one Yeonmujang-gil beauty or fashion pop-up and explore concept select shops.', meta: 'Free entry · 90 min' },
            { time: '15:40', stop: 'Brick-Warehouse Roastery & Bakery Cafe', desc: 'Share seasonal pastries and signature iced lattes in an architectural cafe.', meta: '₩22,000 for two' },
            { time: '17:10', stop: 'Seoul Forest Park Sunset Stroll', desc: 'Walk 12 minutes west to catch golden hour along tree-lined paths and deer enclosures.', meta: 'Free · Golden hour photos' },
            { time: '18:40', stop: 'Seoul Forest Bistro Dinner + 4-Cut Photo Booth', desc: 'Modern Korean fusion or wine bistro dinner, finished with a ₩5,000 photo strip.', meta: '₩88,000 for two' },
          ],
        },
        {
          id: 'course-2',
          badge: 'COURSE 02',
          name: 'Seochon Hanok Alleys + Euljiro (“Hipjiro”) Night',
          budget: '₩98,000 / couple (~$71)',
          stops: [
            { time: '14:30', stop: 'Gyeongbokgung Exit 2: Seochon Bookshops & Galleries', desc: 'Wander quiet traditional-meets-modern alleys packed with indie bookstores and ceramic studios.', meta: '₩15,000 optional' },
            { time: '16:10', stop: 'Hanok Courtyard Tea House / Pour-Over Bar', desc: 'Unwind in a renovated wooden courtyard cafe with traditional tea or filter coffee.', meta: '₩18,000 for two' },
            { time: '18:00', stop: 'Euljiro 3-ga (3 stops on Line 3) Alley Dinner', desc: 'Retro industrial printing alleys that turn into Seoul’s coolest neon dining strip after dark.', meta: '₩45,000 for two' },
            { time: '20:00', stop: 'Hidden 2nd-Floor Vinyl / Wine Bar', desc: 'End the night with one cocktail or glass of wine over analog LP records.', meta: '₩20,000–30,000 for two' },
          ],
        },
        {
          id: 'course-3',
          badge: 'COURSE 03',
          name: 'Yeonnam-dong + Mangwon Market + Hangang Sunset',
          budget: '₩76,000 / couple (~$55)',
          stops: [
            { time: '14:00', stop: 'Hongik Univ. Exit 3: Yeontral Park & Indie Boutiques', desc: 'Browse local stationery, candles, and take a couple strip at a self-photo booth.', meta: '₩14,000 for two' },
            { time: '15:40', stop: 'Quiet Dessert Cafe Toward Mangwon', desc: 'Stroll west away from Hongdae crowds into cozy neighborhood cake shops.', meta: '₩18,000 for two' },
            { time: '17:15', stop: 'Mangwon Traditional Market Takeout Run', desc: 'Pick up crispy glazed chicken (dakgangjeong), croquettes, and fresh fruit cups.', meta: '₩24,000 for two' },
            { time: '18:00', stop: 'Mangwon Hangang Park Sunset & Ramen', desc: 'Walk 10 minutes to the river lawn for sunset views and hot convenience-store ramen.', meta: '₩20,000 (mat + ramen)' },
          ],
        },
        {
          id: 'course-4',
          badge: 'COURSE 04',
          name: 'Hannam-dong Art & Perfume + Itaewon Skyline Dinner',
          budget: '₩138,000 / couple (~$100)',
          stops: [
            { time: '14:00', stop: 'Hangangjin Station: Leeum Museum of Art', desc: 'Stunning architecture and free permanent collection (reserve slot online ahead).', meta: 'Free permanent gallery · 90 min' },
            { time: '15:45', stop: 'Itaewon-ro 54-gil Fragrance Showrooms & Espresso', desc: 'Sample Korean niche perfumes (Nonfiction, Tamburins) and grab a terrace espresso.', meta: '₩18,000 for two' },
            { time: '18:00', stop: 'Hannam-dong Pasta or Wood-Fire Grill Dinner', desc: 'Anniversary-worthy dining in Seoul’s sleekest hillside neighborhood.', meta: '₩95,000 for two' },
            { time: '20:15', stop: 'Haebangchon / Itaewon Namsan Tower View Bar', desc: 'One nightcap overlooking illuminated N Seoul Tower.', meta: '₩25,000–35,000 for two' },
          ],
        },
      ])}

      ${renderFaqHtml(
        [
          {
            question: 'How much does a typical Korean couple date in Seoul cost for two?',
            answer: 'Expect ₩90,000–130,000 (roughly $65–95 USD) total for two people covering specialty coffee, free pop-ups or a museum, a sit-down dinner, and a 4-cut photo booth or nightcap.',
          },
          {
            question: 'Which couple route is best if it rains in Seoul?',
            answer: 'Course 04 (Hannam-dong: Leeum Museum + indoor fragrance showrooms + cozy dining) keeps walking minimal and feels upscale even in heavy rain.',
          },
          {
            question: 'Do we need reservations for dinner on Friday or Saturday?',
            answer: 'Yes for popular Seongsu, Seochon, and Hannam bistros. Book 1–2 weeks out on CatchTable Global, or arrive right at 17:15–17:30 for walk-in seating.',
          },
        ],
        'sec-faq',
        '02',
        'Frequently Asked Questions',
      )}
    `,
  },
];

const routeManifest = [];
for (const page of PAGES) {
  const outDir = path.join(rootDir, page.route);
  fs.mkdirSync(outDir, { recursive: true });
  const html = renderPageHtml(page);
  if (/<img\b/i.test(html)) {
    throw new Error(`Strict text-first guard failed: <img> found in ${page.route}`);
  }
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  routeManifest.push({
    url: `${SITE_ORIGIN}/${page.route}`,
    title: page.title,
    summary: page.description,
    lang: page.lang,
  });
}

fs.writeFileSync(
  path.join(rootDir, 'scripts', 'howto-routes.json'),
  JSON.stringify(routeManifest, null, 2),
  'utf8',
);

console.log(`[PASS] Built ${PAGES.length} text-first v3 How-To & Seoul Local Guide pages (0 <img> tags verified)!`);
