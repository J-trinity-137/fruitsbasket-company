import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const rankingJsonPath = path.join(rootDir, 'ranking.json');
const indexHtmlPath = path.join(rootDir, 'index.html');

const ZONE_TAG = process.env.CF_ZONE_TAG || '4308e1b9c247d2f9b5db0f7c7cf7e3b5';
const MIN_DISPLAY_VIEWS = 1_000;

/**
 * 9 Official Active Services (`mango` purged; `inhouse` kept minimal monochrome)
 * Each with its dedicated signature banner color palette + `[Name + Catchphrase]`.
 */
const SERVICES = [
  {
    id: 'idaeum',
    nameKo: '이다음',
    taglineKo: '이주배경 · 다문화 학생 초중고 · 대입 특별전형 진학지도',
    ctaKo: '진학 자격 조회',
    domain: 'idaeum.fruitsbasket.kr',
    url: 'https://idaeum.fruitsbasket.kr',
    hosts: ['idaeum.fruitsbasket.kr'],
    bg: '#eefaf3',
    border: '#b7e6cd',
    accent: '#16533b',
    badgeBg: '#1f5e45',
    badgeFg: '#ffffff',
    iconPathD:
      'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 9h-3.1a15.6 15.6 0 0 0-1.2-5A8.03 8.03 0 0 1 18.9 11zM12 4.2c.9 1.3 1.6 3.9 1.8 6.8h-3.6c.2-2.9.9-5.5 1.8-6.8zM9.4 6a15.6 15.6 0 0 0-1.2 5H5.1A8.03 8.03 0 0 1 9.4 6zM5.1 13h3.1c.2 1.8.6 3.5 1.2 5A8.03 8.03 0 0 1 5.1 13zm6.9 6.8c-.9-1.3-1.6-3.9-1.8-6.8h3.6c-.2 2.9-.9 5.5-1.8 6.8zm2.6-1.8c.6-1.5 1-3.2 1.2-5h3.1a8.03 8.03 0 0 1-4.3 5z',
  },
  {
    id: 'calc',
    nameKo: '실수령 · 세금 계산기',
    taglineKo: '2026 연봉 실수령액 · 퇴직금 · 주휴수당 · 주택 취득세 법령 산식',
    ctaKo: '실수령액 계산',
    domain: 'calc.fruitsbasket.kr',
    url: 'https://calc.fruitsbasket.kr',
    hosts: ['calc.fruitsbasket.kr'],
    bg: '#f1f6ff',
    border: '#c4d8ff',
    accent: '#1e40af',
    badgeBg: '#1d4ed8',
    badgeFg: '#ffffff',
    iconPathD:
      'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2 3v3h10V6H7zm0 6v2h2v-2H7zm4 0v2h2v-2h-2zm4 0v6h2v-6h-2zm-8 4v2h2v-2H7zm4 0v2h2v-2h-2z',
  },
  {
    id: 'freelance',
    nameKo: '3.3% 프리랜서 종합소득세 환급 계산기',
    taglineKo: '업종별 단순·기준경비율 적용 · 수수료 없이 5월 예상 환급액 계산',
    ctaKo: '환급액 계산',
    domain: 'freelance.fruitsbasket.kr',
    url: 'https://freelance.fruitsbasket.kr',
    hosts: ['freelance.fruitsbasket.kr'],
    bg: '#ecfdf5',
    border: '#a7f3d0',
    accent: '#065f46',
    badgeBg: '#047857',
    badgeFg: '#ffffff',
    iconPathD:
      'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14.93V18h-2v-1.07A4.98 4.98 0 0 1 7.5 13h2a3 3 0 0 0 5 0c0-1.1-.9-1.6-2.8-2.1C9.3 10.3 8 9.2 8 7.5A3.98 3.98 0 0 1 11 3.68V2.5h2v1.18A3.98 3.98 0 0 1 16 7.5h-2a2 2 0 0 0-4 0c0 .9.8 1.3 2.7 1.8 2.5.6 3.8 1.8 3.8 3.7a4.5 4.5 0 0 1-3.5 3.93z',
  },
  {
    id: 'cert',
    nameKo: '국가자격증 시험일정 · 원서접수 알리미',
    taglineKo: '큐넷 기사·산업기사·기능사·컴활·한국사 원서접수 D-Day & 합격률 조회',
    ctaKo: '시험일정 조회',
    domain: 'cert.fruitsbasket.kr',
    url: 'https://cert.fruitsbasket.kr',
    hosts: ['cert.fruitsbasket.kr'],
    bg: '#f0f9ff',
    border: '#bae6fd',
    accent: '#075985',
    badgeBg: '#0369a1',
    badgeFg: '#ffffff',
    iconPathD:
      'M7 2v2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7zm12 7H5v10h14V9zm-8.2 7.2l-2.8-2.8 1.4-1.4 1.4 1.4 3.8-3.8 1.4 1.4-5.2 5.2z',
  },
  {
    id: 'jeongsi',
    nameKo: '전국 정시 백분위 컷 검색기',
    taglineKo: '가·나·다군 대학별 70% 백분위 컷 · 반영비율 · 추합 충원율 비교',
    ctaKo: '정시 등급컷 조회',
    domain: 'jeongsi.fruitsbasket.kr',
    url: 'https://jeongsi.fruitsbasket.kr',
    hosts: ['jeongsi.fruitsbasket.kr'],
    bg: '#f3f2ff',
    border: '#cfcbff',
    accent: '#3730a3',
    badgeBg: '#4338ca',
    badgeFg: '#ffffff',
    iconPathD:
      'M4 19h16v2H4v-2zm2-8h3v6H6v-6zm5-4h3v10h-3V7zm5-4h3v14h-3V3z',
  },
  {
    id: 'susi',
    nameKo: '전국 수시 수능최저 검색기',
    taglineKo: '모평·수능 6개 영역 등급으로 의치한약수·인서울·국립대 최저 판독',
    ctaKo: '수능최저 판독',
    domain: 'susi.fruitsbasket.kr',
    url: 'https://susi.fruitsbasket.kr',
    hosts: ['susi.fruitsbasket.kr', 'mincut.fruitsbasket.kr'],
    bg: '#eefcfa',
    border: '#b2ece4',
    accent: '#0f766e',
    badgeBg: '#0f766e',
    badgeFg: '#ffffff',
    iconPathD:
      'M12 2l8 3.5v5.5c0 5.25-3.4 10.15-8 11.5-4.6-1.35-8-6.25-8-11.5V5.5L12 2zm-1.2 13.2l5.3-5.3-1.4-1.4-3.9 3.9-2.1-2.1-1.4 1.4 3.5 3.5z',
  },
  {
    id: 'procut',
    nameKo: '간호 · 보건 · 전문대 입결컷 검색기',
    taglineKo: '전국 전문대 전 학과 및 4년제 간호·보건계열 평균·최저등급 비교',
    ctaKo: '입결 등급컷 조회',
    domain: 'procut.fruitsbasket.kr',
    url: 'https://procut.fruitsbasket.kr',
    hosts: ['procut.fruitsbasket.kr', 'ipsi.fruitsbasket.kr'],
    bg: '#fff2f5',
    border: '#fecdd6',
    accent: '#9f1239',
    badgeBg: '#be123c',
    badgeFg: '#ffffff',
    iconPathD:
      'M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm5 4v4H7v2h4v4h2v-4h4v-2h-4V7h-2z',
  },
  {
    id: 'special',
    nameKo: '전국 대입 특별전형 검색기',
    taglineKo: '농어촌 · 기초차상위 · 장애인 · 특성화고 · 재직자 · 보훈 전형 비교',
    ctaKo: '특별전형 조회',
    domain: 'special.fruitsbasket.kr',
    url: 'https://special.fruitsbasket.kr',
    hosts: ['special.fruitsbasket.kr'],
    bg: '#f7f3ff',
    border: '#ddd0ff',
    accent: '#5b21b6',
    badgeBg: '#6d28d9',
    badgeFg: '#ffffff',
    iconPathD:
      'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.9 6.1l-2.3 5.5-5.5 2.3 2.3-5.5 5.5-2.3z',
  },
  {
    id: 'imyong',
    nameKo: '초등임용 기출 · 백지암기',
    taglineKo: '2022 개정 교육과정 · 교원임용 기출 분석 및 핵심 인출 학습',
    ctaKo: '기출 학습 시작',
    domain: 'imyong.fruitsbasket.kr',
    url: 'https://imyong.fruitsbasket.kr',
    hosts: ['imyong.fruitsbasket.kr'],
    bg: '#fff6ee',
    border: '#fdd5b1',
    accent: '#9a3412',
    badgeBg: '#c2410c',
    badgeFg: '#ffffff',
    iconPathD:
      'M3 5a2 2 0 0 1 2-2h5.5a3.5 3.5 0 0 1 1.5.35A3.5 3.5 0 0 1 13.5 3H19a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1h-6.2a2 2 0 0 0-1.8 1.1A2 2 0 0 0 10.2 19H4a1 1 0 0 1-1-1V5zm8 1.5A1.5 1.5 0 0 0 9.5 5H5v12h4.8c.45 0 .88.1 1.2.28V6.5zm2 10.78c.32-.18.75-.28 1.2-.28H19V5h-4.5A1.5 1.5 0 0 0 13 6.5v10.78z',
  },
  {
    id: 'tarot',
    nameKo: '무료 타로 · 78장 카드 해석',
    taglineKo: '1909 원화 리마스터 원카드·쓰리카드 뽑기 & 속마음·재물 해석 백과',
    ctaKo: '무료 타로 뽑기',
    domain: 'tarot.fruitsbasket.kr',
    url: 'https://tarot.fruitsbasket.kr',
    hosts: ['tarot.fruitsbasket.kr'],
    bg: '#fffbeb',
    border: '#f5d47a',
    accent: '#92400e',
    badgeBg: '#18181b',
    badgeFg: '#f59e0b',
    iconPathD:
      'M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm6 4.5l1.6 3.9 3.9 1.6-3.9 1.6L12 17.5l-1.6-3.9L6.5 12l3.9-1.6L12 6.5z',
  },
];

