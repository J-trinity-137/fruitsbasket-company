import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  FRUITS_BASKET_ADSENSE_CLIENT,
  FRUITS_BASKET_BUSINESS,
} from '../../app-kit/packages/core/src/businessInfo.ts';
import { injectSeoIntoHtmlTemplate } from '../../app-kit/packages/core/src/seoEngine.ts';
import { renderOliveYoungCatalogHtml } from './oliveyoung-affiliate.mjs';
import {
  SLUG_BY_KO,
  buildHreflangHtml,
  renderLangSwitcherHtml,
} from './global-locales/meta.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const OLIVE_YOUNG_CATALOG = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'oliveyoung-picks.json'), 'utf8'),
);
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

  if (tool.kind === 'size') {
    const isKo = tool.lang === 'ko';
    return `
      <div class="tool-card" data-tool="size">
        <div class="tool-head">
          <span class="tool-title">${isKo ? '한국 의류·신발·반지 사이즈 변환기' : 'Korean Size Converter'}</span>
          <span class="live-pill"><span class="live-dot"></span>LIVE</span>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-kr-cloth">${isKo ? '여성 의류 (한국 사이즈)' : 'Women’s Clothing (KR Size)'}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-kr-cloth" data-size-cloth>
              <option value="44">KR 44 (XXS–XS)</option>
              <option value="55" selected>KR 55 (S · Standard)</option>
              <option value="55.5">KR 55.5 (S–M)</option>
              <option value="66">KR 66 (M)</option>
              <option value="77">KR 77 (L)</option>
              <option value="88">KR 88 (XL)</option>
              <option value="free">KR Free / One Size</option>
            </select>
          </div>
        </div>
        <div class="tool-out">
          <div class="tool-out-lbl">${isKo ? '해외 의류 변환 결과' : 'US / UK / EU Equivalent'}</div>
          <div class="tool-out-row">
            <span class="tool-out-big" style="font-size:20px;" data-size-cloth-out>US 4 · UK 8 · EU 36</span>
          </div>
          <div class="tool-out-sub" data-size-cloth-sub>${isKo ? '가슴 85cm · 허리 66cm · 힙 91cm 기준' : 'Bust 85cm (33.5") · Waist 66cm (26")'}</div>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-kr-shoe">${isKo ? '신발 사이즈 (한국 mm)' : 'Shoes (Korean mm)'}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-kr-shoe" data-size-shoe>
              ${[220, 225, 230, 235, 240, 245, 250, 255, 260, 265, 270, 275, 280, 285, 290]
                .map((mm) => `<option value="${mm}"${mm === 240 ? ' selected' : ''}>${mm} mm</option>`)
                .join('')}
            </select>
          </div>
        </div>
        <div class="tool-out">
          <div class="tool-out-lbl">${isKo ? '신발 변환 결과' : 'Converted Shoe Size'}</div>
          <div class="tool-out-row">
            <span class="tool-out-big" style="font-size:19px;" data-size-shoe-out>US W 7 · US M 6 · EU 38</span>
          </div>
          <div class="tool-out-sub" data-size-shoe-sub>${isKo ? 'UK 5 · 발길이 24.0cm 기준' : 'UK 5 · Foot length 24.0 cm'}</div>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-kr-ring">${isKo ? '반지 호수 (KS 신규격)' : 'Ring Size (Korean KS Standard)'}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-kr-ring" data-size-ring>
              ${[7, 9, 11, 13, 15, 17, 19, 21, 23]
                .map((r) => `<option value="${r}"${r === 11 ? ' selected' : ''}>${isKo ? `KS ${r}호` : `KR ${r}`}</option>`)
                .join('')}
            </select>
          </div>
        </div>
        <div class="tool-foot" data-size-ring-out>${isKo ? 'KS 11호 = 안쪽 둘레 54mm · 미국 US 6.75' : 'KR 11 (KS) = 54mm circumference · US 6.75'}</div>
      </div>`;
  }

  if (tool.kind === 'climate') {
    const isKo = tool.lang === 'ko';
    return `
      <div class="tool-card" data-tool="climate">
        <div class="tool-head">
          <span class="tool-title">${isKo ? '기후동행카드 vs 티머니 손익 계산기' : 'Climate Card vs T-money'}</span>
          <span class="live-pill"><span class="live-dot"></span>LIVE</span>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-cl-days">${isKo ? '단기권 기간 선택' : 'Short-Term Pass Duration'}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-cl-days" data-cl-days>
              <option value="1">${isKo ? '1일권 · 5,000원' : '1-Day Pass · ₩5,000'}</option>
              <option value="2">${isKo ? '2일권 · 8,000원' : '2-Day Pass · ₩8,000'}</option>
              <option value="3" selected>${isKo ? '3일권 · 10,000원' : '3-Day Pass · ₩10,000'}</option>
              <option value="5">${isKo ? '5일권 · 15,000원' : '5-Day Pass · ₩15,000'}</option>
              <option value="7">${isKo ? '7일권 · 20,000원' : '7-Day Pass · ₩20,000'}</option>
            </select>
          </div>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-cl-rides">${isKo ? '하루 평균 지하철·버스 탑승 횟수' : 'Seoul Subway / Bus Rides per Day'}</label>
          <div class="tool-input-row">
            <input id="${prefixId}-cl-rides" type="number" min="1" max="15" value="4" data-cl-rides />
            <span class="tool-unit">${isKo ? '회/일' : 'rides/day'}</span>
          </div>
        </div>
        <label class="tool-check">
          <input type="checkbox" checked data-cl-airport />
          <span>${isKo ? '출국 시 서울→인천공항 하차 포함 (+₩4,750 절감)' : 'Include Seoul → Incheon Airport drop-off (+₩4,750 saved)'}</span>
        </label>
        <label class="tool-check">
          <input type="checkbox" checked data-cl-card />
          <span>${isKo ? '실물 카드 신규 구매비 포함 (+₩3,000)' : 'Include new physical card fee (+₩3,000)'}</span>
        </label>
        <div class="tool-out">
          <div class="tool-out-lbl" data-cl-verdict>${isKo ? '기후동행카드 3일권이 유리해요' : 'Climate Card 3-Day wins'}</div>
          <div class="tool-out-row">
            <span class="tool-out-big" data-cl-diff>+₩10,350</span>
            <span class="cat-tag" data-cl-usd>≈ $7.50</span>
          </div>
          <div class="tool-out-sub" data-cl-sub>${isKo ? '기후동행 ₩13,000 vs 티머니 ₩23,350 (지하철 ₩1,550 기준)' : 'Climate ₩13,000 vs T-money ₩23,350 (₩1,550 base fare)'}</div>
        </div>
        <div class="tool-foot">${isKo ? '2026.9.30부로 30일권 종료 → 장기 거주자는 K-패스(모두의 카드) 이용 · 인천공항 출발 승차는 불가' : 'Note: Valid for drop-off AT Incheon Airport, NOT boarding FROM Incheon Airport. 30-day passes transitioned to K-Pass.'}</div>
      </div>`;
  }

  if (tool.kind === 'airport') {
    const isKo = tool.lang === 'ko';
    return `
      <div class="tool-card" data-tool="airport">
        <div class="tool-head">
          <span class="tool-title">${isKo ? '인천공항 → 서울 교통비 비교기' : 'ICN Airport → Seoul Cost'}</span>
          <span class="live-pill"><span class="live-dot"></span>LIVE</span>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-ap-term">${isKo ? '도착 터미널' : 'Arrival Terminal'}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-ap-term" data-ap-term>
              <option value="t1" selected>${isKo ? '인천공항 제1터미널 (T1)' : 'Incheon Terminal 1 (T1)'}</option>
              <option value="t2">${isKo ? '인천공항 제2터미널 (T2)' : 'Incheon Terminal 2 (T2)'}</option>
            </select>
          </div>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-ap-dest">${isKo ? '서울 목적지' : 'Seoul Destination'}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-ap-dest" data-ap-dest>
              <option value="hongdae">${isKo ? '홍대입구 · 연남 · 신촌' : 'Hongdae · Yeonnam · Sinchon'}</option>
              <option value="seoul" selected>${isKo ? '서울역 · 명동 · 을지로' : 'Seoul Station · Myeongdong'}</option>
              <option value="gangnam">${isKo ? '강남 · 삼성 · 잠실' : 'Gangnam · Samseong · Jamsil'}</option>
            </select>
          </div>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-ap-ppl">${isKo ? '동행 인원 / 시간대' : 'Travelers / Arrival Time'}</label>
          <div class="tool-input-row" style="gap:0;">
            <select id="${prefixId}-ap-ppl" data-ap-ppl style="flex:1;">
              <option value="1">${isKo ? '1명' : '1 person'}</option>
              <option value="2" selected>${isKo ? '2명' : '2 people'}</option>
              <option value="3">${isKo ? '3명' : '3 people'}</option>
              <option value="4">${isKo ? '4명' : '4 people'}</option>
            </select>
            <select aria-label="${isKo ? '시간대 선택' : 'Arrival time'}" data-ap-night style="flex:1;border-left:1px solid var(--line);">
              <option value="day" selected>${isKo ? '주간 (04~22시)' : 'Day (04–22h)'}</option>
              <option value="night">${isKo ? '심야 (22~02시)' : 'Late Night'}</option>
            </select>
          </div>
        </div>
        <div class="tool-out">
          <div class="tool-out-lbl" data-ap-rec-lbl>${isKo ? '인원·목적지 기준 추천' : 'Best Pick for Your Group'}</div>
          <div class="tool-out-row">
            <span class="tool-out-big" style="font-size:20px;" data-ap-rec-title>AREX 일반 · ₩9,500</span>
          </div>
          <div class="tool-out-sub" data-ap-rec-sub>${isKo ? '1인 ₩4,750 · 약 59분 소요' : '₩4,750/person · ~59 min'}</div>
          <div class="tool-cmp-list" data-ap-list></div>
        </div>
        <div class="tool-foot">${isKo ? '2026 공식 운임 기준 · 중형택시 예상액은 영종대교 통행료(₩3,200) 포함 추정치(교통량에 따라 ±15%)' : '2026 official fares. Taxi estimates include ₩3,200 Yeongjong Bridge toll (±15% by traffic).'}</div>
      </div>`;
  }

  if (tool.kind === 'intercity') {
    const isKo = tool.lang === 'ko';
    return `
      <div class="tool-card" data-tool="intercity">
        <div class="tool-head">
          <span class="tool-title">${isKo ? 'KTX · SRT · 고속버스 비교 계산기' : 'KTX vs SRT vs Bus Calculator'}</span>
          <span class="live-pill"><span class="live-dot"></span>LIVE</span>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-ic-city">${isKo ? '목적지 (서울 출발 기준)' : 'Destination (from Seoul)'}</label>
          <div class="tool-input-row">
            <select id="${prefixId}-ic-city" data-ic-city>
              <option value="busan" selected>${isKo ? '부산 (서울역·수서역·서울경부)' : 'Busan (Seoul Stn / Suseo / Bus)'}</option>
              <option value="gangneung">${isKo ? '강릉 (서울역·청량리·경부버스)' : 'Gangneung (East Coast / Beaches)'}</option>
              <option value="gyeongju">${isKo ? '경주 (신경주 KTX/SRT · 시내버스)' : 'Gyeongju (Historical Capital)'}</option>
              <option value="jeonju">${isKo ? '전주 (용산역 KTX · 센트럴시티)' : 'Jeonju (Hanok Village)'}</option>
              <option value="daegu">${isKo ? '대구 (동대구 KTX/SRT · 경부)' : 'Daegu (Dongdaegu)'}</option>
              <option value="yeosu">${isKo ? '여수 (용산역 KTX/SRT · 센트럴)' : 'Yeosu (South Coast)'}</option>
            </select>
          </div>
        </div>
        <div>
          <label class="tool-lbl" for="${prefixId}-ic-ppl">${isKo ? '인원 / 좌석 등급' : 'Travelers / Seat Class'}</label>
          <div class="tool-input-row" style="gap:0;">
            <select id="${prefixId}-ic-ppl" data-ic-ppl style="flex:1;">
              <option value="1" selected>${isKo ? '1명' : '1 person'}</option>
              <option value="2">${isKo ? '2명' : '2 people'}</option>
              <option value="3">${isKo ? '3명' : '3 people'}</option>
              <option value="4">${isKo ? '4명' : '4 people'}</option>
            </select>
            <select aria-label="${isKo ? '좌석 등급' : 'Seat class'}" data-ic-cls style="flex:1;border-left:1px solid var(--line);">
              <option value="std" selected>${isKo ? '일반실 · 우등버스' : 'Standard / Excellent'}</option>
              <option value="first">${isKo ? '특실 · 프리미엄버스' : 'First / Premium Bus'}</option>
            </select>
          </div>
        </div>
        <label class="tool-check">
          <input type="checkbox" checked data-ic-rt />
          <span>${isKo ? '왕복(2배) 기준 총액으로 계산' : 'Calculate Round-Trip (×2) total'}</span>
        </label>
        <div class="tool-out">
          <div class="tool-out-lbl" data-ic-rec-lbl>${isKo ? '가장 빠른 수단 vs 최저가 비교' : 'Fastest vs Cheapest Comparison'}</div>
          <div class="tool-out-row">
            <span class="tool-out-big" style="font-size:20px;" data-ic-rec-title>KTX · ₩108,800</span>
          </div>
          <div class="tool-out-sub" data-ic-rec-sub>${isKo ? '1인 왕복 ₩108,800 · 편도 약 2시간 30분' : '₩108,800 round-trip · ~2h 30m each way'}</div>
          <div class="tool-cmp-list" data-ic-list></div>
        </div>
        <div class="tool-foot">${isKo ? '2026.9 KTX·SRT 통합 운임 인하 반영 추정치 · 예매 시 코레일+ / 티머니GO 실시간 좌석 운임 확인' : 'Reflects Sept 2026 KTX–SRT fare integration. Book via Korail+ (trains) or T-money GO / Kobus (buses).'}</div>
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

  // Korean Clothing / Shoe / Ring Size Converter
  var CLOTH_MAP = {
    '44': { out: 'US 0–2 · UK 4–6 · EU 32–34', ko: '가슴 80cm · 허리 61cm · 힙 86cm (XXS–XS)', en: 'Bust 80cm (31.5") · Waist 61cm (24") · XXS–XS' },
    '55': { out: 'US 4 · UK 8 · EU 36', ko: '가슴 85cm · 허리 66cm · 힙 91cm (표준 S)', en: 'Bust 85cm (33.5") · Waist 66cm (26") · Standard S' },
    '55.5': { out: 'US 4–6 · UK 8–10 · EU 36–38', ko: '가슴 88cm · 허리 69cm · 힙 94cm (여유 S–M)', en: 'Bust 88cm (34.6") · Waist 69cm (27") · Relaxed S–M' },
    '66': { out: 'US 6–8 · UK 10–12 · EU 38–40', ko: '가슴 91cm · 허리 72cm · 힙 97cm (표준 M)', en: 'Bust 91cm (35.8") · Waist 72cm (28.3") · Standard M' },
    '77': { out: 'US 10 · UK 14 · EU 42', ko: '가슴 97cm · 허리 78cm · 힙 102cm (표준 L)', en: 'Bust 97cm (38.2") · Waist 78cm (30.7") · Standard L' },
    '88': { out: 'US 12–14 · UK 16–18 · EU 44–46', ko: '가슴 103cm · 허리 84cm · 힙 108cm (XL)', en: 'Bust 103cm (40.5") · Waist 84cm (33") · Standard XL' },
    'free': { out: 'US 2–6 · UK 6–10 · EU 34–38', ko: '한국 Free(원사이즈)는 보통 55~마른 66 기준 (오버핏 상의는 77까지)', en: 'Korean "Free Size" usually fits US 2–6 (XS–M); oversized knits fit up to US 8–10' }
  };
  var SHOE_MAP = {
    220: { w: '5', m: '4', eu: '35', uk: '3' },
    225: { w: '5.5', m: '4.5', eu: '35.5', uk: '3.5' },
    230: { w: '6', m: '5', eu: '36', uk: '4' },
    235: { w: '6.5', m: '5.5', eu: '37', uk: '4.5' },
    240: { w: '7', m: '6', eu: '38', uk: '5' },
    245: { w: '7.5', m: '6.5', eu: '38.5', uk: '5.5' },
    250: { w: '8', m: '7', eu: '39', uk: '6' },
    255: { w: '8.5', m: '7.5', eu: '40', uk: '6.5' },
    260: { w: '9', m: '8', eu: '41', uk: '7' },
    265: { w: '9.5', m: '8.5', eu: '41.5', uk: '7.5' },
    270: { w: '10', m: '9', eu: '42.5', uk: '8' },
    275: { w: '10.5', m: '9.5', eu: '43', uk: '8.5' },
    280: { w: '11', m: '10', eu: '44', uk: '9' },
    285: { w: '11.5', m: '10.5', eu: '44.5', uk: '9.5' },
    290: { w: '12', m: '11', eu: '45', uk: '10' }
  };
  var RING_MAP = {
    7: { mm: 50, us: '5.25' },
    9: { mm: 52, us: '6' },
    11: { mm: 54, us: '6.75' },
    13: { mm: 56, us: '7.5' },
    15: { mm: 58, us: '8.25' },
    17: { mm: 60, us: '9' },
    19: { mm: 62, us: '9.75' },
    21: { mm: 64, us: '10.5' },
    23: { mm: 66, us: '11.25' }
  };
  document.querySelectorAll('[data-tool="size"]').forEach(function(card){
    var cEl = card.querySelector('[data-size-cloth]');
    var cOut = card.querySelector('[data-size-cloth-out]');
    var cSub = card.querySelector('[data-size-cloth-sub]');
    var sEl = card.querySelector('[data-size-shoe]');
    var sOut = card.querySelector('[data-size-shoe-out]');
    var sSub = card.querySelector('[data-size-shoe-sub]');
    var rEl = card.querySelector('[data-size-ring]');
    var rOut = card.querySelector('[data-size-ring-out]');
    var isKo = document.documentElement.lang === 'ko';
    function updateSize(){
      var c = CLOTH_MAP[cEl.value] || CLOTH_MAP['55'];
      cOut.textContent = c.out;
      cSub.textContent = isKo ? c.ko : c.en;
      var mm = parseInt(sEl.value, 10) || 240;
      var s = SHOE_MAP[mm] || SHOE_MAP[240];
      sOut.textContent = 'US W ' + s.w + ' · US M ' + s.m + ' · EU ' + s.eu;
      sSub.textContent = isKo
        ? ('UK ' + s.uk + ' · 발길이 ' + (mm / 10).toFixed(1) + 'cm 기준')
        : ('UK ' + s.uk + ' · Foot length ' + (mm / 10).toFixed(1) + ' cm');
      var rk = parseInt(rEl.value, 10) || 11;
      var r = RING_MAP[rk] || RING_MAP[11];
      rOut.textContent = isKo
        ? ('KS ' + rk + '호 = 안쪽 둘레 ' + r.mm + 'mm · 미국 US ' + r.us)
        : ('KR ' + rk + ' (KS) = ' + r.mm + 'mm circumference · US ' + r.us);
    }
    cEl.addEventListener('change', updateSize);
    sEl.addEventListener('change', updateSize);
    rEl.addEventListener('change', updateSize);
    updateSize();
  });

  // Seoul Climate Card vs T-money Break-Even Calculator (2026 official fares)
  var CLIMATE_PRICES = { 1: 5000, 2: 8000, 3: 10000, 5: 15000, 7: 20000 };
  document.querySelectorAll('[data-tool="climate"]').forEach(function(card){
    var dEl = card.querySelector('[data-cl-days]');
    var rEl = card.querySelector('[data-cl-rides]');
    var aEl = card.querySelector('[data-cl-airport]');
    var cEl = card.querySelector('[data-cl-card]');
    var vEl = card.querySelector('[data-cl-verdict]');
    var diffEl = card.querySelector('[data-cl-diff]');
    var usdEl = card.querySelector('[data-cl-usd]');
    var subEl = card.querySelector('[data-cl-sub]');
    var isKo = document.documentElement.lang === 'ko';
    function updateClimate(){
      var days = parseInt(dEl.value, 10) || 3;
      var ridesPerDay = Math.max(1, Math.min(15, parseInt(rEl.value, 10) || 4));
      var passPrice = CLIMATE_PRICES[days] || 10000;
      var cardFee = cEl.checked ? 3000 : 0;
      var airportDrop = aEl.checked ? 4750 : 0;
      var climateTotal = passPrice + cardFee;
      var totalRides = days * ridesPerDay;
      var tmoneyTotal = totalRides * 1550 + airportDrop;
      var saved = tmoneyTotal - climateTotal;
      var absSaved = Math.abs(saved);
      if(saved > 0){
        vEl.textContent = isKo ? ('기후동행카드 ' + days + '일권이 유리해요') : ('Climate Card ' + days + '-Day Pass wins');
        diffEl.textContent = '+₩' + fmt(saved);
      } else if(saved < 0){
        vEl.textContent = isKo ? '일반 티머니 결제가 더 저렴해요' : 'Pay-per-ride T-money is cheaper';
        diffEl.textContent = '-₩' + fmt(absSaved);
      } else {
        vEl.textContent = isKo ? '기후동행카드와 티머니 비용 동일' : 'Exact break-even point';
        diffEl.textContent = '₩0';
      }
      usdEl.textContent = (saved >= 0 ? (isKo ? '절약 ≈ $' : 'Save ≈ $') : (isKo ? '차이 ≈ $' : 'Diff ≈ $')) + (absSaved / 1380).toFixed(2);
      subEl.textContent = isKo
        ? ('기후동행 ₩' + fmt(climateTotal) + ' vs 티머니 ₩' + fmt(tmoneyTotal) + ' (총 ' + totalRides + '회' + (airportDrop ? '+공항하차' : '') + ')')
        : ('Climate ₩' + fmt(climateTotal) + ' vs T-money ₩' + fmt(tmoneyTotal) + ' (' + totalRides + ' rides' + (airportDrop ? ' + ICN drop-off' : '') + ')');
    }
    [dEl, rEl, aEl, cEl].forEach(function(el){
      el.addEventListener('change', updateClimate);
      el.addEventListener('input', updateClimate);
    });
    updateClimate();
  });

  // Incheon Airport (T1/T2) -> Seoul Cost & Time Comparison Calculator (2026 official fares)
  var AP_DATA = {
    t1: {
      hongdae: { allStop: 4650, allMin: 52, express: 12550, expMin: 62, expNoteKo: '서울역 환승 필요', expNoteEn: 'Requires transfer at Seoul Stn', limo: 17000, limoMin: 65, taxi: 58000, taxiMin: 55 },
      seoul:   { allStop: 4750, allMin: 59, express: 11000, expMin: 43, expNoteKo: '직통 논스톱', expNoteEn: 'Nonstop to Seoul Stn', limo: 17000, limoMin: 70, taxi: 66000, taxiMin: 60 },
      gangnam: { allStop: 5050, allMin: 82, express: 12550, expMin: 74, expNoteKo: '서울역 환승 필요', expNoteEn: 'Transfer at Seoul Stn', limo: 17000, limoMin: 80, taxi: 78000, taxiMin: 70 }
    },
    t2: {
      hongdae: { allStop: 5250, allMin: 59, express: 12550, expMin: 70, expNoteKo: '서울역 환승 필요', expNoteEn: 'Requires transfer at Seoul Stn', limo: 17000, limoMin: 78, taxi: 64000, taxiMin: 62 },
      seoul:   { allStop: 5350, allMin: 66, express: 11000, expMin: 51, expNoteKo: '직통 논스톱', expNoteEn: 'Nonstop to Seoul Stn', limo: 17000, limoMin: 85, taxi: 72000, taxiMin: 68 },
      gangnam: { allStop: 5650, allMin: 89, express: 12550, expMin: 82, expNoteKo: '서울역 환승 필요', expNoteEn: 'Transfer at Seoul Stn', limo: 17000, limoMin: 95, taxi: 84000, taxiMin: 78 }
    }
  };
  document.querySelectorAll('[data-tool="airport"]').forEach(function(card){
    var tEl = card.querySelector('[data-ap-term]');
    var dEl = card.querySelector('[data-ap-dest]');
    var pEl = card.querySelector('[data-ap-ppl]');
    var nEl = card.querySelector('[data-ap-night]');
    var lblEl = card.querySelector('[data-ap-rec-lbl]');
    var titleEl = card.querySelector('[data-ap-rec-title]');
    var subEl = card.querySelector('[data-ap-rec-sub]');
    var listEl = card.querySelector('[data-ap-list]');
    var isKo = document.documentElement.lang === 'ko';
    function updateAirport(){
      var term = tEl.value === 't2' ? 't2' : 't1';
      var dest = AP_DATA[term][dEl.value] ? dEl.value : 'seoul';
      var ppl = Math.max(1, Math.min(4, parseInt(pEl.value, 10) || 2));
      var isNight = nEl.value === 'night';
      var cfg = AP_DATA[term][dest];
      var toll = 3200;
      var taxiBase = cfg.taxi - toll;
      var taxiTotal = isNight ? (Math.round((taxiBase * 1.3) / 1000) * 1000 + toll) : cfg.taxi;
      var allStopTotal = cfg.allStop * ppl;
      var expressTotal = cfg.express * ppl;
      var limoTotal = cfg.limo * ppl;

      var rows = [
        {
          id: 'allstop',
          name: isKo ? 'AREX 일반열차' : 'AREX All-Stop Train',
          meta: isNight ? (isKo ? '막차 ~23:30 주의 · ' + cfg.allMin + '분' : 'Last train ~23:30 · ' + cfg.allMin + ' min') : (isKo ? '교통카드 · 약 ' + cfg.allMin + '분' : 'T-money · ~' + cfg.allMin + ' min'),
          total: allStopTotal,
          per: cfg.allStop,
          avail: !isNight
        },
        {
          id: 'express',
          name: isKo ? 'AREX 직통열차' : 'AREX Express Train',
          meta: (isKo ? cfg.expNoteKo : cfg.expNoteEn) + ' · ~' + cfg.expMin + (isKo ? '분' : ' min'),
          total: expressTotal,
          per: cfg.express,
          avail: !isNight
        },
        {
          id: 'limo',
          name: isKo ? '공항리무진 버스' : 'Airport Limousine Bus',
          meta: isNight ? (isKo ? '심야 N버스(6000~6002) 확인 · ' + cfg.limoMin + '분' : 'Check N-night bus · ~' + cfg.limoMin + ' min') : (isKo ? '호텔 앞 직행 · 약 ' + cfg.limoMin + '분' : 'Hotel drop-off · ~' + cfg.limoMin + ' min'),
          total: limoTotal,
          per: cfg.limo,
          avail: true
        },
        {
          id: 'taxi',
          name: isKo ? (isNight ? '중형택시 (심야할증)' : '중형택시 (1대)') : (isNight ? 'Standard Taxi (Night)' : 'Standard Taxi (1 car)'),
          meta: (isKo ? '영종대교 ₩3,200 포함 · 약 ' : 'Incl. ₩3,200 toll · ~') + cfg.taxiMin + (isKo ? '분' : ' min'),
          total: taxiTotal,
          per: Math.round(taxiTotal / ppl),
          avail: true
        }
      ];

      var bestId = 'allstop';
      if(isNight){
        bestId = ppl >= 3 ? 'taxi' : 'limo';
      } else if(ppl >= 3 && taxiTotal <= limoTotal + 18000){
        bestId = 'taxi';
      } else if(dest === 'gangnam' && ppl === 1){
        bestId = 'limo';
      } else {
        bestId = 'allstop';
      }
      var best = rows.find(function(r){ return r.id === bestId; }) || rows[0];
      lblEl.textContent = isNight
        ? (isKo ? '심야 도착 추천 (AREX 막차 이후 기준)' : 'Best Late-Night Option')
        : (ppl >= 3 ? (isKo ? ppl + '인 동행 가성비·편의 추천' : 'Best Value for ' + ppl + ' Travelers') : (isKo ? '최저가·효율 추천' : 'Best Value Option'));
      titleEl.textContent = best.name + ' · ₩' + fmt(best.total);
      subEl.textContent = isKo
        ? ('1인당 ₩' + fmt(best.per) + ' (≈ $' + (best.per / 1380).toFixed(1) + ') · ' + best.meta)
        : ('₩' + fmt(best.per) + '/person (≈ $' + (best.per / 1380).toFixed(1) + ') · ' + best.meta);

      listEl.innerHTML = rows.map(function(r){
        return '<div class="tool-cmp-row' + (r.id === bestId ? ' tool-cmp-row--best' : '') + '">'
          + '<div><span class="tool-cmp-name">' + r.name + '</span><span class="tool-cmp-meta">' + r.meta + '</span></div>'
          + '<div class="tool-cmp-val">₩' + fmt(r.total) + '<span class="tool-cmp-meta">' + (isKo ? '1인 ₩' : '₩') + fmt(r.per) + (isKo ? '' : '/ea') + '</span></div>'
          + '</div>';
      }).join('');
    }
    [tEl, dEl, pEl, nEl].forEach(function(el){ el.addEventListener('change', updateAirport); });
    updateAirport();
  });

  // Intercity KTX vs SRT vs Express Bus Calculator (2026 official integrated fares)
  var IC_DATA = {
    busan:     { ktxStd: 54400, ktxFirst: 77000, ktxMin: '2h 30m', ktxMinKo: '2시간 30분', ktxDepKo: '서울역 출발', ktxDepEn: 'Seoul Stn', srtStd: 52600, srtFirst: 76400, srtMin: '2h 25m', srtMinKo: '2시간 25분', busStd: 39000, busFirst: 49000, busMin: '4h 15m', busMinKo: '4시간 15분', busDepKo: '서울경부', busDepEn: 'Express Bus Tml' },
    gangneung: { ktxStd: 27600, ktxFirst: 38600, ktxMin: '2h 00m', ktxMinKo: '2시간', ktxDepKo: '서울역·청량리', ktxDepEn: 'Seoul / Cheongnyangni', srtStd: 0, srtFirst: 0, srtMin: '', srtMinKo: '', busStd: 23000, busFirst: 30000, busMin: '2h 50m', busMinKo: '2시간 50분', busDepKo: '서울경부', busDepEn: 'Express Bus Tml' },
    gyeongju:  { ktxStd: 49300, ktxFirst: 69000, ktxMin: '2h 10m', ktxMinKo: '2시간 10분', ktxDepKo: '서울역→신경주역', ktxDepEn: 'Seoul→Gyeongju Stn', srtStd: 44600, srtFirst: 64700, srtMin: '2h 00m', srtMinKo: '2시간', busStd: 33600, busFirst: 43600, busMin: '3h 30m', busMinKo: '3시간 30분', busDepKo: '시내 직행(경부)', busDepEn: 'Direct to Downtown' },
    jeonju:    { ktxStd: 34400, ktxFirst: 48200, ktxMin: '1h 40m', ktxMinKo: '1시간 40분', ktxDepKo: '용산역 출발', ktxDepEn: 'Yongsan Stn', srtStd: 0, srtFirst: 0, srtMin: '', srtMinKo: '', busStd: 22000, busFirst: 28000, busMin: '2h 50m', busMinKo: '2시간 50분', busDepKo: '센트럴시티', busDepEn: 'Central City' },
    daegu:     { ktxStd: 43500, ktxFirst: 60900, ktxMin: '1h 45m', ktxMinKo: '1시간 45분', ktxDepKo: '서울역→동대구', ktxDepEn: 'Seoul→Dongdaegu', srtStd: 38900, srtFirst: 56400, srtMin: '1h 40m', srtMinKo: '1시간 40분', busStd: 30000, busFirst: 39000, busMin: '3h 30m', busMinKo: '3시간 30분', busDepKo: '서울경부', busDepEn: 'Express Bus Tml' },
    yeosu:     { ktxStd: 47200, ktxFirst: 66000, ktxMin: '2h 50m', ktxMinKo: '2시간 50분', ktxDepKo: '용산역 출발', ktxDepEn: 'Yongsan Stn', srtStd: 41600, srtFirst: 60300, srtMin: '2h 40m', srtMinKo: '2시간 40분', busStd: 32000, busFirst: 42000, busMin: '4h 05m', busMinKo: '4시간 5분', busDepKo: '센트럴시티', busDepEn: 'Central City' }
  };
  document.querySelectorAll('[data-tool="intercity"]').forEach(function(card){
    var cEl = card.querySelector('[data-ic-city]');
    var pEl = card.querySelector('[data-ic-ppl]');
    var clsEl = card.querySelector('[data-ic-cls]');
    var rtEl = card.querySelector('[data-ic-rt]');
    var lblEl = card.querySelector('[data-ic-rec-lbl]');
    var titleEl = card.querySelector('[data-ic-rec-title]');
    var subEl = card.querySelector('[data-ic-rec-sub]');
    var listEl = card.querySelector('[data-ic-list]');
    var isKo = document.documentElement.lang === 'ko';
    function updateIc(){
      var city = IC_DATA[cEl.value] ? cEl.value : 'busan';
      var cfg = IC_DATA[city];
      var ppl = Math.max(1, Math.min(4, parseInt(pEl.value, 10) || 1));
      var isFirst = clsEl.value === 'first';
      var mult = (rtEl.checked ? 2 : 1) * ppl;
      var tripKo = rtEl.checked ? '왕복' : '편도';
      var tripEn = rtEl.checked ? 'round-trip' : 'one-way';

      var rows = [
        {
          id: 'ktx',
          name: isKo ? ('KTX ' + (isFirst ? '특실' : '일반실')) : ('KTX ' + (isFirst ? 'First' : 'Standard')),
          meta: (isKo ? cfg.ktxDepKo + ' · 편도 ' + cfg.ktxMinKo : cfg.ktxDepEn + ' · ' + cfg.ktxMin),
          per: isFirst ? cfg.ktxFirst : cfg.ktxStd,
          total: (isFirst ? cfg.ktxFirst : cfg.ktxStd) * mult
        }
      ];
      if(cfg.srtStd > 0){
        rows.push({
          id: 'srt',
          name: isKo ? ('SRT ' + (isFirst ? '특실' : '일반실')) : ('SRT ' + (isFirst ? 'First' : 'Standard')),
          meta: isKo ? ('수서역(강남) · 편도 ' + cfg.srtMinKo) : ('Suseo (Gangnam) · ' + cfg.srtMin),
          per: isFirst ? cfg.srtFirst : cfg.srtStd,
          total: (isFirst ? cfg.srtFirst : cfg.srtStd) * mult
        });
      }
      rows.push({
        id: 'bus',
        name: isKo ? (isFirst ? '프리미엄 고속버스' : '우등 고속버스') : (isFirst ? 'Premium Bus' : 'Excellent Bus'),
        meta: (isKo ? cfg.busDepKo + ' · 편도 ' + cfg.busMinKo : cfg.busDepEn + ' · ' + cfg.busMin),
        per: isFirst ? cfg.busFirst : cfg.busStd,
        total: (isFirst ? cfg.busFirst : cfg.busStd) * mult
      });

      var best = cfg.srtStd > 0 ? rows[1] : rows[0];
      var busRow = rows[rows.length - 1];
      var saveVsKtx = rows[0].total - busRow.total;
      lblEl.textContent = isKo
        ? ('속도 추천(' + best.name + ') · 버스 선택 시 ₩' + fmt(saveVsKtx) + ' 절약')
        : ('Fastest (' + best.name + ') · Bus saves ₩' + fmt(saveVsKtx));
      titleEl.textContent = best.name + ' · ₩' + fmt(best.total);
      subEl.textContent = isKo
        ? (ppl + '인 ' + tripKo + ' 합계 (≈ $' + (best.total / 1380).toFixed(0) + ') · ' + best.meta)
        : (ppl + ' pax ' + tripEn + ' (≈ $' + (best.total / 1380).toFixed(0) + ') · ' + best.meta);

      listEl.innerHTML = rows.map(function(r){
        return '<div class="tool-cmp-row' + (r.id === best.id ? ' tool-cmp-row--best' : '') + '">'
          + '<div><span class="tool-cmp-name">' + r.name + '</span><span class="tool-cmp-meta">' + r.meta + '</span></div>'
          + '<div class="tool-cmp-val">₩' + fmt(r.total) + '<span class="tool-cmp-meta">' + (isKo ? '1인 편도 ₩' : '₩') + fmt(r.per) + (isKo ? '' : '/way') + '</span></div>'
          + '</div>';
      }).join('');
    }
    [cEl, pEl, clsEl, rtEl].forEach(function(el){ el.addEventListener('change', updateIc); });
    updateIc();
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

  // Olive Young Curated Picks Filter + Live Tax-Free Bag Sync
  document.querySelectorAll('[data-oy-catalog]').forEach(function(catRoot){
    var isKo = document.documentElement.lang === 'ko';
    var cards = Array.from(catRoot.querySelectorAll('[data-oy-card]'));
    var selected = new Map();
    var countEl = catRoot.querySelector('[data-oy-bag-count]');
    var totalEl = catRoot.querySelector('[data-oy-bag-total]');
    var resetBtn = catRoot.querySelector('[data-oy-bag-reset]');

    function syncBag(){
      var sum = 0;
      selected.forEach(function(v){ sum += v; });
      if(countEl) countEl.textContent = String(selected.size);
      if(totalEl) totalEl.textContent = '₩' + fmt(sum);
      if(resetBtn) resetBtn.hidden = selected.size === 0;
      if(sum > 0){
        document.querySelectorAll('[data-tool="tax"] [data-tax-input]').forEach(function(inp){
          inp.value = String(sum);
          inp.dispatchEvent(new Event('input', { bubbles: true }));
        });
      }
    }

    catRoot.querySelectorAll('[data-oy-filter]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var k = btn.getAttribute('data-oy-filter');
        catRoot.querySelectorAll('[data-oy-filter]').forEach(function(b){
          var on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        cards.forEach(function(c){
          var show = k === 'all' || c.getAttribute('data-oy-cat') === k;
          c.style.display = show ? '' : 'none';
        });
      });
    });

    catRoot.querySelectorAll('[data-oy-toggle]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var card = btn.closest('[data-oy-card]');
        var id = btn.getAttribute('data-oy-toggle');
        var price = parseNum(card && card.getAttribute('data-oy-price'));
        if(selected.has(id)){
          selected.delete(id);
          btn.classList.remove('is-picked');
          btn.setAttribute('aria-pressed', 'false');
          btn.textContent = isKo ? '+ 택스프리 장바구니 담기' : '+ Add to Tax-Free Bag';
        } else {
          selected.set(id, price);
          btn.classList.add('is-picked');
          btn.setAttribute('aria-pressed', 'true');
          btn.textContent = isKo ? '✓ 장바구니 담김' : '✓ Added to Bag';
        }
        syncBag();
      });
    });

    if(resetBtn){
      resetBtn.addEventListener('click', function(){
        selected.clear();
        catRoot.querySelectorAll('[data-oy-toggle]').forEach(function(btn){
          btn.classList.remove('is-picked');
          btn.setAttribute('aria-pressed', 'false');
          btn.textContent = isKo ? '+ 택스프리 장바구니 담기' : '+ Add to Tax-Free Bag';
        });
        syncBag();
      });
    }
  });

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
        { href: '/howto/climate-card-calculator/', label: '기후동행카드', key: 'climate' },
        { href: '/howto/incheon-airport-transport/', label: '인천공항 교통', key: 'airport' },
        { href: '/howto/ktx-srt-bus-calculator/', label: 'KTX·고속버스', key: 'intercity' },
        { href: '/howto/seoul-popups/', label: '팝업 일정', key: 'popups' },
        { href: '/howto/oliveyoung-guide/', label: '올리브영', key: 'oliveyoung' },
        { href: '/howto/korea-size-converter/', label: '사이즈 변환', key: 'size' },
        { href: '/howto/20s-seoul-hotspots/', label: '20대 핫플', key: 'hotspots' },
        { href: '/', label: '계산기', key: 'calc' },
      ]
    : [
        { href: '/seoul/', label: 'Seoul Home', key: 'hub' },
        { href: '/seoul/seoul-climate-card-calculator/', label: 'Climate Card', key: 'climate' },
        { href: '/seoul/incheon-airport-to-seoul-calculator/', label: 'ICN Airport', key: 'airport' },
        { href: '/seoul/korea-ktx-srt-bus-calculator/', label: 'KTX & Bus', key: 'intercity' },
        { href: '/seoul/seoul-popup-stores/', label: 'Pop-Ups', key: 'popups' },
        { href: '/seoul/oliveyoung-shopping-guide/', label: 'Olive Young', key: 'oliveyoung' },
        { href: '/seoul/korean-clothing-size-converter/', label: 'Size Chart', key: 'size' },
        { href: '/seoul/where-korean-20s-hang-out/', label: '20s Spots', key: 'hotspots' },
      ];

  const navHtml = navItems
    .map(
      (n) =>
        `<a href="${n.href}"${n.key === cfg.navKey ? ' class="is-active"' : ''}>${esc(n.label)}</a>`,
    )
    .join('\n        ');

  const globalEntry = SLUG_BY_KO.get(cfg.koRoute);
  const globalSlug = globalEntry ? globalEntry.globalSlug : '';
  const hreflangTags = buildHreflangHtml(globalSlug);

  const headerHtml = `
  <a class="skip" href="#main">${isKo ? '본문 바로가기' : 'Skip to content'}</a>
  <header class="ht-hdr">
    <div class="ht-hdr-in">
      <a class="ht-brand" href="${isKo ? '/howto/' : '/en/'}">
        <span class="ht-wordmark">FRUITS BASKET</span>
        <span class="ht-slash">/</span>
        <span class="ht-section">${isKo ? 'HOW-TO' : 'KOREA GUIDE'}</span>
      </a>
      <nav class="ht-nav" aria-label="${isKo ? '하우투 탐색' : 'Guide navigation'}">
        ${navHtml}
      </nav>
      ${renderLangSwitcherHtml(isKo ? 'ko' : 'en', globalSlug)}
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
          <a href="/">${isKo ? '무료 도구 67종' : '67 Free Tools'}</a>
          <a href="/#apps">${isKo ? '모바일 앱 22종' : 'Google Play Apps'}</a>
          <a href="/howto/">${isKo ? '하우투 홈' : 'Korean How-To'}</a>
          <a href="/en/">Global Guides (7 Langs)</a>
          <a href="/privacy">${isKo ? '개인정보처리방침' : 'Privacy Policy'}</a>
          <a href="/terms">${isKo ? '이용약관' : 'Terms'}</a>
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
  <link rel="stylesheet" href="/howto.css?v=20261203v6" />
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
  }).replace('</head>', `${hreflangTags}\n</head>`);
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
        <h2 class="sec-title">서울 로컬 하우투 · 교통 계산기 · 쇼핑 가이드 10선</h2>
      </div>

      <div class="hub-grid">
        <a class="hub-card" href="/howto/ktx-srt-bus-calculator/">
          <div class="hub-card-top">
            <span class="olive-tag">국내 교통 비교기</span>
            <span class="cat-tag">KTX · SRT · 고속버스</span>
          </div>
          <h3 class="hub-card-title">KTX · SRT · 고속버스 서울↔부산·강릉·경주·전주 요금·시간 비교기</h3>
          <p class="hub-card-desc">2026년 9월 KTX·SRT 통합 운임 인하 반영. 목적지·인원·좌석(일반/특실/프리미엄)·왕복 여부만 고르면 기차와 고속버스 총액·소요시간 차이를 즉시 계산합니다.</p>
          <div class="hub-card-foot"><span>실시간 비교 계산기 내장 · 4분 읽기</span><span class="hub-card-arrow">비교기 열기 →</span></div>
        </a>

        <a class="hub-card" href="/howto/climate-card-calculator/">
          <div class="hub-card-top">
            <span class="olive-tag">교통 손익 계산기</span>
            <span class="cat-tag">기후동행 단기권 · K-패스</span>
          </div>
          <h3 class="hub-card-title">서울 기후동행카드 단기권 vs 티머니 손익 계산기 (2026 최신)</h3>
          <p class="hub-card-desc">1·2·3·5·7일권 가격과 서울 지하철 기본요금 1,550원 기준 손익분기 횟수, 출국길 인천공항 무료 하차 트릭, 30일권 종료 후 K-패스 전환 안내를 한 번에 계산합니다.</p>
          <div class="hub-card-foot"><span>실시간 손익 계산기 내장 · 4분 읽기</span><span class="hub-card-arrow">계산기 열기 →</span></div>
        </a>

        <a class="hub-card" href="/howto/incheon-airport-transport/">
          <div class="hub-card-top">
            <span class="olive-tag">공항 교통 비교기</span>
            <span class="cat-tag">AREX · 리무진 · 택시</span>
          </div>
          <h3 class="hub-card-title">인천공항 → 서울역·홍대·강남 교통비 비교 계산기 (T1/T2)</h3>
          <p class="hub-card-desc">터미널(T1/T2)·목적지·동행 인원·심야 시간대만 고르면 AREX 일반/직통, 공항리무진(17,000원), 택시(영종대교 3,200원 포함) 총액과 1인당 비용을 즉시 비교합니다.</p>
          <div class="hub-card-foot"><span>인원별 비교 계산기 내장 · 4분 읽기</span><span class="hub-card-arrow">비교기 열기 →</span></div>
        </a>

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

        <a class="hub-card" href="/howto/oliveyoung-guide/">
          <div class="hub-card-top">
            <span class="olive-tag">K-BEAUTY 쇼핑</span>
            <span class="cat-tag">기획세트 · 올영세일</span>
          </div>
          <h3 class="hub-card-title">올리브영 기획세트 · 1+1 공략 &amp; 즉시환급(Tax-Free) 계산기</h3>
          <p class="hub-card-desc">단품 정가 대신 리필·미니가 붙은 기획세트 고르는 법, 올영세일 주기, 성수 N·강남타운 매장별 차이, 외국인 즉시환급 계산기를 정리했습니다.</p>
          <div class="hub-card-foot"><span>즉시환급 계산기 내장 · 4분 읽기</span><span class="hub-card-arrow">가이드 보기 →</span></div>
        </a>

        <a class="hub-card" href="/howto/head-spa-guide/">
          <div class="hub-card-top">
            <span class="olive-tag">미용 · 헤드스파</span>
            <span class="cat-tag">성수 · 청담 · 홍대</span>
          </div>
          <h3 class="hub-card-title">서울 헤드스파 · K-미용실 예약 &amp; 15단계 코스 시세 가이드</h3>
          <p class="hub-card-desc">비의료 미용업 기준 두피 스케일링·15단계 헤드스파·청담/성수 헤어클리닉 가격 비교, 예약 앱, 시술 전 확인 체크리스트를 정리했습니다.</p>
          <div class="hub-card-foot"><span>예산 계산기 · 비교표 · 4분 읽기</span><span class="hub-card-arrow">가이드 보기 →</span></div>
        </a>

        <a class="hub-card" href="/howto/korea-size-converter/">
          <div class="hub-card-top">
            <span class="olive-tag">실시간 변환기</span>
            <span class="cat-tag">44·55·66 · mm · 반지</span>
          </div>
          <h3 class="hub-card-title">한국 의류(44·55·66·Free) · 신발(mm) · 반지 사이즈 변환기</h3>
          <p class="hub-card-desc">한국 여성 의류(44~88·Free) ↔ US/UK/EU, 신발 mm ↔ US/EU, KS 반지 호수 실시간 변환기와 성수·홍대 옷가게 피팅 에티켓을 담았습니다.</p>
          <div class="hub-card-foot"><span>실시간 변환기 내장 · 3분 읽기</span><span class="hub-card-arrow">변환기 열기 →</span></div>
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
        <h2 class="sec-title">Essential Korea Transit Calculators &amp; Seoul Playbooks (10)</h2>
      </div>

      <div class="hub-grid">
        <a class="hub-card" href="/seoul/korea-ktx-srt-bus-calculator/">
          <div class="hub-card-top">
            <span class="olive-tag">Intercity Calculator</span>
            <span class="cat-tag">KTX · SRT · Express Bus</span>
          </div>
          <h3 class="hub-card-title">Korea KTX vs SRT vs Express Bus Calculator (Seoul to Busan, Gangneung, Gyeongju, Jeonju)</h3>
          <p class="hub-card-desc">Updated with Sept 2026 KTX–SRT fare cuts. Compare exact KRW/USD fares, travel times, departure terminals, and downtown arrival perks across Korea’s top 6 day-trip cities.</p>
          <div class="hub-card-foot"><span>Live Intercity Cost Tool · 4 min</span><span class="hub-card-arrow">Compare now →</span></div>
        </a>

        <a class="hub-card" href="/seoul/seoul-climate-card-calculator/">
          <div class="hub-card-top">
            <span class="olive-tag">Transit Calculator</span>
            <span class="cat-tag">1–7 Day Pass · T-money</span>
          </div>
          <h3 class="hub-card-title">Seoul Climate Card vs T-money Break-Even Calculator (2026 Fares)</h3>
          <p class="hub-card-desc">Check instantly whether a 1, 2, 3, 5, or 7-day Climate Card beats pay-per-ride T-money (₩1,550 base) — including the free Seoul-to-Incheon Airport drop-off trick.</p>
          <div class="hub-card-foot"><span>Live Break-Even Calculator · 4 min</span><span class="hub-card-arrow">Open calculator →</span></div>
        </a>

        <a class="hub-card" href="/seoul/incheon-airport-to-seoul-calculator/">
          <div class="hub-card-top">
            <span class="olive-tag">Airport Calculator</span>
            <span class="cat-tag">AREX · Bus · Taxi</span>
          </div>
          <h3 class="hub-card-title">Incheon Airport (ICN) to Seoul Cost Calculator — AREX vs Bus vs Taxi</h3>
          <p class="hub-card-desc">Pick Terminal 1/2, destination (Hongdae, Myeongdong, Gangnam), group size, and arrival hour to compare total and per-person KRW/USD fares across all 4 routes.</p>
          <div class="hub-card-foot"><span>Live Group Cost Tool · 4 min</span><span class="hub-card-arrow">Compare routes →</span></div>
        </a>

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

        <a class="hub-card" href="/seoul/oliveyoung-shopping-guide/">
          <div class="hub-card-top">
            <span class="olive-tag">K-Beauty</span>
            <span class="cat-tag">1+1 Sets · Tax-Free</span>
          </div>
          <h3 class="hub-card-title">How to Shop at Olive Young Like a Real Korean Local</h3>
          <p class="hub-card-desc">Spot real “기획 (Special Set)” bonus boxes instead of full-price single bottles, choose Olive Young N Seongsu over Myeongdong, and claim instant VAT refunds.</p>
          <div class="hub-card-foot"><span>Live Instant Tax Refund Tool · 4 min</span><span class="hub-card-arrow">Read guide →</span></div>
        </a>

        <a class="hub-card" href="/seoul/korean-head-spa-guide/">
          <div class="hub-card-top">
            <span class="olive-tag">Head Spa &amp; Salon</span>
            <span class="cat-tag">Seongsu · Gangnam · Hongdae</span>
          </div>
          <h3 class="hub-card-title">Korean 15-Step Head Spa &amp; Hair Salon Booking Guide</h3>
          <p class="hub-card-desc">What actually happens in a viral Seoul scalp scaling head spa, realistic KRW/USD prices across neighborhoods, booking without a Korean phone, and salon request cards.</p>
          <div class="hub-card-foot"><span>Price Table + Korean Cards · 4 min</span><span class="hub-card-arrow">Read guide →</span></div>
        </a>

        <a class="hub-card" href="/seoul/korean-clothing-size-converter/">
          <div class="hub-card-top">
            <span class="olive-tag">Live Converter</span>
            <span class="cat-tag">KR 44–88 · mm · Rings</span>
          </div>
          <h3 class="hub-card-title">Korean Clothing (44/55/66/Free), Shoe (mm) &amp; Ring Size Converter</h3>
          <p class="hub-card-desc">Instant interactive converter for Korean women’s sizes, millimeter shoes, and KS ring sizes — plus what “Free Size” really means in Seongsu and Hongdae boutiques.</p>
          <div class="hub-card-foot"><span>Interactive Size Converter · 3 min</span><span class="hub-card-arrow">Open converter →</span></div>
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

  /* ======================= 11. KO OLIVEYOUNG GUIDE ======================= */
  {
    lang: 'ko',
    navKey: 'oliveyoung',
    route: 'howto/oliveyoung-guide',
    koRoute: 'howto/oliveyoung-guide',
    enRoute: 'seoul/oliveyoung-shopping-guide',
    crumb: '올리브영 기획세트 공략',
    kicker: 'K-BEAUTY SHOPPING · OLIVE YOUNG MANUAL',
    h1: '올리브영 기획세트 · 1+1 공략 & 외국인 즉시환급(Tax-Free) 총정리',
    lead: '단품 정가를 그대로 사지 않고 리필·미니가 붙은 “기획세트”를 고르는 법, 올영세일 분기 일정, 성수 N·명동타운 매장별 차이, 즉시환급 계산기까지 한 번에 정리했습니다.',
    readTime: '4분 읽기',
    title: '올리브영 기획세트 · 1+1 공략법 & 즉시환급(Tax-Free) 계산기 | 후르츠 바스켓',
    description:
      '올리브영 단품 대신 1+1·리필 기획세트 고르는 법, 연 4회 올영세일 주기, 성수 N·강남타운·명동타운 매장 비교표, 실시간 즉시환급(Tax-Free) 계산기를 제공합니다.',
    tool: { kind: 'tax', lang: 'ko' },
    toc: [
      { id: 'sec-rules', label: '01 · 한국 로컬이 올리브영에서 덜 쓰는 4가지 공식' },
      { id: 'sec-picks', label: '02 · 현지인 재구매 TOP 6 기획세트 (택스프리 합산)' },
      { id: 'sec-stores', label: '03 · 성수 N · 강남 · 명동 대형 매장 비교표' },
      { id: 'sec-faq', label: '04 · 자주 묻는 질문' },
    ],
    related: [
      { href: '/howto/head-spa-guide/', kicker: 'HEAD SPA · 4분', title: '서울 헤드스파 · K-미용실 예약 & 코스 시세 가이드' },
      { href: '/howto/korea-size-converter/', kicker: 'SIZE TOOL · 3분', title: '한국 의류(44·55·66·Free)·신발·반지 사이즈 변환기' },
      { href: '/howto/seoul-popups/', kicker: 'POP-UP · 4분', title: '성수·더현대·한남 팝업 일정 & 공략표' },
    ],
    faqs: [
      {
        question: '올리브영 기획세트와 일반 단품은 가격 차이가 있나요?',
        answer: '대부분의 올리브영 단독 기획세트는 일반 단품 1개 가격과 동일하거나 오히려 할인된 가격에 리필 파우치·여행용 미니·증정 굿즈가 함께 들어 있습니다.',
      },
      {
        question: '올리브영 정기 빅세일(올영세일)은 보통 언제 열리나요?',
        answer: '통상 3월, 6월, 9월, 12월 초 연 4회 약 7일간 진행되며, 이외에도 매월 말 올영데이(25~27일)와 매일 바뀌는 오늘의 특가(오특)를 활용하면 좋습니다.',
      },
      {
        question: '외국인 친구와 같이 가면 매장 즉시환급 조건이 어떻게 되나요?',
        answer: '단일 영수증 15,000원 이상(1회 100만 원, 1인 총 500만 원 한도) 결제 시 실물 여권을 계산대에 먼저 제시하면 부가세 환급액이 즉시 차감됩니다.',
      },
    ],
    bodyHtml: `
      ${renderTldr('30초 핵심 요약 · 올리브영 현지인 쇼핑 공식', [
        { lead: '단품 대신 “기획” 박스 확인:', body: '같은 브랜드라도 투명 상자나 “어워즈 한정기획 · 1+1 · 리필 증정” 스티커가 붙은 박스가 체감 25~40% 저렴합니다.' },
        { lead: '재고·체험은 성수 N·강남타운:', body: '명동 소형 매장은 인기 토너패드·선크림 기획 재고가 빨리 빠집니다. 체험·재고는 성수 N 또는 강남타운이 유리합니다.' },
        { lead: '올영세일(3·6·9·12월) + 오특:', body: '정기 빅세일 기간 외에도 앱 “오늘의 특가”로 단품 24시간 할인을 먼저 확인하고 매장에 들어가세요.' },
      ])}

      <div class="sec-head" id="sec-rules">
        <span class="sec-num">01</span>
        <h2 class="sec-title">한국 2030이 실제로 쓰는 올리브영 4대 쇼핑 공식</h2>
      </div>
      ${renderRankCards([
        {
          rank: '01',
          tag: 'SPECIAL SET',
          area: '진열대 체크',
          title: '“기획(리필+본품)”과 “더블기획(1+1)” 박스를 먼저 찾기',
          tip: '토너패드·수분크림·선크림·클렌징오일은 본품 단독보다 리필 1팩이나 1+1 듀오 세트가 상시 진열됩니다. 매대에 없어도 직원에게 기획 재고 여부를 물으면 창고에서 꺼내 주는 경우가 많습니다.',
          facts: ['<strong>핵심 키워드</strong> 기획 · 1+1 · 어워즈 한정', '<strong>체감 절약</strong> 25~40%'],
        },
        {
          rank: '02',
          tag: 'TESTER ZONE',
          area: '발색 · 제형',
          title: '립틴트·쿠션은 손등 대신 손목 안쪽 테스트 후 60초 대기',
          tip: '글로우 립틴트는 바른 직후와 1분 뒤 착색 톤이 달라집니다. 매장 조명 아래서 바로 고르지 말고 60초 기다린 뒤 자연광 쪽에서 확인하면 실패가 줄어듭니다.',
          facts: ['<strong>추천 시간</strong> 평일 10:30~13:00', '<strong>테스터</strong> 면봉·화장솜·리무버 구비'],
        },
        {
          rank: '03',
          tag: 'CATEGORY PICKS',
          area: '재구매 4대 품목',
          title: '현지인 재구매 비중이 가장 높은 4대 카테고리',
          tip: '① 진정 토너패드(본품+리필 기획) ② 백탁 없는 수분 선크림(1+1 듀오) ③ 모델링 팩·시트마스크 10매 번들 ④ 워터 글로우 립틴트 순으로 가성비와 만족도가 높습니다.',
          facts: ['<strong>평균 단가</strong> ₩13,000~28,000', '<strong>무게 팁</strong> 팩·리필은 지퍼백 분리 포장'],
        },
        {
          rank: '04',
          tag: 'TAX-FREE',
          area: '외국인 동행 시',
          title: '결제 전 실물 여권 먼저 제시 → 계산대 즉시 부가세 차감',
          tip: '결제가 끝난 뒤에는 즉시환급 소급이 번거롭습니다. 카드를 탭하기 전에 실물 여권(사진/사본 불가)을 먼저 건네면 우측 계산기 금액만큼 바로 빠져 결제됩니다.',
          facts: ['<strong>최소 금액</strong> 영수증당 ₩15,000+', '<strong>1회 한도</strong> ₩1,000,000'],
        },
      ])}

      <div class="sec-head" id="sec-picks">
        <span class="sec-num">02</span>
        <h2 class="sec-title">현지인 재구매 TOP 6 기획세트 · 택스프리 장바구니 합산</h2>
      </div>
      ${renderOliveYoungCatalogHtml(OLIVE_YOUNG_CATALOG, 'ko')}

      <div class="sec-head" id="sec-stores">
        <span class="sec-num">03</span>
        <h2 class="sec-title">서울 주요 올리브영 대형 매장 비교표</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>매장 · 위치</th>
              <th>특징</th>
              <th>추천 목적</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>올리브영 N 성수</strong><span class="sub-note">성수역 4번 출구 바로 앞</span></td>
              <td>1~5층 플래그십 · 피부/두피 진단 · 웰니스·니치향수</td>
              <td>체험형 쇼핑 · 최신 브랜드 큐레이션</td>
            </tr>
            <tr>
              <td><strong>올리브영 강남타운</strong><span class="sub-note">강남역 10번 출구 도보 4분</span></td>
              <td>대형 다층 구조 · 색조 테스터존 넓음</td>
              <td>기획세트 대량 재고 · 평일 쾌적</td>
            </tr>
            <tr>
              <td><strong>올리브영 명동타운</strong><span class="sub-note">명동역 6·8번 출구 도보 5분</span></td>
              <td>외국어 표기 완비 · 즉시환급 전용 라인</td>
              <td>관광 동선 중 빠른 택스프리 결제</td>
            </tr>
          </tbody>
        </table>
      </div>

      ${renderFaqHtml(
        [
          {
            question: '올리브영 기획세트와 일반 단품은 가격 차이가 있나요?',
            answer: '대부분의 올리브영 단독 기획세트는 일반 단품 1개 가격과 동일하거나 오히려 할인된 가격에 리필 파우치·여행용 미니·증정 굿즈가 함께 들어 있습니다.',
          },
          {
            question: '올리브영 정기 빅세일(올영세일)은 보통 언제 열리나요?',
            answer: '통상 3월, 6월, 9월, 12월 초 연 4회 약 7일간 진행되며, 이외에도 매월 말 올영데이(25~27일)와 매일 바뀌는 오늘의 특가(오특)를 활용하면 좋습니다.',
          },
          {
            question: '외국인 친구와 같이 가면 매장 즉시환급 조건이 어떻게 되나요?',
            answer: '단일 영수증 15,000원 이상(1회 100만 원, 1인 총 500만 원 한도) 결제 시 실물 여권을 계산대에 먼저 제시하면 부가세 환급액이 즉시 차감됩니다.',
          },
        ],
        'sec-faq',
        '04',
        '자주 묻는 질문',
      )}
    `,
  },

  /* ======================= 12. EN OLIVEYOUNG GUIDE ======================= */
  {
    lang: 'en',
    navKey: 'oliveyoung',
    route: 'seoul/oliveyoung-shopping-guide',
    koRoute: 'howto/oliveyoung-guide',
    enRoute: 'seoul/oliveyoung-shopping-guide',
    crumb: 'Olive Young Guide',
    kicker: 'SEOUL K-BEAUTY · OLIVE YOUNG PLAYBOOK',
    h1: 'How to Shop at Olive Young Like a Real Korean Local (1+1 Sets & Tax-Free)',
    lead: 'Skip overpriced tourist gift bundles in Myeongdong. Here is the exact system Korean 20s–30s women use to spot “기획 (Special Set)” bonus boxes, choose the right flagship branch, and claim instant VAT refunds at checkout.',
    readTime: '4 min read',
    title: 'How to Shop at Olive Young Like a Korean Local — 1+1 Sets & Instant Tax-Free Calculator',
    description:
      'Local Korean Olive Young shopping guide: spotting Special Set (기획) refill boxes, Olive Young N Seongsu vs Myeongdong comparison, Korean staff phrase cards, and live Instant Tax Refund calculator.',
    tool: { kind: 'tax', lang: 'en' },
    toc: [
      { id: 'sec-rules', label: '01 · 4 rules Korean locals shop by' },
      { id: 'sec-picks', label: '02 · Top 6 Olive Young bestseller sets' },
      { id: 'sec-stores', label: '03 · Best Seoul flagship branches' },
      { id: 'sec-phrases', label: '04 · Korean cards to show staff' },
      { id: 'sec-faq', label: '05 · Frequently asked questions' },
    ],
    related: [
      { href: '/seoul/korean-head-spa-guide/', kicker: 'HEAD SPA · 4 MIN', title: 'Korean 15-Step Head Spa & Hair Salon Booking Guide' },
      { href: '/seoul/korean-clothing-size-converter/', kicker: 'SIZE CONVERTER · 3 MIN', title: 'Korean Clothing (44/55/66/Free), Shoe & Ring Size Converter' },
      { href: '/seoul/seoul-popup-stores/', kicker: 'POP-UPS · 4 MIN', title: 'Seoul Pop-Up Store Calendar & Waiting Guide' },
    ],
    faqs: [
      {
        question: 'What does “기획 (Special Set)” mean on Olive Young boxes?',
        answer: 'It marks an Olive Young-exclusive value box that costs the same (or less) as a single bottle while bundling a full refill pouch, travel mini, or 1+1 twin pack inside.',
      },
      {
        question: 'When are Olive Young’s biggest quarterly sales?',
        answer: 'Major week-long Olive Young Big Sales run four times a year in early March, June, September, and December, alongside daily 24-hour flash deals.',
      },
      {
        question: 'Can I show a photo of my passport for Instant Tax-Free at Olive Young?',
        answer: 'No — Korean customs rules require your physical passport book at the register before you tap your card (minimum ₩15,000 per receipt).',
      },
    ],
    bodyHtml: `
      ${renderTldr('IN 30 SECONDS · HOW LOCALS SHOP OLIVE YOUNG', [
        { lead: 'Never grab solo bottles first:', body: 'Scan shelves for “기획 (Special Set)” or “1+1” boxes — same price as a single item with a refill pouch or twin tube included.' },
        { lead: 'Pick the right flagship:', body: 'Visit Olive Young N Seongsu or Gangnam Town on weekday mornings instead of packed Myeongdong alleys that sell out fast.' },
        { lead: 'Instant Tax-Free at register:', body: 'Spend ₩15,000+ and hand over your physical passport BEFORE paying — use the live tool to check your instant deduction.' },
      ])}

      <div class="sec-head" id="sec-rules">
        <span class="sec-num">01</span>
        <h2 class="sec-title">4 Rules Korean 20s–30s Women Shop By</h2>
      </div>
      ${renderRankCards([
        {
          rank: '01',
          tag: '1+1 & REFILLS',
          area: 'Shelf Hack',
          title: 'Look for “기획 (Special Set)” & “더블기획 (Twin Pack)” boxes',
          tip: 'Calming toner pads, moisturizing sunscreens, and cleansing oils almost always have an Olive Young-exclusive bonus box with a refill pouch or second full-size tube at roughly 25–40% better value per ml.',
          facts: ['<strong>Look For</strong> 기획 · 1+1 · Awards Edition', '<strong>Avg. Savings</strong> 25–40%'],
        },
        {
          rank: '02',
          tag: 'SHADE CHECK',
          area: 'Tester Etiquette',
          title: 'Swatch lip tints on your inner wrist and wait 60 seconds',
          tip: 'Korean glossy water tints oxidize slightly warmer or deeper after a minute. Test on your inner wrist, wait 60 seconds, and step near natural window light before picking your shade.',
          facts: ['<strong>Best Hours</strong> Weekdays 10:30–13:00', '<strong>Free Supplies</strong> Swabs, pads & remover at every aisle'],
        },
        {
          rank: '03',
          tag: 'TOP 4 CATEGORIES',
          area: 'Local Repurchases',
          title: 'The 4 categories that actually beat overseas prices by 30–50%',
          tip: '① Calming toner pad + refill sets (₩22k–26k) ② Zero-white-cast essence SPF50+ twin packs (₩24k–28k) ③ Sheet mask / modeling pack bundles ④ Sheer glow water lip tints (₩12k–15k).',
          facts: ['<strong>Sweet Spot</strong> ₩13,000–28,000 (~$9.50–20)', '<strong>Packing Tip</strong> Remove bulky outer cartons for luggage'],
        },
        {
          rank: '04',
          tag: 'INSTANT VAT REFUND',
          area: 'Checkout Rule',
          title: 'Hand over your physical passport BEFORE tapping your card',
          tip: 'Instant tax-free deducts roughly 5–7% right on the spot for single receipts from ₩15,000 up to ₩1,000,000 (₩5,000,000 per trip). No airport refund queue needed for instant-deducted receipts.',
          facts: ['<strong>Minimum</strong> ₩15,000 / receipt', '<strong>Required</strong> Physical passport (no photos)'],
        },
      ])}

      <div class="sec-head" id="sec-picks">
        <span class="sec-num">02</span>
        <h2 class="sec-title">Top 6 Olive Young Local Bestseller Sets (Tap to Estimate Tax-Free)</h2>
      </div>
      ${renderOliveYoungCatalogHtml(OLIVE_YOUNG_CATALOG, 'en')}

      <div class="sec-head" id="sec-stores">
        <span class="sec-num">03</span>
        <h2 class="sec-title">Best Seoul Olive Young Flagships Compared</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Branch &amp; Subway Exit</th>
              <th>Strength</th>
              <th>Best For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Olive Young N Seongsu</strong><span class="sub-note">Seongsu Station Exit 4</span></td>
              <td>5-floor concept flagship · Skin scan kiosks · Niche scents</td>
              <td>Experiences, newest indie K-beauty &amp; curation</td>
            </tr>
            <tr>
              <td><strong>Olive Young Gangnam Town</strong><span class="sub-note">Gangnam Station Exit 10 (4 min)</span></td>
              <td>Huge multi-floor stock · Wide makeup tester islands</td>
              <td>Deep inventory of 1+1 special sets without tour buses</td>
            </tr>
            <tr>
              <td><strong>Olive Young Myeongdong Town</strong><span class="sub-note">Myeongdong Exit 6 or 8</span></td>
              <td>Multilingual labels · Dedicated tax-free lanes</td>
              <td>Fast last-minute gift run if staying nearby</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-phrases">
        <span class="sec-num">04</span>
        <h2 class="sec-title">Show These Korean Cards to Store Staff</h2>
      </div>
      ${renderPhrases(
        [
          {
            label: 'Asking for Bonus / 1+1 Set Stock',
            kr: '혹시 이 제품 기획 세트나 1+1 재고 있나요?',
            sub: 'Hoksi i jepum gihwaek seteu-na won-peul-won jaego innayo? — “Do you have the bonus set or 1+1 pack in stock?”',
          },
          {
            label: 'Requesting Instant Tax-Free at Register',
            kr: '여권 여기 있어요. 계산할 때 즉시 환급(택스프리) 해주세요.',
            sub: 'Yeogwon yeogi isseoyo. Gyesan-hal ttae jeuksi hwangeup haejuseyo. — “Here is my passport. Please apply instant tax-free at checkout.”',
          },
        ],
        'en',
      )}

      ${renderFaqHtml(
        [
          {
            question: 'What does “기획 (Special Set)” mean on Olive Young boxes?',
            answer: 'It marks an Olive Young-exclusive value box that costs the same (or less) as a single bottle while bundling a full refill pouch, travel mini, or 1+1 twin pack inside.',
          },
          {
            question: 'When are Olive Young’s biggest quarterly sales?',
            answer: 'Major week-long Olive Young Big Sales run four times a year in early March, June, September, and December, alongside daily 24-hour flash deals.',
          },
          {
            question: 'Can I show a photo of my passport for Instant Tax-Free at Olive Young?',
            answer: 'No — Korean customs rules require your physical passport book at the register before you tap your card (minimum ₩15,000 per receipt).',
          },
        ],
        'sec-faq',
        '05',
        'Frequently Asked Questions',
      )}
    `,
  },

  /* ======================= 13. KO HEAD SPA GUIDE ======================= */
  {
    lang: 'ko',
    navKey: 'headspa',
    route: 'howto/head-spa-guide',
    koRoute: 'howto/head-spa-guide',
    enRoute: 'seoul/korean-head-spa-guide',
    crumb: '서울 헤드스파 · 미용실 가이드',
    kicker: 'BEAUTY SALON & SCALP CARE · SEOUL',
    h1: '서울 헤드스파 · K-미용실 예약 & 15단계 코스 시세 총정리',
    lead: '두피 진단 카메라 촬영부터 스팀 미스트·아로마 스케일링·워터폴 헹굼까지 이어지는 한국식 헤드스파와 성수·청담·홍대 헤어살롱 예약 방법, 평균 시세, 방문 전 체크리스트를 정리했습니다.',
    readTime: '4분 읽기',
    title: '서울 헤드스파 · K-미용실 15단계 코스 시세 & 예약 가이드 | 후르츠 바스켓',
    description:
      '공중위생관리법상 일반 미용업 기준 서울 헤드스파 15단계 코스 시세 비교표, 네이버 예약·카카오헤어샵 예약 팁, 성수·청담·홍대 권역별 특징과 1인 예산 계산기를 제공합니다.',
    tool: {
      kind: 'split',
      lang: 'ko',
      title: '헤드스파 · 헤어살롱 예산 계산기',
      defaultTotal: 140000,
      defaultPeople: 2,
      footnote: '1인 기준 기본 두피 스케일링(6~9만), 15단계 풀 헤드스파(11~18만), 청담 컷+클리닉(12~22만 원) 선입니다.',
    },
    toc: [
      { id: 'sec-menu', label: '01 · 코스별 소요 시간 · 평균 시세 비교표' },
      { id: 'sec-flow', label: '02 · 15단계 헤드스파 실제 진행 순서 & 예약 팁' },
      { id: 'sec-faq', label: '03 · 자주 묻는 질문' },
    ],
    related: [
      { href: '/howto/oliveyoung-guide/', kicker: 'OLIVE YOUNG · 4분', title: '올리브영 기획세트 · 1+1 공략 & 즉시환급 계산기' },
      { href: '/howto/korea-size-converter/', kicker: 'SIZE TOOL · 3분', title: '한국 의류(44·55·66·Free)·신발·반지 사이즈 변환기' },
      { href: '/howto/20s-seoul-hotspots/', kicker: '20S HOTSPOTS · 5분', title: '20대 여자 서울 놀거리 코스 TOP 3 (한강·성수·홍대)' },
    ],
    faqs: [
      {
        question: '헤드스파는 피부과(병원) 시술인가요, 일반 미용 관리인가요?',
        answer: '헤드스파와 두피 스케일링은 「공중위생관리법」상 의료기기나 의약품을 사용하지 않는 일반 미용업(두피 손질·힐링 케어)입니다. 탈모·두피 질환 치료가 목적이라면 미용 스파가 아닌 전문 의료기관 진료를 받아야 합니다.',
      },
      {
        question: '예약은 며칠 전에 하는 게 안전한가요?',
        answer: '성수·명동·강남 인기 1인실 헤드스파는 주말 기준 최소 1~2주 전 네이버 예약 또는 카카오헤어샵으로 잡는 것이 안전합니다. 평일 오전 10~12시 타임은 2~3일 전에도 여유가 있습니다.',
      },
      {
        question: '방문 직전에 머리를 감고 가야 하나요?',
        answer: '아니요. 두피 현미경 진단 시 평소 피지·각질 상태를 정확히 보기 위해 당일 아침 가볍게 감거나 평소 상태 그대로 방문하고, 왁스·헤어스프레이만 피하는 것이 좋습니다.',
      },
    ],
    bodyHtml: `
      ${renderTldr('30초 핵심 요약 · 실패 없는 서울 헤드스파 선택법', [
        { lead: '15단계 풀코스 시세:', body: '60~90분 기준 1인 ₩110,000~180,000 선(기본 스케일링 45분은 ₩60,000~90,000). 추가금(기장 추가·드라이 별도) 여부를 예약 전 꼭 확인하세요.' },
        { lead: '권역별 차이:', body: '성수·홍대는 1인 프라이빗 룸·트렌디한 아로마 스파가 많고, 청담·압구정은 헤어 컷+클리닉+스타일링 결합 코스가 강합니다.' },
        { lead: '비의료 미용 서비스 구분:', body: '헤드스파는 휴식·두피 세정 위주의 미용 관리이며, 의료적 진단·처방·치료 서비스가 아닙니다.' },
      ])}

      <div class="sec-head" id="sec-menu">
        <span class="sec-num">01</span>
        <h2 class="sec-title">서울 헤드스파 · 헤어살롱 코스별 시세 비교표</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>코스 유형</th>
              <th>소요 시간</th>
              <th>평균 1인 시세</th>
              <th>포함 구성 체크</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>기본 두피 스케일링</strong></td>
              <td style="white-space:nowrap;">40~50분</td>
              <td class="num-col">₩60,000~90,000</td>
              <td>두피 진단 + 각질 연화 + 샴푸 + 기본 드라이</td>
            </tr>
            <tr>
              <td><strong>15단계 풀 헤드스파</strong></td>
              <td style="white-space:nowrap;">70~90분</td>
              <td class="num-col">₩110,000~180,000</td>
              <td>현미경 전·후 비교 + 아로마 + 미스트 + 워터폴 + 목·어깨 릴랙스</td>
            </tr>
            <tr>
              <td><strong>K-헤어 컷 + 클리닉</strong></td>
              <td style="white-space:nowrap;">90~120분</td>
              <td class="num-col">₩100,000~220,000</td>
              <td>얼굴형 맞춤 컷(레이어드·시스루뱅) + 단백질 클리닉 + 스타일링</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-flow">
        <span class="sec-num">02</span>
        <h2 class="sec-title">예약 · 방문 전 꼭 챙길 3가지 체크포인트</h2>
      </div>
      ${renderRankCards([
        {
          rank: '01',
          tag: 'PRICE CHECK',
          area: '추가금 확인',
          title: '예약 메뉴에 “기장 추가 · 스타일링 드라이” 포함 여부 확인',
          tip: '일부 살롱은 헤드스파 가격에 셀프 드라이 또는 기본 말리기만 포함하고, C컬/물결 스타일링은 2~3만 원이 추가됩니다. 네이버 예약 상세 옵션에 “기장 추가 없음” 문구를 먼저 확인하세요.',
          facts: ['<strong>주요 앱</strong> 네이버 예약 · 카카오헤어샵', '<strong>팁 문화</strong> 한국 미용실은 별도 팁 없음'],
        },
        {
          rank: '02',
          tag: 'TIMING',
          area: '일정 배치',
          title: '야외 일정(한강·성수 산책) 뒤 오후 4~6시 예약이 가장 만족도 높음',
          tip: '스파 직후 두피가 개운하고 드라이가 깔끔하게 잡혀 있으므로, 저녁 식사나 데이트 직전 타임에 배치하면 하루 피로가 풀리고 헤어 스타일도 저녁까지 유지됩니다.',
          facts: ['<strong>소요 여유</strong> 상담 포함 최소 90분 확보', '<strong>준비물</strong> 목 파인 편한 상의 추천'],
        },
        {
          rank: '03',
          tag: 'NON-MEDICAL',
          area: '안전 기준',
          title: '미용 헤드스파와 의료 피부과는 목적이 다릅니다',
          tip: '헤드스파는 각질·피지 세정과 릴랙싱을 돕는 일반 미용 서비스입니다. 염증·상처·심한 두피 질환이 있다면 미용 스파 대신 전문 의료기관에서 먼저 확인받으세요.',
          facts: ['<strong>근거 법령</strong> 공중위생관리법상 일반미용업', '<strong>예약 취소</strong> 보통 24시간 전까지 무료'],
        },
      ])}

      ${renderFaqHtml(
        [
          {
            question: '헤드스파는 피부과(병원) 시술인가요, 일반 미용 관리인가요?',
            answer: '헤드스파와 두피 스케일링은 「공중위생관리법」상 의료기기나 의약품을 사용하지 않는 일반 미용업(두피 손질·힐링 케어)입니다. 탈모·두피 질환 치료가 목적이라면 미용 스파가 아닌 전문 의료기관 진료를 받아야 합니다.',
          },
          {
            question: '예약은 며칠 전에 하는 게 안전한가요?',
            answer: '성수·명동·강남 인기 1인실 헤드스파는 주말 기준 최소 1~2주 전 네이버 예약 또는 카카오헤어샵으로 잡는 것이 안전합니다. 평일 오전 10~12시 타임은 2~3일 전에도 여유가 있습니다.',
          },
          {
            question: '방문 직전에 머리를 감고 가야 하나요?',
            answer: '아니요. 두피 현미경 진단 시 평소 피지·각질 상태를 정확히 보기 위해 당일 아침 가볍게 감거나 평소 상태 그대로 방문하고, 왁스·헤어스프레이만 피하는 것이 좋습니다.',
          },
        ],
        'sec-faq',
        '03',
        '자주 묻는 질문',
      )}
    `,
  },

  /* ======================= 14. EN HEAD SPA GUIDE ======================= */
  {
    lang: 'en',
    navKey: 'headspa',
    route: 'seoul/korean-head-spa-guide',
    koRoute: 'howto/head-spa-guide',
    enRoute: 'seoul/korean-head-spa-guide',
    crumb: 'Korean Head Spa Guide',
    kicker: 'SEOUL BEAUTY RITUAL · HEAD SPA & SALONS',
    h1: 'Korean 15-Step Head Spa & Hair Salon Guide (Realistic Prices & Booking Without Korean ID)',
    lead: 'Seoul’s viral 15-step scalp scaling head spas are licensed beauty-salon rituals — not medical clinics. Learn what actually happens during the 75-minute session, real KRW/USD prices across Seongsu, Gangnam, and Hongdae, and how foreigners book easily.',
    readTime: '4 min read',
    title: 'Korean 15-Step Head Spa & Hair Salon Booking Guide (Seoul Prices & Phrases)',
    description:
      'Complete Seoul head spa and Korean hair salon guide for international visitors: realistic 2026 prices, booking without a Korean phone number, tipping etiquette, and Korean phrase cards.',
    tool: {
      kind: 'split',
      lang: 'en',
      title: 'Head Spa Budget (KRW ↔ USD)',
      defaultTotal: 140000,
      defaultPeople: 1,
      footnote: 'Typical Seoul pricing: Express scalp scaling ₩60k–90k ($43–65); Full 15-step head spa ₩110k–180k ($80–130). Zero tipping in Korea.',
    },
    toc: [
      { id: 'sec-menu', label: '01 · Head spa & salon price chart' },
      { id: 'sec-book', label: '02 · How foreigners book without Korean phone' },
      { id: 'sec-phrases', label: '03 · Korean salon request cards' },
      { id: 'sec-faq', label: '04 · Frequently asked questions' },
    ],
    related: [
      { href: '/seoul/oliveyoung-shopping-guide/', kicker: 'OLIVE YOUNG · 4 MIN', title: 'How to Shop at Olive Young Like a Korean Local' },
      { href: '/seoul/korean-clothing-size-converter/', kicker: 'SIZE CONVERTER · 3 MIN', title: 'Korean Clothing (44/55/66/Free), Shoe & Ring Size Converter' },
      { href: '/seoul/where-korean-20s-hang-out/', kicker: '20S HOTSPOTS · 5 MIN', title: 'Where Korean Women in Their 20s Actually Hang Out' },
    ],
    faqs: [
      {
        question: 'Is a Korean head spa a medical treatment?',
        answer: 'No. Korean head spas and scalp scaling studios are non-medical beauty salon services focused on deep cleansing, steam mist, aroma exfoliation, and relaxation.',
      },
      {
        question: 'Do I need to tip at Korean head spas or hair salons?',
        answer: 'No. South Korea is strictly a non-tipping culture — the listed price on the menu (plus any disclosed long-hair surcharge) is the exact total you pay.',
      },
      {
        question: 'How do foreigners book a Seoul head spa without a Korean phone number?',
        answer: 'Book via English-friendly platforms (Creatrip, Klook, Trazy) or DM the studio’s official Instagram handle in short English 1–2 weeks in advance.',
      },
    ],
    bodyHtml: `
      ${renderTldr('IN 30 SECONDS · WHAT TO KNOW BEFORE BOOKING', [
        { lead: 'Realistic price range:', body: 'Expect ₩110,000–180,000 (~$80–130) for a full 70–90 min 15-step head spa with waterfall rinse & microscopic before/after scalp check.' },
        { lead: 'No Korean phone needed:', body: 'Skip Korean-ID-only Naver Booking — use official salon Instagram DMs or English booking portals 1–2 weeks ahead.' },
        { lead: 'Zero tipping & non-medical:', body: 'Never tip in Korea. Note that head spas are relaxing licensed beauty services, not medical dermatology treatments.' },
      ])}

      <div class="sec-head" id="sec-menu">
        <span class="sec-num">01</span>
        <h2 class="sec-title">Seoul Head Spa &amp; Salon Price Chart</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Service Tier</th>
              <th>Duration</th>
              <th>Realistic Price</th>
              <th>What Is Included</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Basic Scalp Scaling</strong></td>
              <td style="white-space:nowrap;">40–50 min</td>
              <td class="num-col">₩60k–90k ($43–65)</td>
              <td>Scalp camera check + exfoliation + wash + basic blow-dry</td>
            </tr>
            <tr>
              <td><strong>15-Step Signature Head Spa</strong></td>
              <td style="white-space:nowrap;">70–90 min</td>
              <td class="num-col">₩110k–180k ($80–130)</td>
              <td>Before/after micro-camera + aroma oil + mist + waterfall halo + neck massage</td>
            </tr>
            <tr>
              <td><strong>K-Salon Cut + Hair Clinic</strong></td>
              <td style="white-space:nowrap;">90–120 min</td>
              <td class="num-col">₩100k–220k ($72–160)</td>
              <td>Face-framing Korean cut (layered / wispy bangs) + protein clinic + styling</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-book">
        <span class="sec-num">02</span>
        <h2 class="sec-title">3 Practical Booking &amp; Prep Rules</h2>
      </div>
      ${renderRankCards([
        {
          rank: '01',
          tag: 'BOOKING HACK',
          area: 'No Korean ID?',
          title: 'Book 1–2 weeks early via Instagram DM or English portals',
          tip: 'Many top Seongsu and Gangnam studios use Naver Booking for locals, which requires Korean phone verification. Send a concise Instagram DM with your date, party size, and course name — most reply in English within 24 hours.',
          facts: ['<strong>Best Slots</strong> Tue–Thu 10:00–13:00', '<strong>Deposit</strong> Some ask card hold'],
        },
        {
          rank: '02',
          tag: 'HIDDEN FEE CHECK',
          area: 'Menu Detail',
          title: 'Confirm whether blow-dry styling or long-hair length fees apply',
          tip: 'Ask upfront if the quoted price includes a finished blow-dry or basic towel/rough dry only, and whether waist-length hair adds ₩10,000–20,000.',
          facts: ['<strong>Tipping</strong> ₩0 (not expected in Korea)', '<strong>Payment</strong> Visa / Mastercard accepted'],
        },
        {
          rank: '03',
          tag: 'PREP TIP',
          area: 'Before Arrival',
          title: 'Skip heavy wax/dry shampoo & wear an open-neck top',
          tip: 'You do not need to wash right before — light natural oil gives the most accurate scalp microscope reading. Avoid turtlenecks so neck and shoulder massage stays comfortable.',
          facts: ['<strong>Schedule Tip</strong> Book 16:00–18:00 right before dinner', '<strong>Scope</strong> Non-medical beauty wellness'],
        },
      ])}

      <div class="sec-head" id="sec-phrases">
        <span class="sec-num">03</span>
        <h2 class="sec-title">Show These Korean Cards at the Salon</h2>
      </div>
      ${renderPhrases(
        [
          {
            label: 'Confirming Total Price & Blow-Dry',
            kr: '기장 추가나 드라이 비용까지 포함해서 총 금액이 얼마인가요?',
            sub: 'Gijang chuga-na deurai biyong-kkaji poham-haeseo chong geumaegi eolma-ingayo? — “What is the total price including any length fee or blow-dry?”',
          },
          {
            label: 'Adjusting Water Temp & Massage Pressure',
            kr: '물 온도는 미지근하게, 두피 마사지는 시원하게 해주세요.',
            sub: 'Mul ondo-neun mijigeun-hage, dupi masaji-neun siwon-hage haejuseyo. — “Please keep the water lukewarm and use firm, refreshing scalp massage pressure.”',
          },
        ],
        'en',
      )}

      ${renderFaqHtml(
        [
          {
            question: 'Is a Korean head spa a medical treatment?',
            answer: 'No. Korean head spas and scalp scaling studios are non-medical beauty salon services focused on deep cleansing, steam mist, aroma exfoliation, and relaxation.',
          },
          {
            question: 'Do I need to tip at Korean head spas or hair salons?',
            answer: 'No. South Korea is strictly a non-tipping culture — the listed price on the menu (plus any disclosed long-hair surcharge) is the exact total you pay.',
          },
          {
            question: 'How do foreigners book a Seoul head spa without a Korean phone number?',
            answer: 'Book via English-friendly platforms (Creatrip, Klook, Trazy) or DM the studio’s official Instagram handle in short English 1–2 weeks in advance.',
          },
        ],
        'sec-faq',
        '04',
        'Frequently Asked Questions',
      )}
    `,
  },

  /* ======================= 15. KO SIZE CONVERTER ======================= */
  {
    lang: 'ko',
    navKey: 'size',
    route: 'howto/korea-size-converter',
    koRoute: 'howto/korea-size-converter',
    enRoute: 'seoul/korean-clothing-size-converter',
    crumb: '한국 의류·신발·반지 사이즈 변환기',
    kicker: 'LIVE SIZE CONVERTER · KOREA SHOPPING',
    h1: '한국 의류(44·55·66·Free) · 신발(mm) · 반지 사이즈 변환 계산기',
    lead: '해외 직구하거나 외국인 친구와 성수·홍대 옷가게 쇼핑할 때 바로 쓰는 한국 여성 의류(44~88·Free), 신발(mm), KS 반지 호수 실시간 변환기와 한눈에 보는 대조표입니다.',
    readTime: '3분 읽기',
    title: '한국 의류(44·55·66·Free) · 신발(mm) · 반지 사이즈 변환 계산기 | 후르츠 바스켓',
    description:
      '한국 44·55·66·77·Free 여성 의류 ↔ 미국(US)·영국(UK)·유럽(EU) 변환, 신발 mm ↔ US/EU, KS 반지 호수 실시간 계산기와 전체 대조표를 무료로 제공합니다.',
    tool: { kind: 'size', lang: 'ko' },
    toc: [
      { id: 'sec-cloth', label: '01 · 여성 의류 44·55·66·Free ↔ US/UK/EU 대조표' },
      { id: 'sec-shoe', label: '02 · 신발 mm ↔ US/EU/UK 대조표' },
      { id: 'sec-faq', label: '03 · 자주 묻는 질문' },
    ],
    related: [
      { href: '/howto/oliveyoung-guide/', kicker: 'OLIVE YOUNG · 4분', title: '올리브영 기획세트 · 1+1 공략 & 즉시환급 계산기' },
      { href: '/howto/20s-seoul-hotspots/', kicker: '20S HOTSPOTS · 5분', title: '20대 여자 서울 놀거리 코스 TOP 3 (성수·홍대/연남)' },
      { href: '/howto/head-spa-guide/', kicker: 'HEAD SPA · 4분', title: '서울 헤드스파 · K-미용실 예약 & 시세 가이드' },
    ],
    faqs: [
      {
        question: '한국 쇼핑몰의 “Free(원사이즈)”는 해외 사이즈로 몇 번인가요?',
        answer: '한국 여성복의 Free(F) 사이즈는 보통 국내 55~마른 66(미국 US 2~6, S~M)을 기준으로 제작됩니다. 오버핏 니트나 아우터는 77(US 8~10)까지도 여유 있게 맞습니다.',
      },
      {
        question: '한국 신발 240mm는 미국(US)·유럽(EU) 몇 사이즈인가요?',
        answer: '표준 환산 기준 한국 240mm는 미국 여성 US 7, 미국 남성 US 6, 유럽 EU 38, 영국 UK 5에 해당합니다(브랜드 발볼에 따라 반 치수 차이 발생).',
      },
      {
        question: 'KS 신규격 반지 호수와 옛날(구규격) 호수는 다른가요?',
        answer: '2019년 이후 표준화된 KS 신규격은 안쪽 둘레(mm)를 기준으로 하며, 구규격 대비 약 0.5~1호 정도 차이가 날 수 있으므로 1mm 단위 안쪽 둘레를 함께 확인하는 것이 정확합니다.',
      },
    ],
    bodyHtml: `
      ${renderTldr('30초 핵심 요약 · 한국 사이즈 핵심 기준', [
        { lead: '의류 55 = US 4 / EU 36:', body: '한국 44(XS), 55(S), 66(M), 77(L), 88(XL) 순으로 11씩 올라갑니다. 한국 “Free”는 보통 US 2~6 기준입니다.' },
        { lead: '신발은 발길이 mm 그대로:', body: '한국 240mm = 발길이 24.0cm = US 여성 7 / EU 38. 5mm 단위로 정밀하게 표기됩니다.' },
        { lead: '즉석 변환기 활용:', body: '우측(모바일 상단) 변환기에서 한국 사이즈를 고르면 US·UK·EU와 cm 치수가 바로 바뀝니다.' },
      ])}

      <div class="sec-head" id="sec-cloth">
        <span class="sec-num">01</span>
        <h2 class="sec-title">한국 여성 의류 (44·55·66·77·Free) 국제 대조표</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>한국 (KR)</th>
              <th>국제 표기</th>
              <th>미국 (US)</th>
              <th>유럽 (EU)</th>
              <th>가슴 / 허리 (cm)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>44</strong></td><td>XXS–XS</td><td>0–2</td><td>32–34</td><td>80 / 61</td></tr>
            <tr><td><strong>55</strong></td><td>S</td><td>4</td><td>36</td><td>85 / 66</td></tr>
            <tr><td><strong>66</strong></td><td>M</td><td>6–8</td><td>38–40</td><td>91 / 72</td></tr>
            <tr><td><strong>77</strong></td><td>L</td><td>10</td><td>42</td><td>97 / 78</td></tr>
            <tr><td><strong>88</strong></td><td>XL</td><td>12–14</td><td>44–46</td><td>103 / 84</td></tr>
            <tr><td><strong>Free (원사이즈)</strong></td><td>XS–M 기준</td><td>2–6</td><td>34–38</td><td>브랜드·오버핏별 상이</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-shoe">
        <span class="sec-num">02</span>
        <h2 class="sec-title">신발 mm ↔ US · EU · UK 주요 대조표</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>한국 (mm)</th>
              <th class="num-col">US 여성</th>
              <th class="num-col">US 남성</th>
              <th class="num-col">EU</th>
              <th class="num-col">UK</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>230 mm</strong></td><td class="num-col">6</td><td class="num-col">5</td><td class="num-col">36</td><td class="num-col">4</td></tr>
            <tr><td><strong>235 mm</strong></td><td class="num-col">6.5</td><td class="num-col">5.5</td><td class="num-col">37</td><td class="num-col">4.5</td></tr>
            <tr><td><strong>240 mm</strong></td><td class="num-col">7</td><td class="num-col">6</td><td class="num-col">38</td><td class="num-col">5</td></tr>
            <tr><td><strong>245 mm</strong></td><td class="num-col">7.5</td><td class="num-col">6.5</td><td class="num-col">38.5</td><td class="num-col">5.5</td></tr>
            <tr><td><strong>250 mm</strong></td><td class="num-col">8</td><td class="num-col">7</td><td class="num-col">39</td><td class="num-col">6</td></tr>
            <tr><td><strong>260 mm</strong></td><td class="num-col">9</td><td class="num-col">8</td><td class="num-col">41</td><td class="num-col">7</td></tr>
            <tr><td><strong>270 mm</strong></td><td class="num-col">10</td><td class="num-col">9</td><td class="num-col">42.5</td><td class="num-col">8</td></tr>
            <tr><td><strong>280 mm</strong></td><td class="num-col">11</td><td class="num-col">10</td><td class="num-col">44</td><td class="num-col">9</td></tr>
          </tbody>
        </table>
      </div>

      ${renderFaqHtml(
        [
          {
            question: '한국 쇼핑몰의 “Free(원사이즈)”는 해외 사이즈로 몇 번인가요?',
            answer: '한국 여성복의 Free(F) 사이즈는 보통 국내 55~마른 66(미국 US 2~6, S~M)을 기준으로 제작됩니다. 오버핏 니트나 아우터는 77(US 8~10)까지도 여유 있게 맞습니다.',
          },
          {
            question: '한국 신발 240mm는 미국(US)·유럽(EU) 몇 사이즈인가요?',
            answer: '표준 환산 기준 한국 240mm는 미국 여성 US 7, 미국 남성 US 6, 유럽 EU 38, 영국 UK 5에 해당합니다(브랜드 발볼에 따라 반 치수 차이 발생).',
          },
          {
            question: 'KS 신규격 반지 호수와 옛날(구규격) 호수는 다른가요?',
            answer: '2019년 이후 표준화된 KS 신규격은 안쪽 둘레(mm)를 기준으로 하며, 구규격 대비 약 0.5~1호 정도 차이가 날 수 있으므로 1mm 단위 안쪽 둘레를 함께 확인하는 것이 정확합니다.',
          },
        ],
        'sec-faq',
        '03',
        '자주 묻는 질문',
      )}
    `,
  },

  /* ======================= 16. EN SIZE CONVERTER ======================= */
  {
    lang: 'en',
    navKey: 'size',
    route: 'seoul/korean-clothing-size-converter',
    koRoute: 'howto/korea-size-converter',
    enRoute: 'seoul/korean-clothing-size-converter',
    crumb: 'Korean Size Converter',
    kicker: 'LIVE SIZE CONVERTER · SEOUL SHOPPING',
    h1: 'Korean Clothing (44/55/66/Free), Shoe (mm) & Ring Size Converter',
    lead: 'Confused by Korean 44/55/66 labels, “Free Size” tags in Seongsu boutiques, or 240mm shoe boxes? Convert Korean women’s clothing, millimeter shoes, and KS ring sizes to US, UK, and EU instantly — plus boutique fitting-room etiquette.',
    readTime: '3 min read',
    title: 'Korean Clothing (44/55/66/Free), Shoe (mm) & Ring Size Converter | Fruits Basket',
    description:
      'Instant interactive Korean size converter: KR 44/55/66/77/Free clothing to US/UK/EU, Korean mm shoes to US Women/Men/EU, KS ring sizes, and Seoul boutique fitting rules.',
    tool: { kind: 'size', lang: 'en' },
    toc: [
      { id: 'sec-cloth', label: '01 · Women’s 44–88 & “Free Size” chart' },
      { id: 'sec-shoe', label: '02 · Korean mm shoes to US / EU / UK' },
      { id: 'sec-phrases', label: '03 · Korean cards for Seoul boutiques' },
      { id: 'sec-faq', label: '04 · Frequently asked questions' },
    ],
    related: [
      { href: '/seoul/oliveyoung-shopping-guide/', kicker: 'OLIVE YOUNG · 4 MIN', title: 'How to Shop at Olive Young Like a Korean Local' },
      { href: '/seoul/where-korean-20s-hang-out/', kicker: '20S HOTSPOTS · 5 MIN', title: 'Where Korean Women in Their 20s Actually Hang Out' },
      { href: '/seoul/korean-head-spa-guide/', kicker: 'HEAD SPA · 4 MIN', title: 'Korean 15-Step Head Spa & Hair Salon Booking Guide' },
    ],
    faqs: [
      {
        question: 'What US size is Korean “Free Size” (One Size)?',
        answer: 'In independent Seongsu, Hongdae, and Gangnam underground boutiques, Korean “Free Size” usually equals US 2–6 (XS–M, KR 55–slim 66). Oversized knits and boxy blazers often fit comfortably up to US 8–10.',
      },
      {
        question: 'Why don’t some small Korean clothing shops let you try on white tops?',
        answer: 'Many independent boutiques prohibit trying on white or light-colored tops and knitwear to prevent makeup/foundation transfer. Flagship brands (Musinsa Standard, 29CM, Zara, Uniqlo, EQL) provide full fitting rooms with face covers.',
      },
      {
        question: 'How do Korean millimeter (mm) shoe sizes work?',
        answer: 'Korean shoe sizes equal foot length in millimeters in 5mm steps — 240mm equals 24.0cm, roughly US Women’s 7 / EU 38 / UK 5.',
      },
    ],
    bodyHtml: `
      ${renderTldr('IN 30 SECONDS · SEOUL SHOPPING SIZE REALITY CHECK', [
        { lead: 'KR 55 = US 4 / EU 36:', body: 'Korean women’s sizing climbs by 11s: 44 (XS), 55 (S), 66 (M), 77 (L), 88 (XL). “Free Size” normally fits US 2–6.' },
        { lead: 'Shoes use exact millimeters:', body: '240mm = US Women 7 / EU 38. If you have wide feet, size up +5mm in Korean loafers and flat shoes.' },
        { lead: 'Fitting room rule:', body: 'Small Hongdae/Express Bus Terminal stalls often skip fitting rooms for white tops; Seongsu flagships (Musinsa, EQL) have full rooms.' },
      ])}

      <div class="sec-head" id="sec-cloth">
        <span class="sec-num">01</span>
        <h2 class="sec-title">Korean Women’s Clothing Size Chart (44–88 &amp; Free)</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Korea (KR)</th>
              <th>Alpha</th>
              <th>US</th>
              <th>UK</th>
              <th>EU</th>
              <th>Bust / Waist (cm)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>44</strong></td><td>XXS–XS</td><td>0–2</td><td>4–6</td><td>32–34</td><td>80 / 61</td></tr>
            <tr><td><strong>55</strong></td><td>S</td><td>4</td><td>8</td><td>36</td><td>85 / 66</td></tr>
            <tr><td><strong>66</strong></td><td>M</td><td>6–8</td><td>10–12</td><td>38–40</td><td>91 / 72</td></tr>
            <tr><td><strong>77</strong></td><td>L</td><td>10</td><td>14</td><td>42</td><td>97 / 78</td></tr>
            <tr><td><strong>88</strong></td><td>XL</td><td>12–14</td><td>16–18</td><td>44–46</td><td>103 / 84</td></tr>
            <tr><td><strong>Free (F)</strong></td><td>XS–M</td><td>2–6</td><td>6–10</td><td>34–38</td><td>Varies by oversized cut</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-shoe">
        <span class="sec-num">02</span>
        <h2 class="sec-title">Korean Shoe Size (mm) to US · EU · UK</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Korea (mm)</th>
              <th class="num-col">US Women</th>
              <th class="num-col">US Men</th>
              <th class="num-col">EU</th>
              <th class="num-col">UK</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>230 mm</strong></td><td class="num-col">6</td><td class="num-col">5</td><td class="num-col">36</td><td class="num-col">4</td></tr>
            <tr><td><strong>235 mm</strong></td><td class="num-col">6.5</td><td class="num-col">5.5</td><td class="num-col">37</td><td class="num-col">4.5</td></tr>
            <tr><td><strong>240 mm</strong></td><td class="num-col">7</td><td class="num-col">6</td><td class="num-col">38</td><td class="num-col">5</td></tr>
            <tr><td><strong>245 mm</strong></td><td class="num-col">7.5</td><td class="num-col">6.5</td><td class="num-col">38.5</td><td class="num-col">5.5</td></tr>
            <tr><td><strong>250 mm</strong></td><td class="num-col">8</td><td class="num-col">7</td><td class="num-col">39</td><td class="num-col">6</td></tr>
            <tr><td><strong>260 mm</strong></td><td class="num-col">9</td><td class="num-col">8</td><td class="num-col">41</td><td class="num-col">7</td></tr>
            <tr><td><strong>270 mm</strong></td><td class="num-col">10</td><td class="num-col">9</td><td class="num-col">42.5</td><td class="num-col">8</td></tr>
            <tr><td><strong>280 mm</strong></td><td class="num-col">11</td><td class="num-col">10</td><td class="num-col">44</td><td class="num-col">9</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-phrases">
        <span class="sec-num">03</span>
        <h2 class="sec-title">Korean Cards for Seoul Clothing &amp; Shoe Shops</h2>
      </div>
      ${renderPhrases(
        [
          {
            label: 'Asking to Try On',
            kr: '혹시 이거 입어봐도 될까요?',
            sub: 'Hoksi igeo ibeobwado doelkkayo? — “Excuse me, may I try this on?”',
          },
          {
            label: 'Asking for One Size Up (Shoes / Clothes)',
            kr: '이거 한 치수 큰 사이즈 재고 있나요?',
            sub: 'Igeo han chisu keun saijeu jaego innayo? — “Do you have this in one size up?”',
          },
        ],
        'en',
      )}

      ${renderFaqHtml(
        [
          {
            question: 'What US size is Korean “Free Size” (One Size)?',
            answer: 'In independent Seongsu, Hongdae, and Gangnam underground boutiques, Korean “Free Size” usually equals US 2–6 (XS–M, KR 55–slim 66). Oversized knits and boxy blazers often fit comfortably up to US 8–10.',
          },
          {
            question: 'Why don’t some small Korean clothing shops let you try on white tops?',
            answer: 'Many independent boutiques prohibit trying on white or light-colored tops and knitwear to prevent makeup/foundation transfer. Flagship brands (Musinsa Standard, 29CM, Zara, Uniqlo, EQL) provide full fitting rooms with face covers.',
          },
          {
            question: 'How do Korean millimeter (mm) shoe sizes work?',
            answer: 'Korean shoe sizes equal foot length in millimeters in 5mm steps — 240mm equals 24.0cm, roughly US Women’s 7 / EU 38 / UK 5.',
          },
        ],
        'sec-faq',
        '04',
        'Frequently Asked Questions',
      )}
    `,
  },

  /* ======================= 17. KO CLIMATE CARD CALCULATOR ======================= */
  {
    lang: 'ko',
    navKey: 'climate',
    route: 'howto/climate-card-calculator',
    koRoute: 'howto/climate-card-calculator',
    enRoute: 'seoul/seoul-climate-card-calculator',
    crumb: '기후동행카드 손익 계산기',
    kicker: 'SEOUL TRANSIT · 2026 OFFICIAL FARES',
    h1: '서울 기후동행카드 단기권 vs 티머니 · K-패스 손익 계산기 (2026 최신 요금)',
    lead: '2026년 9월 30일부로 기후동행카드 30일 정기권은 종료되어 K-패스(모두의 카드) 체계로 통합되었고, 현재는 여행객·단기 방문객용 1·2·3·5·7일 단기권만 운영 중입니다. 서울 지하철 기본요금 1,550원 기준 본전 횟수와 출국길 인천공항 무료 하차 트릭까지 한 번에 계산해 드립니다.',
    readTime: '4분 읽기',
    title: '서울 기후동행카드 단기권 vs 티머니 손익 계산기 (2026 지하철 1,550원 · 인천공항 하차 기준)',
    description:
      '서울 기후동행카드 단기권(1·2·3·5·7일권)과 일반 티머니(1,550원) 손익분기 계산기. 2026년 30일권 종료 후 K-패스 전환 기준, 인천공항 하차 무료·승차 불가 규정과 이용 불가 노선까지 한눈에 정리했습니다.',
    tool: { kind: 'climate', lang: 'ko' },
    toc: [
      { id: 'sec-tldr', label: '30초 핵심 요약' },
      { id: 'sec-table', label: '단기권 5종 본전 횟수표' },
      { id: 'sec-rules', label: '가능·불가 노선 & 인천공항 규칙' },
      { id: 'sec-kpass', label: '30일권 종료 → K-패스 전환' },
      { id: 'sec-faq', label: '자주 묻는 질문' },
    ],
    bodyHtml: `
      ${renderTldr(
        '30초 핵심 요약 (2026 최신 기준)',
        [
          {
            lead: '단기권(1·2·3·5·7일)만 현행 유지:',
            body: '1일 ₩5,000 · 2일 ₩8,000 · 3일 ₩10,000 · 5일 ₩15,000 · 7일 ₩20,000 (실물 카드 첫 구매 시 ₩3,000 별도).',
          },
          {
            lead: '출국길 인천공항 하차가 핵심 치트키:',
            body: '서울역·홍대입구 등에서 타고 인천공항 T1·T2에 내리는 것(하차)은 추가요금 0원(₩4,750~₩5,350 절약). 반대로 인천공항에서 승차(입국길)는 불가합니다.',
          },
          {
            lead: '30일 정기권은 2026.9.30 운영 종료:',
            body: '한 달 이상 출퇴근하는 서울 시민은 K-패스(모두의 카드·기후동행패스) 환급 체계를 이용해야 합니다.',
          },
        ],
      )}

      <div class="sec-head" id="sec-table">
        <span class="sec-num">01</span>
        <h2 class="sec-title">기후동행카드 단기권 5종 가격 &amp; 본전 탑승 횟수표</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>권종</th>
              <th class="num-col">충전 요금</th>
              <th class="num-col">카드비 포함 (신규)</th>
              <th class="num-col">본전 횟수 (재충전)</th>
              <th class="num-col">본전 횟수 (신규 구매)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>1일권</strong></td><td class="num-col">₩5,000</td><td class="num-col">₩8,000</td><td class="num-col">4회 (하루 4회)</td><td class="num-col">6회 (하루 6회)</td></tr>
            <tr><td><strong>2일권</strong></td><td class="num-col">₩8,000</td><td class="num-col">₩11,000</td><td class="num-col">6회 (일 3회)</td><td class="num-col">8회 (일 4회)</td></tr>
            <tr><td><strong>3일권</strong></td><td class="num-col">₩10,000</td><td class="num-col">₩13,000</td><td class="num-col">7회 (일 2.4회)</td><td class="num-col">9회 (일 3회)</td></tr>
            <tr><td><strong>5일권</strong></td><td class="num-col">₩15,000</td><td class="num-col">₩18,000</td><td class="num-col">10회 (일 2회)</td><td class="num-col">12회 (일 2.4회)</td></tr>
            <tr><td><strong>7일권</strong></td><td class="num-col">₩20,000</td><td class="num-col">₩23,000</td><td class="num-col">13회 (일 1.9회)</td><td class="num-col">15회 (일 2.2회)</td></tr>
          </tbody>
        </table>
      </div>
      <p class="ht-lead" style="font-size:13.5px;margin-top:-6px;">※ 수도권 지하철 기본요금 ₩1,550(서울 시내버스 ₩1,500) 기준. 출국 날 서울 시내에서 공항철도 일반열차를 타고 인천공항에 하차하면 ₩4,750~₩5,350(지하철 약 3회분)이 추가로 절약되어 3일권 이상은 거의 무조건 이득입니다.</p>

      <div class="sec-head" id="sec-rules">
        <span class="sec-num">02</span>
        <h2 class="sec-title">이용 가능 vs 절대 불가 노선 체크</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>구분</th>
              <th>이용 가능 여부</th>
              <th>주의할 실수</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>서울 지하철 1~9호선 · 경의중앙 · 수인분당 · 우이신설</strong></td><td><span class="status-tag status-tag--olive">무제한 가능</span></td><td>서울 시내 구간 승·하차 기준 (시외 하차 시 역무원 정산)</td></tr>
            <tr><td><strong>서울 시내버스(파랑·초록) · 마을버스</strong></td><td><span class="status-tag status-tag--olive">무제한 가능</span></td><td>심야 올빼미버스(N버스) 포함 · 경기/인천 번호 버스 제외</td></tr>
            <tr><td><strong>공항철도 (서울 → 인천공항 T1/T2 하차)</strong></td><td><span class="status-tag status-tag--olive">하차만 무료</span></td><td>인천공항역에서 <strong>승차(입국길)는 불가</strong></td></tr>
            <tr><td><strong>신분당선 · GTX-A · 빨간 광역버스 · 공항리무진</strong></td><td><span class="status-tag status-tag--ink">이용 불가</span></td><td>별도 교통카드(티머니/신용카드)로 결제 필요</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-kpass">
        <span class="sec-num">03</span>
        <h2 class="sec-title">30일 정기권 종료 후 장기 출퇴근자 선택법 (K-패스)</h2>
      </div>
      <div class="tldr-box">
        <div class="tldr-eyebrow">월 15회 이상 출퇴근 · 서울/수도권 거주자라면</div>
        <ul class="tldr-list">
          <li><span class="tldr-check">${CHECK_SVG}</span><span><strong>기후동행카드 30일권 종료(2026.9.30)</strong>: 기존 선·후불 30일 무제한권(62,000원/청년 55,000원)은 K-패스(모두의 카드·기후동행패스) 체계로 일원화되었습니다.</span></li>
          <li><span class="tldr-check">${CHECK_SVG}</span><span><strong>K-패스 장점</strong>: 신분당선·GTX-A·경기 광역버스까지 전국 모든 대중교통이 포함되며, 월 15회 이상 이용 시 이용 금액의 일정 비율(일반 20%·청년 30%·저소득층 53%·다자녀 30~50%)을 환급받습니다.</span></li>
          <li><span class="tldr-check">${CHECK_SVG}</span><span><strong>단기 서울 방문(출장·여행)</strong>: 1~7일 머물며 하루 3회 이상 이동할 때는 여전히 기후동행카드 단기권이 가장 단순하고 저렴합니다.</span></li>
        </ul>
      </div>

      ${renderFaqHtml(
        [
          {
            question: '기후동행카드 단기권은 어디서 사서 충전하나요?',
            answer: '서울 지하철 1~8호선 고객안전실, 서울관광플라자, 주요 역사 인근 편의점(GS25·CU·세븐일레븐·이마트24)에서 실물 카드(₩3,000)를 구매한 뒤, 지하철역 무인충전기에서 현금 또는 카드로 원하는 단기권(1·2·3·5·7일)을 충전하면 됩니다. 안드로이드(NFC) 폰은 모바일 티머니 앱에서 카드비 없이 발급 가능합니다.',
          },
          {
            question: '단기권에 따릉이(공공자전거)도 포함되어 있나요?',
            answer: '아니요. 1·2·3·5·7일 단기권에는 따릉이 및 한강버스 이용 기능이 포함되어 있지 않습니다. 따릉이는 전용 앱에서 1시간권(₩1,000) 등을 별도 결제해야 합니다.',
          },
          {
            question: '인천공항에 도착하자마자 기후동행카드로 공항철도를 탈 수 있나요?',
            answer: '불가능합니다. 인천공항 제1·2터미널역에서는 기후동행카드 승차 태그가 막혀 있습니다. 입국 시에는 일반 티머니나 AREX 승차권으로 서울에 들어온 뒤 시내에서 단기권을 개시하고, 출국할 때 서울역·홍대입구에서 타서 인천공항역에 무료로 하차하는 방식이 정석입니다.',
          },
          {
            question: '1일권 기준이 24시간인가요, 당일 자정까지인가요?',
            answer: '충전 후 첫 승차일 기준 그날의 막차(자정~새벽 운행 종료)까지 1일로 계산됩니다. 예를 들어 밤 9시에 첫 태그를 해도 24시간 뒤가 아니라 그날 영업 종료 시점에 1일 차가 소진되므로, 첫날 오전에 개시하는 것이 가장 유리합니다.',
          },
        ],
        'sec-faq',
        '04',
        '자주 묻는 질문',
      )}
    `,
  },

  /* ======================= 18. EN CLIMATE CARD CALCULATOR ======================= */
  {
    lang: 'en',
    navKey: 'climate',
    route: 'seoul/seoul-climate-card-calculator',
    koRoute: 'howto/climate-card-calculator',
    enRoute: 'seoul/seoul-climate-card-calculator',
    crumb: 'Climate Card Calculator',
    kicker: 'SEOUL TRANSIT · 2026 OFFICIAL FARES',
    h1: 'Seoul Climate Card vs T-money Break-Even Calculator (2026 Fares & Airport Trick)',
    lead: 'Is the Seoul Climate Card short-term pass (1, 2, 3, 5, or 7 days) actually cheaper than a regular T-money card? Enter your trip length and daily rides using official 2026 Seoul subway fares (₩1,550 base) — including the free Seoul-to-Incheon Airport drop-off rule.',
    readTime: '4 min read',
    title: 'Seoul Climate Card vs T-money Calculator (2026 Fares, Break-Even & Incheon Airport Rule)',
    description:
      'Interactive 2026 Seoul Climate Card short-term pass (1–7 day) vs T-money break-even calculator. Updated with ₩1,550 subway base fare, free Seoul-to-Incheon Airport drop-off rule, and excluded lines.',
    tool: { kind: 'climate', lang: 'en' },
    toc: [
      { id: 'sec-tldr', label: '30-Second Summary' },
      { id: 'sec-table', label: '1–7 Day Break-Even Table' },
      { id: 'sec-rules', label: 'Valid vs Excluded Lines' },
      { id: 'sec-phrases', label: 'Korean Cards for Staff' },
      { id: 'sec-faq', label: 'FAQ' },
    ],
    bodyHtml: `
      ${renderTldr(
        '30-Second Summary (Updated 2026 Official Rules)',
        [
          {
            lead: 'Short-term tourist passes remain active:',
            body: '1-Day ₩5,000 · 2-Day ₩8,000 · 3-Day ₩10,000 · 5-Day ₩15,000 · 7-Day ₩20,000 (plus ₩3,000 once for a new physical card).',
          },
          {
            lead: 'The Airport Drop-Off Loophole:',
            body: 'You CANNOT board at Incheon Airport with a Climate Card, but you CAN exit for free at Incheon Airport T1/T2 when boarding inside Seoul (saving ₩4,750–₩5,350 on departure day).',
          },
          {
            lead: '30-day passes ended Sept 30, 2026:',
            body: 'Long-term residents switched to the nationwide K-Pass rebate program, while short-term 1–7 day passes remain the simplest choice for Seoul trips.',
          },
        ],
      )}

      <div class="sec-head" id="sec-table">
        <span class="sec-num">01</span>
        <h2 class="sec-title">Climate Card Short-Term Pass Break-Even Table (₩1,550 Base Fare)</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Pass</th>
              <th class="num-col">Pass Fee</th>
              <th class="num-col">With New Card</th>
              <th class="num-col">Break-Even (New Card)</th>
              <th class="num-col">With ICN Drop-Off</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>1-Day</strong></td><td class="num-col">₩5,000</td><td class="num-col">₩8,000</td><td class="num-col">6 rides (6/day)</td><td class="num-col">3 city rides + ICN</td></tr>
            <tr><td><strong>2-Day</strong></td><td class="num-col">₩8,000</td><td class="num-col">₩11,000</td><td class="num-col">8 rides (4/day)</td><td class="num-col">5 city rides + ICN</td></tr>
            <tr><td><strong>3-Day</strong></td><td class="num-col">₩10,000</td><td class="num-col">₩13,000</td><td class="num-col">9 rides (3/day)</td><td class="num-col">6 city rides + ICN</td></tr>
            <tr><td><strong>5-Day</strong></td><td class="num-col">₩15,000</td><td class="num-col">₩18,000</td><td class="num-col">12 rides (2.4/day)</td><td class="num-col">9 city rides + ICN</td></tr>
            <tr><td><strong>7-Day</strong></td><td class="num-col">₩20,000</td><td class="num-col">₩23,000</td><td class="num-col">15 rides (2.2/day)</td><td class="num-col">12 city rides + ICN</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-rules">
        <span class="sec-num">02</span>
        <h2 class="sec-title">Where the Climate Card Works — And Where It Doesn’t</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Transit Line</th>
              <th>Covered?</th>
              <th>What Travelers Need to Know</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Seoul Subway Lines 1–9, Gyeongui-Jungang, Suin-Bundang</strong></td><td><span class="status-tag status-tag--olive">Unlimited</span></td><td>Valid within Seoul city stations (plus Gimpo Airport)</td></tr>
            <tr><td><strong>Seoul City Buses (Blue, Green, Night N-Bus, Maeul)</strong></td><td><span class="status-tag status-tag--olive">Unlimited</span></td><td>Seoul-licensed buses only — Gyeonggi/Incheon buses excluded</td></tr>
            <tr><td><strong>AREX All-Stop (Seoul → Incheon Airport T1/T2)</strong></td><td><span class="status-tag status-tag--olive">Exit Only</span></td><td>Free exit at ICN on departure; <strong>boarding at ICN is blocked</strong></td></tr>
            <tr><td><strong>Shinbundang Line, GTX-A, Red Express Buses, Airport Limousine</strong></td><td><span class="status-tag status-tag--ink">Excluded</span></td><td>Requires a separate T-money card or credit card</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-phrases">
        <span class="sec-num">03</span>
        <h2 class="sec-title">Korean Phrase Cards for Convenience Stores &amp; Station Staff</h2>
      </div>
      ${renderPhrases(
        [
          {
            label: 'Buying a Climate Card at CU / GS25 / Subway Office',
            kr: '기후동행카드 실물 카드 있나요?',
            sub: 'Gihu-donghaeng kadeu silmul kadeu innayo? — “Do you have the physical Climate Card in stock?”',
          },
          {
            label: 'Confirming Charging Kiosk for Short-Term Pass',
            kr: '기후동행카드 단기권 충전기 어디 있나요?',
            sub: 'Gihu-donghaeng kadeu dangigwon chungjeongi eodi innayo? — “Where is the kiosk to load a short-term Climate Card?”',
          },
        ],
        'en',
      )}

      ${renderFaqHtml(
        [
          {
            question: 'Does a 3-Day Climate Card last 72 hours from my first tap?',
            answer: 'No. It counts calendar service days until the last train of each night, NOT 24-hour blocks. Activating a 3-day pass at 10 PM on Monday uses all of Day 1 by midnight — activate it the next morning instead.',
          },
          {
            question: 'Can I pay with a foreign Visa/Mastercard to load the Climate Card?',
            answer: 'Updated Seoul Metro ticket kiosks inside major subway stations (Lines 1–8) support both KRW cash and credit cards, though carrying ₩15,000–₩25,000 in cash avoids occasional foreign card reader hiccups.',
          },
          {
            question: 'Should I buy a Climate Card or a regular T-money card on arrival at Incheon Airport?',
            answer: 'You cannot board AREX at Incheon Airport with a Climate Card. Buy a single-journey ticket or use a regular T-money card from ICN into Seoul, then pick up and activate your Climate Card inside Seoul (and use it for your free exit back at Incheon Airport when departing).',
          },
          {
            question: 'Is Seoul Bike (Ttareungi) included in the 1–7 day tourist Climate Card?',
            answer: 'No. Short-term tourist passes cover Seoul subways and Seoul city buses only and exclude Ttareungi public bikes.',
          },
        ],
        'sec-faq',
        '04',
        'Frequently Asked Questions',
      )}
    `,
  },

  /* ======================= 19. KO INCHEON AIRPORT TRANSPORT ======================= */
  {
    lang: 'ko',
    navKey: 'airport',
    route: 'howto/incheon-airport-transport',
    koRoute: 'howto/incheon-airport-transport',
    enRoute: 'seoul/incheon-airport-to-seoul-calculator',
    crumb: '인천공항 → 서울 교통비 비교기',
    kicker: 'INCHEON AIRPORT (ICN) · 2026 OFFICIAL FARES',
    h1: '인천공항 → 서울역·홍대·강남 교통비 비교 계산기 (AREX 직통·일반 · 리무진 · 택시)',
    lead: '인천공항 제1·2터미널에서 서울 시내로 나올 때 1명이면 공항철도 일반열차가 압도적으로 저렴하지만, 3~4명이 함께 움직이면 중형택시가 공항리무진(1인 17,000원)과 거의 비슷한 돈으로 호텔 문 앞까지 데려다 줍니다. 터미널·목적지·인원·심야 시간대별 실제 총비용과 소요시간을 바로 비교해 보세요.',
    readTime: '4분 읽기',
    title: '인천공항 → 서울 교통비 비교 계산기 (AREX 직통·일반 · 공항리무진 · 택시 2026 요금)',
    description:
      '인천공항 T1·T2에서 홍대·서울역·명동·강남까지 AREX 일반열차(4,650~5,350원), 직통열차(11,000원), 공항리무진(17,000원), 중형택시(영종대교 통행료 3,200원 포함) 인원별·심야별 총비용을 실시간 비교합니다.',
    tool: { kind: 'airport', lang: 'ko' },
    toc: [
      { id: 'sec-tldr', label: '30초 핵심 요약' },
      { id: 'sec-compare', label: '4대 교통수단 공식 요금표' },
      { id: 'sec-dest', label: '목적지별(홍대·명동·강남) 최적 루트' },
      { id: 'sec-night', label: '심야 도착(22~04시) 대처법' },
      { id: 'sec-faq', label: '자주 묻는 질문' },
    ],
    bodyHtml: `
      ${renderTldr(
        '30초 핵심 요약 (인원별 정답)',
        [
          {
            lead: '1~2명 최저가 (AREX 일반열차):',
            body: 'T1→홍대 ₩4,650 · T1→서울역 ₩4,750 (T2 +₩600). 직통열차(₩11,000)는 홍대입구에 정차하지 않으니 홍대행은 반드시 일반열차를 타세요.',
          },
          {
            lead: '1~2명 + 큰 캐리어·호텔 직행:',
            body: '공항리무진 6001·6015·6020 (성인 ₩17,000 · 어린이 ₩12,000). 계단 환승 없이 명동·강남 주요 호텔 앞 정류장에 바로 내립니다.',
          },
          {
            lead: '3~4명 가족·친구 동행:',
            body: '중형택시 1대(주간 홍대 ~₩58,000 · 명동 ~₩66,000, 영종대교 통행료 ₩3,200 포함)가 1인당 ₩15,000~₩22,000으로 리무진과 거의 같거나 오히려 저렴합니다.',
          },
        ],
      )}

      <div class="sec-head" id="sec-compare">
        <span class="sec-num">01</span>
        <h2 class="sec-title">인천공항 → 서울 4대 교통수단 2026 공식 요금·시간 비교</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>수단</th>
              <th class="num-col">성인 1인 요금</th>
              <th class="num-col">소요시간 (T1 기준)</th>
              <th>핵심 장단점</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>AREX 일반열차</strong></td><td class="num-col">₩4,650~₩5,350</td><td class="num-col">52~59분</td><td>가장 저렴 · 홍대/디지털미디어시티/공덕/서울역 모두 정차</td></tr>
            <tr><td><strong>AREX 직통열차</strong></td><td class="num-col">₩11,000</td><td class="num-col">43분 (서울역)</td><td>지정좌석·논스톱 · 서울역 도심공항 무료 · <strong>홍대 미정차</strong></td></tr>
            <tr><td><strong>서울 공항리무진</strong></td><td class="num-col">₩17,000</td><td class="num-col">65~85분</td><td>6001(동대문)·6015(명동)·6020(강남) 호텔 앞 하차 · 짐 적재 편함</td></tr>
            <tr><td><strong>일반 중형택시</strong></td><td class="num-col">~₩58,000~₩78,000 (1대)</td><td class="num-col">55~70분</td><td>영종대교 통행료 ₩3,200 포함 · 3~4인 분담 시 최강 가성비</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-dest">
        <span class="sec-num">02</span>
        <h2 class="sec-title">목적지별 실패 없는 선택 기준</h2>
      </div>
      <div class="tldr-box">
        <div class="tldr-eyebrow">지역별 현지인 추천 루트</div>
        <ul class="tldr-list">
          <li><span class="tldr-check">${CHECK_SVG}</span><span><strong>홍대·연남·신촌</strong>: 무조건 <strong>AREX 일반열차</strong>(T1 52분·₩4,650 / T2 59분·₩5,250). 직통열차를 타면 서울역까지 갔다가 다시 거꾸로 돌아와야 해서 시간과 돈 모두 손해입니다.</span></li>
          <li><span class="tldr-check">${CHECK_SVG}</span><span><strong>서울역·명동·을지로</strong>: 1명 짐이 가벼우면 AREX 직통(43분·₩11,000) 또는 일반(59분·₩4,750), 캐리어가 2개 이상이면 <strong>6015번 리무진</strong>(명동 직행 ₩17,000)이 훨씬 편합니다.</span></li>
          <li><span class="tldr-check">${CHECK_SVG}</span><span><strong>강남·삼성·잠실</strong>: 지하철 환승(9호선 급행 등)은 짐 들고 계단 이동이 길어 1~2인은 <strong>공항리무진(6009·6020 등)</strong>, 3~4인은 <strong>택시</strong>(강남 주간 ~₩78,000, 1인 ~₩19,500)가 압도적으로 편합니다.</span></li>
        </ul>
      </div>

      <div class="sec-head" id="sec-night">
        <span class="sec-num">03</span>
        <h2 class="sec-title">심야 도착(22:00~04:00) 할증 &amp; 심야버스 가이드</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>시간대</th>
              <th class="num-col">서울 택시 심야할증</th>
              <th>대안 교통수단</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>22:00 ~ 23:00</strong></td><td class="num-col">+20% (기본 ₩5,800)</td><td>AREX 일반열차 막차(약 23:30 전후) 탑승 가능</td></tr>
            <tr><td><strong>23:00 ~ 02:00 (피크)</strong></td><td class="num-col">+40% (기본 ₩6,700)</td><td>심야 공항리무진 N6000(강남)·N6001(서울역)·N6002(강남/영등포) ₩17,000</td></tr>
            <tr><td><strong>02:00 ~ 04:00</strong></td><td class="num-col">+20% (기본 ₩5,800)</td><td>심야 공항버스(티머니GO 사전예매 권장) 또는 카카오T/우버 택시</td></tr>
          </tbody>
        </table>
      </div>

      ${renderFaqHtml(
        [
          {
            question: '인천공항 2터미널(T2)에서 출발하면 요금과 시간이 얼마나 더 걸리나요?',
            answer: 'T2는 T1보다 안쪽에 있어 AREX 일반열차는 약 7분 더 걸리고 요금이 ₩600 추가됩니다(홍대 ₩5,250 · 서울역 ₩5,350). AREX 직통열차(₩11,000)와 공항리무진(₩17,000)은 T1·T2 요금이 동일하지만 리무진은 T1을 경유하는 노선이 있어 15~20분 더 여유를 잡아야 합니다.',
          },
          {
            question: '택시 탈 때 영종대교 통행료는 승객이 따로 내나요?',
            answer: '네, 인천공항고속도로 통행료는 승객 부담이며 미터기 요금에 합산됩니다. 2023년 말 인하 이후 영종대교(인천공항 영업소) 통행료는 ₩3,200, 인천대교는 ₩2,000으로 과거(₩6,600)보다 절반 이하로 줄었습니다.',
          },
          {
            question: '공항리무진 표는 현장에서 카드 결제가 되나요?',
            answer: 'T1은 승차장에서 티머니 교통카드 태그나 무인발권기 결제가 가능하며, T2는 지하 1층 교통센터 매표소/키오스크 또는 티머니GO 앱에서 사전 발권 후 탑승하는 것이 원칙입니다.',
          },
          {
            question: '서울역 도심공항터미널 수하물 미리 부치려면 직통열차를 꼭 타야 하나요?',
            answer: '네, 서울역 도심공항터미널(대한항공·아시아나·제주항공·티웨이·진에어 등 제휴 항공사 사전 체크인 및 출국심사)은 AREX 직통열차 승차권 소지자만 무료 이용할 수 있습니다.',
          },
        ],
        'sec-faq',
        '04',
        '자주 묻는 질문',
      )}
    `,
  },

  /* ======================= 20. EN INCHEON AIRPORT TRANSPORT ======================= */
  {
    lang: 'en',
    navKey: 'airport',
    route: 'seoul/incheon-airport-to-seoul-calculator',
    koRoute: 'howto/incheon-airport-transport',
    enRoute: 'seoul/incheon-airport-to-seoul-calculator',
    crumb: 'Incheon Airport to Seoul',
    kicker: 'INCHEON AIRPORT (ICN) · 2026 OFFICIAL FARES',
    h1: 'Incheon Airport (ICN) to Seoul Cost Calculator — AREX vs Limousine Bus vs Taxi',
    lead: 'Should you take the AREX train, an Airport Limousine Bus, or a taxi from Incheon Airport (T1/T2) into Seoul? Select your terminal, neighborhood, group size, and arrival hour to compare exact 2026 total and per-person fares side by side.',
    readTime: '4 min read',
    title: 'Incheon Airport (ICN) to Seoul Cost Calculator — AREX vs Bus vs Taxi (2026 Fares)',
    description:
      'Compare 2026 official fares and travel times from Incheon Airport T1/T2 to Hongdae, Myeongdong/Seoul Station, and Gangnam across AREX All-Stop, AREX Express, Airport Limousine Bus (₩17,000), and Taxi.',
    tool: { kind: 'airport', lang: 'en' },
    toc: [
      { id: 'sec-tldr', label: '30-Second Verdict' },
      { id: 'sec-compare', label: '2026 Official Fare Table' },
      { id: 'sec-dest', label: 'Best Route by Neighborhood' },
      { id: 'sec-phrases', label: 'Korean Cards for Drivers' },
      { id: 'sec-faq', label: 'FAQ' },
    ],
    bodyHtml: `
      ${renderTldr(
        '30-Second Verdict (Pick by Group Size & Luggage)',
        [
          {
            lead: '1–2 Travelers on a Budget (AREX All-Stop):',
            body: 'T1→Hongdae ₩4,650 / T1→Seoul Stn ₩4,750. Never book AREX Express if your hotel is in Hongdae — Express skips Hongdae completely.',
          },
          {
            lead: '1–2 Travelers with Heavy Suitcases:',
            body: 'Airport Limousine Bus (₩17,000 adult / ₩12,000 child) gives plush recliner seats and direct drops outside Myeongdong & Gangnam hotels.',
          },
          {
            lead: '3–4 Travelers Together:',
            body: 'A Standard Taxi (~₩58,000–₩78,000 including the reduced ₩3,200 Yeongjong Bridge toll) splits to ₩15,000–₩22,000/person — matching the bus right to your hotel door.',
          },
        ],
      )}

      <div class="sec-head" id="sec-compare">
        <span class="sec-num">01</span>
        <h2 class="sec-title">Incheon Airport → Seoul 2026 Official Fares &amp; Travel Times</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Option</th>
              <th class="num-col">2026 Fare</th>
              <th class="num-col">Time (from T1)</th>
              <th>Best For / Key Watch-Out</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>AREX All-Stop</strong></td><td class="num-col">₩4,650–₩5,350 /ea</td><td class="num-col">52–59 min</td><td>Cheapest · Direct stop at Hongdae, Gongdeok, Seoul Stn (uses T-money)</td></tr>
            <tr><td><strong>AREX Express</strong></td><td class="num-col">₩11,000 /ea</td><td class="num-col">43 min</td><td>Nonstop to Seoul Station only · Reserved seats · <strong>Skips Hongdae</strong></td></tr>
            <tr><td><strong>Limousine Bus</strong></td><td class="num-col">₩17,000 /ea</td><td class="num-col">65–85 min</td><td>6015 (Myeongdong), 6001 (Dongdaemun), 6020 (Gangnam) · Zero subway stairs</td></tr>
            <tr><td><strong>Standard Taxi</strong></td><td class="num-col">~₩58k–₩78k /car</td><td class="num-col">55–70 min</td><td>Includes ₩3,200 toll · Best value for 3–4 people · Late-night +20–40%</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-dest">
        <span class="sec-num">02</span>
        <h2 class="sec-title">Best Route by Seoul Neighborhood</h2>
      </div>
      <div class="tldr-box">
        <div class="tldr-eyebrow">Skip the Rookie Mistakes</div>
        <ul class="tldr-list">
          <li><span class="tldr-check">${CHECK_SVG}</span><span><strong>Hongdae / Yeonnam</strong>: Always choose <strong>AREX All-Stop</strong> (52 min from T1, ₩4,650). Taking the Express train overshoots to Seoul Station and forces you to backtrack.</span></li>
          <li><span class="tldr-check">${CHECK_SVG}</span><span><strong>Myeongdong / Euljiro / Seoul Station</strong>: Solo light travelers win with AREX Express (43 min, ₩11,000) or All-Stop (₩4,750). With 2+ suitcases, take <strong>Bus 6015</strong> straight to Myeongdong (₩17,000).</span></li>
          <li><span class="tldr-check">${CHECK_SVG}</span><span><strong>Gangnam / Jamsil</strong>: Subway transfers with luggage are long. Choose an <strong>Airport Limousine Bus</strong> (₩17,000) for 1–2 people, or split a <strong>Standard Taxi / Uber</strong> (~₩78,000 day) for 3–4 people.</span></li>
        </ul>
      </div>

      <div class="sec-head" id="sec-phrases">
        <span class="sec-num">03</span>
        <h2 class="sec-title">Korean Cards for Ticket Counters &amp; Taxi Drivers</h2>
      </div>
      ${renderPhrases(
        [
          {
            label: 'Asking for Airport Bus Ticket (Myeongdong / Hongdae / Gangnam)',
            kr: '명동(6015번) 가는 공항리무진 표 두 장 주세요.',
            sub: 'Myeongdong (6015-beon) ganeun gonghang-rimujin pyo du jang juseyo. — “Two Airport Limousine tickets to Myeongdong (Bus 6015), please.”',
          },
          {
            label: 'Showing Taxi Driver Card Payment + Receipt',
            kr: '카드 결제 가능할까요? 영수증 부탁드립니다.',
            sub: 'Kadeu gyeolje ganeunghalkkayo? Yeongsujeung butakdeurimnida. — “Can I pay by card? Receipt please.”',
          },
        ],
        'en',
      )}

      ${renderFaqHtml(
        [
          {
            question: 'Does Uber work from Incheon Airport to Seoul?',
            answer: 'Yes. The standard Uber app connects directly to licensed Seoul taxis (Uber Taxi) at Incheon Airport with upfront fare estimates and foreign card payment — no Korean phone number needed. Alternatively, use the official airport taxi stands outside the Arrivals hall (never follow unauthorized touts inside the terminal).',
          },
          {
            question: 'What if my flight lands after midnight (00:00–04:00)?',
            answer: 'AREX trains stop running around 23:30–23:50. After midnight, take a late-night N-series Airport Limousine Bus (N6000/N6001/N6002, ₩17,000) or a taxi (Seoul night surcharge is +40% from 23:00–02:00 and +20% from 02:00–04:00).',
          },
          {
            question: 'How much extra is the highway toll for a taxi from Incheon Airport?',
            answer: 'Highway tolls are paid by the passenger on top of the meter. Following government toll reductions, the Yeongjong Bridge (Incheon Airport Expressway) toll is only ₩3,200 (Incheon Bridge ₩2,000).',
          },
          {
            question: 'Can 4 adults with 4 large suitcases fit in a standard Seoul taxi?',
            answer: 'No — standard Korean mid-size sedans fit at most 3 passengers with 2–3 checked bags. For 4 adults with full luggage, book a Jumbo Taxi / Uber Black XL van (~₩95,000–₩120,000) or take the Airport Limousine Bus.',
          },
        ],
        'sec-faq',
        '04',
        'Frequently Asked Questions',
      )}
    `,
  },

  /* ======================= 21. KO KTX / SRT / BUS CALCULATOR ======================= */
  {
    lang: 'ko',
    navKey: 'intercity',
    route: 'howto/ktx-srt-bus-calculator',
    koRoute: 'howto/ktx-srt-bus-calculator',
    enRoute: 'seoul/korea-ktx-srt-bus-calculator',
    crumb: 'KTX·SRT·고속버스 비교기',
    kicker: 'KOREA INTERCITY TRANSIT · 2026 INTEGRATED FARES',
    h1: 'KTX · SRT · 고속버스 서울↔부산·강릉·경주·전주 요금·시간 비교 계산기 (2026 최신)',
    lead: '2026년 9월 KTX·SRT 통합 운임 인하가 적용되면서 기차와 고속버스의 가격 격차가 크게 줄었습니다. 서울 출발 기준 부산·강릉·경주·전주·대구·여수 6개 대표 도시의 인원·좌석등급·왕복 총액과 소요시간을 한 번에 비교해 보세요.',
    readTime: '4분 읽기',
    title: 'KTX · SRT · 고속버스 서울↔부산·강릉·경주·전주 요금·시간 비교 계산기 (2026 최신)',
    description:
      '2026년 KTX·SRT 통합 운임 인하 반영. 서울에서 부산·강릉·경주·전주·대구·여수로 이동할 때 KTX, SRT, 우등·프리미엄 고속버스 편도·왕복 요금과 소요시간, 출발 터미널을 실시간 비교합니다.',
    tool: { kind: 'intercity', lang: 'ko' },
    toc: [
      { id: 'sec-tldr', label: '30초 핵심 요약' },
      { id: 'sec-table', label: '6대 도시 공식 운임·시간표' },
      { id: 'sec-tips', label: '도시별 실전 선택 팁 (경주·강릉·부산)' },
      { id: 'sec-faq', label: '자주 묻는 질문' },
    ],
    bodyHtml: `
      ${renderTldr(
        '30초 핵심 요약 (2026 KTX·SRT 통합 반영)',
        [
          {
            lead: '시간 절약 1순위 (KTX·SRT):',
            body: '2026년 9월 KTX·SRT 통합 운임 인하로 서울↔부산 KTX가 약 ₩54,400(SRT 수서발 ₩52,600)으로 낮아져, 편도 2시간 반 만에 도착하는 고속철도의 가성비가 압도적으로 높아졌습니다.',
          },
          {
            lead: '도심 직행 + 최저가 (고속버스):',
            body: '경주처럼 KTX역(신경주역)이 시내에서 멀리 떨어진 도시는 고속버스(서울경부→경주시내 ₩33,600)가 환승·택시비를 아끼는 숨은 정답입니다.',
          },
          {
            lead: '출발역 구분 주의:',
            body: '부산·대구·경주·강릉 KTX는 서울역(강남권은 수서역 SRT), 전주·여수 호남/전라선 KTX는 용산역, 고속버스는 강남 서울고속버스터미널(경부선/센트럴시티)에서 출발합니다.',
          },
        ],
      )}

      <div class="sec-head" id="sec-table">
        <span class="sec-num">01</span>
        <h2 class="sec-title">서울 출발 6대 도시 KTX · SRT · 고속버스 편도 비교표 (성인 기준)</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>도시</th>
              <th class="num-col">KTX 일반</th>
              <th class="num-col">SRT 일반 (수서)</th>
              <th class="num-col">우등 고속버스</th>
              <th class="num-col">기차 vs 버스 시간</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>부산</strong></td><td class="num-col">₩54,400</td><td class="num-col">₩52,600</td><td class="num-col">₩39,000</td><td class="num-col">2시간 30분 vs 4시간 15분</td></tr>
            <tr><td><strong>강릉</strong></td><td class="num-col">₩27,600</td><td class="num-col">미운행</td><td class="num-col">₩23,000</td><td class="num-col">2시간 vs 2시간 50분</td></tr>
            <tr><td><strong>경주</strong></td><td class="num-col">₩49,300</td><td class="num-col">₩44,600</td><td class="num-col">₩33,600</td><td class="num-col">2시간 10분 vs 3시간 30분</td></tr>
            <tr><td><strong>전주</strong></td><td class="num-col">₩34,400</td><td class="num-col">미운행</td><td class="num-col">₩22,000</td><td class="num-col">1시간 40분 vs 2시간 50분</td></tr>
            <tr><td><strong>대구 (동대구)</strong></td><td class="num-col">₩43,500</td><td class="num-col">₩38,900</td><td class="num-col">₩30,000</td><td class="num-col">1시간 45분 vs 3시간 30분</td></tr>
            <tr><td><strong>여수 (엑스포)</strong></td><td class="num-col">₩47,200</td><td class="num-col">₩41,600</td><td class="num-col">₩32,000</td><td class="num-col">2시간 50분 vs 4시간 5분</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-tips">
        <span class="sec-num">02</span>
        <h2 class="sec-title">도시별 현지인 실전 선택 팁</h2>
      </div>
      <div class="tldr-box">
        <div class="tldr-eyebrow">기차 vs 버스 고민 끝내는 기준</div>
        <ul class="tldr-list">
          <li><span class="tldr-check">${CHECK_SVG}</span><span><strong>강릉은 무조건 KTX (₩4,600 차이)</strong>: 우등버스(₩23,000)와 KTX(₩27,600) 차이가 4,600원뿐인데 주말 영동고속도로 정체를 완전히 피해 2시간 만에 도착합니다.</span></li>
          <li><span class="tldr-check">${CHECK_SVG}</span><span><strong>경주는 버스도 매우 유리</strong>: 신경주역에서 황리단길·첨성대까지 택시 20분(약 ₩18,000)이 추가되지만, 고속버스터미널은 황리단길 도보 10분 거리 바로 시내 중심에 내립니다.</span></li>
          <li><span class="tldr-check">${CHECK_SVG}</span><span><strong>부산·대구 야간 이동은 프리미엄 버스</strong>: 막차 시간대에 침대형 리클라이너 프리미엄 고속버스(₩49,000)를 타면 1박 숙박비를 아끼며 아침 도착이 가능합니다.</span></li>
        </ul>
      </div>

      ${renderFaqHtml(
        [
          {
            question: 'KTX와 SRT 예매 앱이 하나로 합쳐졌나요?',
            answer: '2026년 하반기 통합 운영 이후 코레일 통합 앱(코레일+)과 코레일 웹사이트에서 서울역·용산역·수서역 출발 고속열차를 함께 조회·예매할 수 있으며, 고속버스는 티머니GO 또는 코버스(KOBUS) 앱에서 예매합니다.',
          },
          {
            question: '주말 KTX 표는 언제 예매해야 매진을 피할 수 있나요?',
            answer: '금요일 오후·토요일 오전 하행선과 일요일 오후 상행선은 출발 2~3주 전부터 매진됩니다. 기차 승차권은 출발 1개월 전 오전 7시에 열리므로 주말 부산·강릉 여행은 최소 2주 전 예매가 안전합니다.',
          },
          {
            question: '고속버스 우등과 프리미엄의 차이는 무엇인가요?',
            answer: '우등고속(28석, 2+1 배열)도 넉넉한 리클라이너 좌석이며, 프리미엄 고속버스(21석)는 160도 가까이 눕혀지는 개인 칸막이·커튼·모니터·무선충전이 제공되어 3~4시간 장거리(부산·여수)에 만족도가 높습니다.',
          },
        ],
        'sec-faq',
        '03',
        '자주 묻는 질문',
      )}
    `,
  },

  /* ======================= 22. EN KTX / SRT / BUS CALCULATOR ======================= */
  {
    lang: 'en',
    navKey: 'intercity',
    route: 'seoul/korea-ktx-srt-bus-calculator',
    koRoute: 'howto/ktx-srt-bus-calculator',
    enRoute: 'seoul/korea-ktx-srt-bus-calculator',
    crumb: 'KTX vs SRT vs Bus',
    kicker: 'KOREA INTERCITY TRANSIT · 2026 INTEGRATED FARES',
    h1: 'Korea KTX vs SRT vs Express Bus Calculator (Seoul to Busan, Gangneung, Gyeongju & Jeonju)',
    lead: 'Planning a day trip or multi-city route from Seoul? Compare 2026 integrated KTX, SRT, and Korean Express Bus (Excellent & Premium) fares, travel times, and departure stations across Korea’s top 6 destinations.',
    readTime: '4 min read',
    title: 'Korea KTX vs SRT vs Express Bus Cost & Time Calculator (Seoul to Busan, Gyeongju, Jeonju)',
    description:
      'Interactive 2026 KTX, SRT, and Express Bus fare & duration calculator from Seoul to Busan, Gangneung, Gyeongju, Jeonju, Daegu, and Yeosu — plus Korail Pass break-even tips and Korean counter cards.',
    tool: { kind: 'intercity', lang: 'en' },
    toc: [
      { id: 'sec-tldr', label: '30-Second Verdict' },
      { id: 'sec-table', label: '6-City Official Fare Table' },
      { id: 'sec-tips', label: 'City-by-City Local Tips' },
      { id: 'sec-phrases', label: 'Korean Cards for Counters' },
      { id: 'sec-faq', label: 'FAQ' },
    ],
    bodyHtml: `
      ${renderTldr(
        '30-Second Verdict (Updated Sept 2026 Integrated Fares)',
        [
          {
            lead: 'Fastest & Best Overall (KTX / SRT):',
            body: 'Following Sept 2026 KTX–SRT integration fare cuts, Seoul → Busan KTX dropped to ~₩54,400 (2h 30m) — beating flights once airport security time is counted.',
          },
          {
            lead: 'The Gyeongju Bus Trick:',
            body: 'Gyeongju’s KTX station sits 20 min outside town (requiring a ~₩18,000 taxi), whereas the Express Bus (₩33,600) drops you directly in downtown Gyeongju — a 10-minute walk from Hwangnidan-gil.',
          },
          {
            lead: 'Watch Your Seoul Departure Station:',
            body: 'Busan, Gyeongju, Daegu, and Gangneung KTX depart from Seoul Station (SRT from Suseo in Gangnam); Jeonju and Yeosu KTX depart from Yongsan Station; Express Buses depart from Gangnam’s Seoul Express Bus Terminal.',
          },
        ],
      )}

      <div class="sec-head" id="sec-table">
        <span class="sec-num">01</span>
        <h2 class="sec-title">Seoul → 6 Top Korean Cities: 2026 One-Way Fare &amp; Time Table</h2>
      </div>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Destination</th>
              <th class="num-col">KTX Std</th>
              <th class="num-col">SRT (Suseo)</th>
              <th class="num-col">Excellent Bus</th>
              <th class="num-col">Train vs Bus Time</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Busan</strong></td><td class="num-col">₩54,400</td><td class="num-col">₩52,600</td><td class="num-col">₩39,000</td><td class="num-col">2h 30m vs 4h 15m</td></tr>
            <tr><td><strong>Gangneung</strong></td><td class="num-col">₩27,600</td><td class="num-col">N/A</td><td class="num-col">₩23,000</td><td class="num-col">2h 00m vs 2h 50m</td></tr>
            <tr><td><strong>Gyeongju</strong></td><td class="num-col">₩49,300</td><td class="num-col">₩44,600</td><td class="num-col">₩33,600</td><td class="num-col">2h 10m vs 3h 30m</td></tr>
            <tr><td><strong>Jeonju</strong></td><td class="num-col">₩34,400</td><td class="num-col">N/A</td><td class="num-col">₩22,000</td><td class="num-col">1h 40m vs 2h 50m</td></tr>
            <tr><td><strong>Daegu</strong></td><td class="num-col">₩43,500</td><td class="num-col">₩38,900</td><td class="num-col">₩30,000</td><td class="num-col">1h 45m vs 3h 30m</td></tr>
            <tr><td><strong>Yeosu</strong></td><td class="num-col">₩47,200</td><td class="num-col">₩41,600</td><td class="num-col">₩32,000</td><td class="num-col">2h 50m vs 4h 05m</td></tr>
          </tbody>
        </table>
      </div>

      <div class="sec-head" id="sec-tips">
        <span class="sec-num">02</span>
        <h2 class="sec-title">Should Foreign Travelers Buy a Korail Pass?</h2>
      </div>
      <div class="tldr-box">
        <div class="tldr-eyebrow">Quick Break-Even Rule for Foreign Visitors</div>
        <ul class="tldr-list">
          <li><span class="tldr-check">${CHECK_SVG}</span><span><strong>Only Seoul ↔ Busan Round-Trip?</strong> Skip the Korail Pass — two single KTX tickets (~₩108,800) are cheaper than a 2-day or 3-day Korail Pass.</span></li>
          <li><span class="tldr-check">${CHECK_SVG}</span><span><strong>3+ KTX Legs in 2–4 Days (e.g., Seoul → Gyeongju → Busan → Seoul)?</strong> A Select 2-Day or 4-Day Korail Pass (or Saver Pass for groups of 2–5) usually pays off immediately.</span></li>
          <li><span class="tldr-check">${CHECK_SVG}</span><span><strong>Booking with a Foreign Card:</strong> Use the official <strong>letskorail.com</strong> English site or Trip.com (small fee, instant QR). Express buses can be booked at the station kiosks or via the <strong>T-money GO / Bustago</strong> English portals.</span></li>
        </ul>
      </div>

      <div class="sec-head" id="sec-phrases">
        <span class="sec-num">03</span>
        <h2 class="sec-title">Korean Phrase Cards for Train &amp; Bus Ticket Counters</h2>
      </div>
      ${renderPhrases(
        [
          {
            label: 'Buying the Next KTX Seat to Busan',
            kr: '부산 가는 가장 빠른 KTX 일반실 표 두 장 주세요.',
            sub: 'Busan ganeun gajang ppareun KTX ilbansil pyo du jang juseyo. — “Two Standard-class tickets on the next KTX to Busan, please.”',
          },
          {
            label: 'Buying an Express Bus Ticket to Gyeongju / Jeonju',
            kr: '경주 가는 우등 고속버스 가장 빠른 표 주세요.',
            sub: 'Gyeongju ganeun udeung gosokbeoseu gajang ppareun pyo juseyo. — “Next Excellent-class Express Bus ticket to Gyeongju, please.”',
          },
        ],
        'en',
      )}

      ${renderFaqHtml(
        [
          {
            question: 'Is there luggage space for large checked suitcases on KTX trains?',
            answer: 'Yes, each KTX car has luggage racks near the doors, though they fill up quickly on Friday–Sunday trains to Busan. Board 10–15 minutes early or book seats near the door rack; Express Buses store large suitcases easily in the under-bus compartment.',
          },
          {
            question: 'Do I need to pass through ticket gates for KTX in Korea?',
            answer: 'No! Korean KTX and SRT stations have open platforms with zero ticket barriers. Simply check the departure board for your platform number, walk straight onto the train, and sit in your assigned seat (conductors inspect digitally).',
          },
          {
            question: 'What is the difference between Excellent (우등) and Premium (프리미엄) Express Buses?',
            answer: 'Excellent buses have wide 2+1 leather recliners (28 seats). Premium buses have 21 nearly flat business-class pods with privacy curtains, personal screens, and wireless charging — incredible value on 3–4 hour routes like Busan or Yeosu.',
          },
        ],
        'sec-faq',
        '04',
        'Frequently Asked Questions',
      )}
    `,
  },
];

// Remove legacy duplicate /seoul/ static output so Cloudflare Pages 301 redirects /seoul/* -> /en/*
const legacySeoulDir = path.join(rootDir, 'seoul');
if (fs.existsSync(legacySeoulDir)) {
  fs.rmSync(legacySeoulDir, { recursive: true, force: true });
}

const KO_PAGES = PAGES.filter((p) => p.lang === 'ko');
const routeManifest = [];
for (const page of KO_PAGES) {
  const outDir = path.join(rootDir, page.route);
  fs.mkdirSync(outDir, { recursive: true });
  const html = renderPageHtml(page);
  if (/<img\b/i.test(html)) {
    throw new Error(`Strict text-first guard failed: <img> found in ${page.route}`);
  }
  if (/>\s*undefined\s*</i.test(html) || /\bundefined undefined\b/i.test(html)) {
    throw new Error(`Template render guard failed: literal "undefined" found in ${page.route}`);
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

console.log(`[PASS] Built ${KO_PAGES.length} Korean v3 How-To pages with 8-way hreflang (0 <img> tags verified; legacy /seoul/ retired to 301 -> /en/)!`);
