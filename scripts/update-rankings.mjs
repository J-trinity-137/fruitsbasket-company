import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Automated Cloudflare Zone Analytics -> `ranking.json` + Static HTML Leaderboard Updater
 *
 * Usage:
 *   1) Live Cloudflare GraphQL fetch (GitHub Actions daily cron or manual CLI):
 *      CLOUDFLARE_API_TOKEN=... node scripts/update-rankings.mjs
 *   2) Offline / deterministic rebuild from current `ranking.json`:
 *      node scripts/update-rankings.mjs --from-existing
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const rankingJsonPath = path.join(rootDir, 'ranking.json');
const indexHtmlPath = path.join(rootDir, 'index.html');

const ZONE_TAG = process.env.CF_ZONE_TAG || '4308e1b9c247d2f9b5db0f7c7cf7e3b5';
const MIN_DISPLAY_VIEWS = 1_000;

const SERVICES = [
  {
    id: 'calc',
    category: 'finance',
    badgeBg: '#1d4ed8',
    badgeFg: '#ffffff',
    iconShortKo: '실수령',
    nameKo: '실수령 · 세금 계산기',
    domain: 'calc.fruitsbasket.kr',
    url: 'https://calc.fruitsbasket.kr',
    hosts: ['calc.fruitsbasket.kr'],
  },
  {
    id: 'procut',
    category: 'education',
    badgeBg: '#1e3a8a',
    badgeFg: '#ffffff',
    iconShortKo: '입결컷',
    nameKo: '간호 · 보건 · 전문대 입결 등급컷 검색기',
    domain: 'procut.fruitsbasket.kr',
    url: 'https://procut.fruitsbasket.kr',
    hosts: ['procut.fruitsbasket.kr', 'ipsi.fruitsbasket.kr'],
  },
  {
    id: 'susi',
    category: 'education',
    badgeBg: '#1e3a8a',
    badgeFg: '#ffffff',
    iconShortKo: '수시컷',
    nameKo: '전국 대학 수시 수능최저 · 내신 등급컷 검색기',
    domain: 'susi.fruitsbasket.kr',
    url: 'https://susi.fruitsbasket.kr',
    hosts: ['susi.fruitsbasket.kr', 'mincut.fruitsbasket.kr'],
  },
  {
    id: 'jeongsi',
    category: 'education',
    badgeBg: '#1e3a8a',
    badgeFg: '#ffffff',
    iconShortKo: '정시컷',
    nameKo: '전국 대학 정시 백분위 등급컷 · 충원율 검색기',
    domain: 'jeongsi.fruitsbasket.kr',
    url: 'https://jeongsi.fruitsbasket.kr',
    hosts: ['jeongsi.fruitsbasket.kr'],
  },
  {
    id: 'special',
    category: 'education',
    badgeBg: '#1e3a8a',
    badgeFg: '#ffffff',
    iconShortKo: '특별전형',
    nameKo: '전국 대입 특별전형 자격 · 등급컷 검색기',
    domain: 'special.fruitsbasket.kr',
    url: 'https://special.fruitsbasket.kr',
    hosts: ['special.fruitsbasket.kr'],
  },
  {
    id: 'idaeum',
    category: 'education',
    badgeBg: '#314f40',
    badgeFg: '#ffffff',
    iconShortKo: '다문화',
    nameKo: '다문화 · 외국인 초중고 · 대입 특별전형 검색기',
    domain: 'idaeum.fruitsbasket.kr',
    url: 'https://idaeum.fruitsbasket.kr',
    hosts: ['idaeum.fruitsbasket.kr'],
  },
  {
    id: 'imyong',
    category: 'education',
    badgeBg: '#1e3a8a',
    badgeFg: '#ffffff',
    iconShortKo: '임용',
    nameKo: '교원임용 시험 기출 · 구조화 학습',
    domain: 'imyong.fruitsbasket.kr',
    url: 'https://imyong.fruitsbasket.kr',
    hosts: ['imyong.fruitsbasket.kr'],
  },
  {
    id: 'tarot',
    category: 'fortune',
    badgeBg: '#141416',
    badgeFg: '#f59e0b',
    iconShortKo: '타로78',
    nameKo: '무료 타로 · 78장 카드 해석 백과',
    domain: 'tarot.fruitsbasket.kr',
    url: 'https://tarot.fruitsbasket.kr',
    hosts: ['tarot.fruitsbasket.kr'],
  },
  {
    id: 'mango',
    category: 'fortune',
    badgeBg: '#f59e0b',
    badgeFg: '#09090b',
    iconShortKo: '사주',
    nameKo: '무료 만세력 · 사주 명리 풀이 (망고사주)',
    domain: 'mango.fruitsbasket.kr',
    url: 'https://mango.fruitsbasket.kr',
    hosts: ['mango.fruitsbasket.kr'],
  },
  {
    id: 'inhouse',
    category: 'fortune',
    badgeBg: '#141416',
    badgeFg: '#f59e0b',
    iconShortKo: '운세',
    nameKo: '만세력 사주 · 운세 리포트 (IN–HOUSE)',
    domain: 'inhouse.fruitsbasket.kr',
    url: 'https://inhouse.fruitsbasket.kr',
    hosts: ['inhouse.fruitsbasket.kr'],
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

  if (!res.ok) {
    throw new Error(`Cloudflare GraphQL HTTP ${res.status}`);
  }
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
                <span class="rank-mini-badge" style="background:${svc.badgeBg};color:${svc.badgeFg}" aria-hidden="true">${svc.iconShortKo}</span>
                <span class="rank-titles">
                  <strong class="rank-name">${svc.nameKo}</strong>
                  <span class="rank-domain">${svc.domain}</span>
                </span>
              </span>
              <span class="rank-metric">${metric}</span>
            </a>
          </li>`;
    })
    .filter(Boolean)
    .join('\n');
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

  const html = fs.readFileSync(indexHtmlPath, 'utf8');
  const startMarker = '<!-- RANKING_LIST_START -->';
  const endMarker = '<!-- RANKING_LIST_END -->';
  const sIdx = html.indexOf(startMarker);
  const eIdx = html.indexOf(endMarker);

  if (sIdx >= 0 && eIdx > sIdx) {
    const rendered = renderStaticRankingRowsHtml(rankings);
    const updatedHtml =
      html.slice(0, sIdx + startMarker.length) +
      '\n' +
      rendered +
      '\n          ' +
      html.slice(eIdx);
    fs.writeFileSync(indexHtmlPath, updatedHtml, 'utf8');
  }

  console.log(`Updated ranking.json & index.html static TOP ${rankings.length} leaderboard (${updatedAt}).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