function formatViewsKo(monthlyViews, fallbackBadgeKo) {
  if (!Number.isFinite(monthlyViews) || monthlyViews < MIN_DISPLAY_VIEWS) {
    return fallbackBadgeKo;
  }
  if (monthlyViews >= 10_000) {
    const man = Math.floor(monthlyViews / 1_000) / 10;
    return `월 ${man.toFixed(man % 1 === 0 ? 0 : 1)}만+회 이용`;
  }
  const floored = Math.floor(monthlyViews / 100) * 100;
  return `월 ${floored.toLocaleString('ko-KR')}+회 이용`;
}

async function fetchCloudflareTraffic(apiToken) {
  const now = new Date();
  const since29d = new Date(now.getTime() - 29 * 24 * 3600 * 1000).toISOString();
  const since7d = new Date(now.getTime() - 7 * 24 * 3600 * 1000).toISOString();

  const query = `
    query($zoneTag: string!, $since29d: Time!, $since7d: Time!) {
      viewer {
        zones(filter: { zoneTag: $zoneTag }) {
          monthly: httpRequestsAdaptiveGroups(
            limit: 200
            filter: { datetime_geq: $since29d, requestSource: "eyeball" }
            orderBy: [count_DESC]
          ) {
            count
            dimensions { clientRequestHTTPHost }
          }
          weekly: httpRequestsAdaptiveGroups(
            limit: 200
            filter: { datetime_geq: $since7d, requestSource: "eyeball" }
            orderBy: [count_DESC]
          ) {
            count
            dimensions { clientRequestHTTPHost }
          }
        }
      }
    }
  `;

  const res = await fetch('https://api.cloudflare.com/client/v4/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      variables: { zoneTag: ZONE_TAG, since29d, since7d },
    }),
  });

  if (!res.ok) throw new Error(`Cloudflare GraphQL HTTP ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) {
    throw new Error(`Cloudflare GraphQL error: ${JSON.stringify(json.errors)}`);
  }

  const zone = json.data?.viewer?.zones?.[0];
  const monthlyByHost = new Map();
  const weeklyByHost = new Map();

  for (const row of zone?.monthly ?? []) {
    const host = String(row.dimensions?.clientRequestHTTPHost ?? '')
      .split(':')[0]
      .toLowerCase();
    monthlyByHost.set(host, (monthlyByHost.get(host) ?? 0) + Number(row.count ?? 0));
  }

  for (const row of zone?.weekly ?? []) {
    const host = String(row.dimensions?.clientRequestHTTPHost ?? '')
      .split(':')[0]
      .toLowerCase();
    weeklyByHost.set(host, (weeklyByHost.get(host) ?? 0) + Number(row.count ?? 0));
  }

  const scored = SERVICES.map((svc) => {
    const m = svc.hosts.reduce((acc, h) => acc + (monthlyByHost.get(h) ?? 0), 0);
    const w = svc.hosts.reduce((acc, h) => acc + (weeklyByHost.get(h) ?? 0), 0);
    const isSurging = m > 0 && w / m >= 0.7;
    return {
      id: svc.id,
      monthlyViews: m,
      weeklyViews: w,
      fallbackBadgeKo: isSurging ? '시즌 급상승 ▲' : '신규 오픈',
      fallbackBadgeEn: isSurging ? 'Seasonal ▲' : 'New',
    };
  }).sort((a, b) => b.monthlyViews - a.monthlyViews || b.weeklyViews - a.weeklyViews);

  return scored.map((item, idx) => ({
    id: item.id,
    rank: idx + 1,
    monthlyViews: item.monthlyViews,
    weeklyViews: item.weeklyViews,
    fallbackBadgeKo: idx === 0 ? '인기 1위' : item.fallbackBadgeKo,
    fallbackBadgeEn: idx === 0 ? '#1 Popular' : item.fallbackBadgeEn,
  }));
}

function renderBannerGridHtml() {
  return SERVICES.map(
    (svc) => `        <li class="palette-banner-item">
          <a class="palette-banner" href="${svc.url}" style="--svc-bg:${svc.bg};--svc-border:${svc.border};--svc-accent:${svc.accent};--svc-badge-bg:${svc.badgeBg};--svc-badge-fg:${svc.badgeFg}">
            <div class="palette-banner-top">
              <span class="palette-emblem" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="${svc.iconPathD}"/></svg>
              </span>
              <span class="palette-cta-pill">${svc.ctaKo} →</span>
            </div>
            <div class="palette-banner-body">
              <strong class="palette-name">${svc.nameKo}</strong>
              <p class="palette-tagline">${svc.taglineKo}</p>
            </div>
            <span class="palette-domain">${svc.domain}</span>
          </a>
        </li>`,
  ).join('\n');
}

function renderStaticRankingRowsHtml(rankings) {
  const svcMap = new Map(SERVICES.map((s) => [s.id, s]));
  return rankings
    .map((r) => {
      const svc = svcMap.get(r.id);
      if (!svc) return '';
      const metric = formatViewsKo(r.monthlyViews, r.fallbackBadgeKo);
      const isTop3 = r.rank <= 3;
      return `          <li class="rank-row-item">
            <a class="rank-row" href="${svc.url}">
              <span class="rank-left">
                <span class="rank-num${isTop3 ? ' rank-num--top' : ''}">${r.rank}</span>
                <span class="rank-mini-badge" style="background:${svc.badgeBg};color:${svc.badgeFg}" aria-hidden="true">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="${svc.iconPathD}"/></svg>
                </span>
                <span class="rank-titles">
                  <strong class="rank-name">${svc.nameKo}</strong>
                  <span class="rank-tagline">${svc.taglineKo}</span>
                </span>
              </span>
              <span class="rank-metric">${metric}</span>
            </a>
          </li>`;
    })
    .filter(Boolean)
    .join('\n');
}

function replaceBlock(html, startMarker, endMarker, innerHtml, indent = '        ') {
  const sIdx = html.indexOf(startMarker);
  const eIdx = html.indexOf(endMarker);
  if (sIdx < 0 || eIdx <= sIdx) return html;
  return (
    html.slice(0, sIdx + startMarker.length) +
    '\n' +
    innerHtml +
    '\n' +
    indent +
    html.slice(eIdx)
  );
}

async function main() {
  const existing = JSON.parse(fs.readFileSync(rankingJsonPath, 'utf8'));
  const useExisting = process.argv.includes('--from-existing');
  const token = process.env.CLOUDFLARE_API_TOKEN;

  let rankings = existing.rankings;
  let updatedAt = existing.updatedAt;

  if (!useExisting && token) {
    rankings = await fetchCloudflareTraffic(token);
    updatedAt = new Date().toISOString().slice(0, 10);
  }

  const nextFeed = {
    ...existing,
    updatedAt,
    minDisplayViews: MIN_DISPLAY_VIEWS,
    rankings,
  };

  fs.writeFileSync(rankingJsonPath, `${JSON.stringify(nextFeed, null, 2)}\n`, 'utf8');

  let html = fs.readFileSync(indexHtmlPath, 'utf8');
  html = replaceBlock(
    html,
    '<!-- BANNER_GRID_START -->',
    '<!-- BANNER_GRID_END -->',
    renderBannerGridHtml(),
    '      ',
  );
  html = replaceBlock(
    html,
    '<!-- RANKING_LIST_START -->',
    '<!-- RANKING_LIST_END -->',
    renderStaticRankingRowsHtml(rankings),
    '        ',
  );
  fs.writeFileSync(indexHtmlPath, html, 'utf8');

  console.log(`Generated ${SERVICES.length} color-paletted banners + TOP ${rankings.length} leaderboard.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
