import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  FRUITS_BASKET_ADSENSE_CLIENT,
  buildGoogleAdsTxt,
} from '../../app-kit/packages/core/src/businessInfo.ts';
import { FRUITS_BASKET_FAMILY_SERVICES } from '../../app-kit/packages/core/src/familyDirectory.ts';
import {
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  escapeHtmlAttr,
  injectSeoIntoHtmlTemplate,
  normalizeCanonicalUrl,
} from '../../app-kit/packages/core/src/seoEngine.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const COMPANY_DIR = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(COMPANY_DIR, '..');
const OUT_DIR = path.join(COMPANY_DIR, 'dist-unified');
const SITE_ORIGIN = 'https://fruitsbasket.kr';
const TODAY = new Date().toISOString().slice(0, 10);

/**
 * Canonical 58-app registry mapping local workspace directory -> unified subpath slug
 * (`https://fruitsbasket.kr/<slug>/`).
 */
export const UNIFIED_APPS = [
  { dir: 'jeongsi-search', slug: 'jeongsi', spaSubroutes: true },
  { dir: 'mincut-jjang', slug: 'susi', spaSubroutes: true },
  { dir: 'ipsi-jjang', slug: 'procut', spaSubroutes: true },
  { dir: 'special-search', slug: 'special', spaSubroutes: true },
  { dir: 'tarot-jjang', slug: 'tarot', spaSubroutes: true },
  { dir: 'manseryeok-hub', slug: 'fortune', spaSubroutes: true },
  { dir: 'tojeong-hub', slug: 'tojeong', spaSubroutes: true },
  { dir: 'contest-radar', slug: 'contest', spaSubroutes: true },
  { dir: 'ai-radar', slug: 'airadar', spaSubroutes: true },
  { dir: 'gov-support', slug: 'gov', spaSubroutes: true },
  { dir: 'startup-cal', slug: 'startup', spaSubroutes: true },
  { dir: 'lh-housing', slug: 'lh', spaSubroutes: true },
  { dir: 'cert-schedule', slug: 'cert', spaSubroutes: true },
  { dir: 'k-calc', slug: 'calc', spaSubroutes: true },
  { dir: 'tax-refund-33', slug: 'freelance', spaSubroutes: true },
  { dir: 'gongmuwon-pay', slug: 'gongmuwon', spaSubroutes: true },
  { dir: 'teacher-pay', slug: 'teacher', spaSubroutes: false },
  { dir: 'silup-calc', slug: 'silup', spaSubroutes: true },
  { dir: 'yangdo-tax', slug: 'yangdo', spaSubroutes: false },
  { dir: 'dsr-calc', slug: 'dsr', spaSubroutes: false },
  { dir: 'nhis-calc', slug: 'nhis', spaSubroutes: false },
  { dir: 'irp-calc', slug: 'irp', spaSubroutes: false },
  { dir: 'yeoncha-calc', slug: 'yeoncha', spaSubroutes: false },
  { dir: 'alba-calc', slug: 'alba', spaSubroutes: false },
  { dir: 'child-gift', slug: 'gift', spaSubroutes: true },
  { dir: 'biz-support', slug: 'biz', spaSubroutes: true },
  { dir: 'rent-safety', slug: 'rent', spaSubroutes: true },
  { dir: 'apt-deal', slug: 'deal', spaSubroutes: false },
  { dir: 'apt-subscription', slug: 'apt', spaSubroutes: true },
  { dir: 'bid-calc', slug: 'bid', spaSubroutes: false },
  { dir: 'biz-check', slug: 'bizcheck', spaSubroutes: true },
  { dir: 'cert-exam', slug: 'exam', spaSubroutes: false },
  { dir: 'biz-survive', slug: 'survive', spaSubroutes: false },
  { dir: 'ev-subsidy', slug: 'ev', spaSubroutes: false },
  { dir: 'event-safety', slug: 'safety', spaSubroutes: false },
  { dir: 'fire-calc', slug: 'fire', spaSubroutes: true },
  { dir: 'forest-camp', slug: 'camp', spaSubroutes: false },
  { dir: 'marathon-pace', slug: 'run', spaSubroutes: true },
  { dir: 'medi-night', slug: 'medi', spaSubroutes: false },
  { dir: 'menu-margin', slug: 'menu', spaSubroutes: false },
  { dir: 'nongyak-calc', slug: 'nongyak', spaSubroutes: false },
  { dir: 'ocean-tide', slug: 'ocean', spaSubroutes: true },
  { dir: 'onbid-calc', slug: 'onbid', spaSubroutes: false },
  { dir: 'pension-company', slug: 'company', spaSubroutes: true },
  { dir: 's2b-calc', slug: 's2b', spaSubroutes: false },
  { dir: 'scholar-calc', slug: 'scholar', spaSubroutes: false },
  { dir: 'school-grade', slug: 'school', spaSubroutes: false },
  { dir: 'store-beps', slug: 'area', spaSubroutes: false },
  { dir: 'text-tools', slug: 'text', spaSubroutes: true },
  { dir: 'kid-growth', slug: 'growth', spaSubroutes: false },
  { dir: 'stage-hub', slug: 'concert', spaSubroutes: false },
  { dir: 'trot-schedule', slug: 'trot', spaSubroutes: false },
  { dir: 'food-wholesale', slug: 'sise', spaSubroutes: false },
  { dir: 'flower-auction', slug: 'flower', spaSubroutes: false },
  { dir: 'gold-price', slug: 'gold', spaSubroutes: false },
  { dir: 'grocery-price', slug: 'mart', spaSubroutes: false },
  { dir: 'seafood-price', slug: 'seafood', spaSubroutes: false },
  { dir: 'livestock-price', slug: 'livestock', spaSubroutes: false },
  { dir: 'material-price', slug: 'material', spaSubroutes: false },
  { dir: 'scrap-price', slug: 'scrap', spaSubroutes: false },
  { dir: 'kvisa-path', slug: 'idaeum', spaSubroutes: false },
  { dir: 'imyong/app', slug: 'imyong', spaSubroutes: false },
];

const SKIP_SUBAPP_ROOT_FILES = new Set([
  'robots.txt',
  'ads.txt',
  'sitemap.xml',
  'llms.txt',
  '_redirects',
  '_headers',
]);

function copyDirRecursive(src, dst, { skipRootFiles = new Set() } = {}, isRoot = true) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (isRoot && skipRootFiles.has(entry.name)) continue;
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(s, d, { skipRootFiles }, false);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}

const CATEGORY_TO_SCHEMA = {
  finance: 'FinanceApplication',
  education: 'EducationalApplication',
  public: 'UtilitiesApplication',
  market: 'UtilitiesApplication',
  fortune: 'LifestyleApplication',
};

const serviceById = new Map(FRUITS_BASKET_FAMILY_SERVICES.map((s) => [s.id, s]));

// 1. Clean & create dist-unified/
fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

// 2. Copy root company hub files + howto/ + 7-language global guides + assets/
//    (Legacy /seoul/* is intentionally omitted from static files so 301 -> /en/* fires cleanly!)
const ROOT_FILES = [
  'index.html',
  'styles.css',
  'howto.css',
  'global-tools.js',
  'salgu.html',
  'privacy.html',
  'terms.html',
  'ranking.json',
  'ad-config.json',
  'ads.txt',
  '_headers',
];
for (const f of ROOT_FILES) {
  const src = path.join(COMPANY_DIR, f);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(OUT_DIR, f));
}
for (const d of ['assets', 'apps', 'howto', 'en', 'ja', 'zh-hant', 'zh-hans', 'th', 'vi', 'id']) {
  const src = path.join(COMPANY_DIR, d);
  if (fs.existsSync(src)) copyDirRecursive(src, path.join(OUT_DIR, d));
}

// 3. Collect sitemap URLs starting with root + Korean How-To (11) + 7-Language Global (77) + legal
const sitemapMap = new Map();
const addSitemapUrl = (loc) => {
  sitemapMap.set(loc, TODAY);
};

addSitemapUrl('https://fruitsbasket.kr/');
const howtoRoutesPath = path.join(__dirname, 'howto-routes.json');
const howtoRoutes = fs.existsSync(howtoRoutesPath)
  ? JSON.parse(fs.readFileSync(howtoRoutesPath, 'utf8'))
  : [];
for (const r of howtoRoutes) {
  addSitemapUrl(r.url);
}
const globalRoutesPath = path.join(__dirname, 'global-routes.json');
const globalRoutes = fs.existsSync(globalRoutesPath)
  ? JSON.parse(fs.readFileSync(globalRoutesPath, 'utf8'))
  : [];
for (const r of globalRoutes) {
  addSitemapUrl(r.url);
}
const appRoutesPath = path.join(__dirname, 'app-routes.json');
const appRoutes = fs.existsSync(appRoutesPath)
  ? JSON.parse(fs.readFileSync(appRoutesPath, 'utf8'))
  : [];
for (const r of appRoutes) {
  addSitemapUrl(r.url);
}
addSitemapUrl('https://fruitsbasket.kr/salgu');
addSitemapUrl('https://fruitsbasket.kr/privacy');
addSitemapUrl('https://fruitsbasket.kr/terms');

// 4. Mount all 58 built apps into dist-unified/<slug>/
const rootOgImage = path.join(COMPANY_DIR, 'assets', 'og-image.png');
const spaFallbacks = [];

for (const app of UNIFIED_APPS) {
  const srcDist = path.join(WORKSPACE_ROOT, app.dir, 'dist');
  if (!fs.existsSync(srcDist)) {
    throw new Error(`Missing built dist/ for ${app.dir} (${srcDist})`);
  }
  const targetDir = path.join(OUT_DIR, app.slug);
  copyDirRecursive(srcDist, targetDir, { skipRootFiles: SKIP_SUBAPP_ROOT_FILES }, true);

  // Ensure og-image.png exists inside dist-unified/<slug>/
  const appOg = path.join(targetDir, 'og-image.png');
  if (!fs.existsSync(appOg) && fs.existsSync(rootOgImage)) {
    fs.copyFileSync(rootOgImage, appOg);
  }

  // Check if the app has an SSG prerender script; if not, enrich index.html with unified SEO tags + crawlable H1
  const hasSsgScript = fs.existsSync(path.join(WORKSPACE_ROOT, app.dir, 'scripts', 'prerender-ssg.mjs'));
  const srcSitemap = path.join(srcDist, 'sitemap.xml');
  if (hasSsgScript && fs.existsSync(srcSitemap)) {
    const xml = fs.readFileSync(srcSitemap, 'utf8');
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
    for (const loc of locs) {
      if (!loc.startsWith(`${SITE_ORIGIN}/${app.slug}`)) {
        throw new Error(`Unexpected sitemap URL in ${app.dir}: ${loc}`);
      }
      addSitemapUrl(loc);
    }
  } else {
    const svc = serviceById.get(app.slug);
    const idxFile = path.join(targetDir, 'index.html');
    const rawHtml = fs.readFileSync(idxFile, 'utf8');
    const appOrigin = `${SITE_ORIGIN}/${app.slug}`;
    const title = svc ? `${svc.nameKo} — ${svc.taglineKo} | 후르츠 바스켓` : `${app.slug} | 후르츠 바스켓`;
    const description = svc ? svc.summaryKo : `${app.slug} 무료 유틸리티 | 후르츠 바스켓`;
    const bodyHtml = svc
      ? `<main style="max-width:46rem;margin:0 auto;padding:24px 20px;line-height:1.65;"><h1>${escapeHtmlAttr(svc.nameKo)}</h1><p>${escapeHtmlAttr(svc.taglineKo)}</p><p>${escapeHtmlAttr(svc.summaryKo)}</p><p><a href="/">후르츠 바스켓 전체 무료 도구 허브로 돌아가기</a></p></main>`
      : `<main><h1>${escapeHtmlAttr(title)}</h1></main>`;

    const enriched = injectSeoIntoHtmlTemplate(rawHtml, {
      siteOrigin: appOrigin,
      siteName: svc ? svc.nameKo : '후르츠 바스켓',
      route: '',
      title,
      description,
      appCategory: svc ? CATEGORY_TO_SCHEMA[svc.category] ?? 'UtilitiesApplication' : 'UtilitiesApplication',
      bodyHtml,
    });
    fs.writeFileSync(idxFile, enriched, 'utf8');
    addSitemapUrl(normalizeCanonicalUrl(appOrigin, ''));
  }

  if (app.spaSubroutes) {
    spaFallbacks.push(`/${app.slug}/* /${app.slug}/index.html 200`);
  }
}

// 5. Write unified sitemap.xml, robots.txt, ads.txt, llms.txt, _redirects
const sitemapEntries = [...sitemapMap.entries()].map(([loc, lastmod]) => ({ loc, lastmod }));
fs.writeFileSync(path.join(OUT_DIR, 'sitemap.xml'), buildSitemapXml(sitemapEntries), 'utf8');

fs.writeFileSync(
  path.join(OUT_DIR, 'robots.txt'),
  buildRobotsTxt({ siteOrigin: SITE_ORIGIN }),
  'utf8',
);

const adsTxtContent = buildGoogleAdsTxt(FRUITS_BASKET_ADSENSE_CLIENT);
if (adsTxtContent) {
  fs.writeFileSync(path.join(OUT_DIR, 'ads.txt'), adsTxtContent, 'utf8');
  fs.writeFileSync(path.join(OUT_DIR, 'app-ads.txt'), adsTxtContent, 'utf8');
}

fs.writeFileSync(
  path.join(OUT_DIR, 'llms.txt'),
  buildLlmsTxt({
    siteName: '후르츠 바스켓 · FRUITS BASKET',
    siteOrigin: SITE_ORIGIN,
    tagline:
      '세금·금융, 대학 입시(정시·수시·전문대·특별전형·이다음·임용), 물때표·시세·공연, 정통 만세력·신토정비결·78장 타로 및 7개 언어 방한 한국 여행 계산기·가이드를 단일 도메인(fruitsbasket.kr)에서 무료로 제공하는 유틸리티 플랫폼입니다.',
    routes: [
      {
        url: 'https://fruitsbasket.kr/',
        title: '후르츠 바스켓 무료 계산기 · 조회 도구 67선 & Google Play 모바일 앱 23종 허브',
        summary: '67종 무료 국내 웹 유틸리티, 23종 Google Play Android 앱 및 7개 언어(en/ja/zh-hant/zh-hans/th/vi/id) 방한 한국 가이드 통합 허브',
      },
      {
        url: 'https://play.google.com/store/apps/dev?id=5714852458849310162',
        title: 'FRUITS BASKET Google Play 공식 개발자 스토어 (23종 Android 앱)',
        summary: '국내 실시간 시세 6종, 살구(KIIP), 코지보카, Philora, MARIQ 및 미국 자격·면허 시험(US Citizenship·DMV·CDL·FAA Part 107·ASVAB·Ham Radio)·글로벌 유틸리티 무료 Android 앱',
      },
      ...appRoutes.map((r) => ({ url: r.url, title: r.title, summary: r.summary })),
      ...howtoRoutes.map((r) => ({ url: r.url, title: r.title, summary: r.summary })),
      ...globalRoutes.map((r) => ({ url: r.url, title: r.title, summary: r.summary })),
      ...FRUITS_BASKET_FAMILY_SERVICES.map((s) => ({
        url: s.url,
        title: s.nameKo,
        summary: s.taglineKo,
      })),
    ],
  }),
  'utf8',
);

const hasGlobalEn = fs.existsSync(path.join(OUT_DIR, 'en', 'index.html'));
const langRedirects = hasGlobalEn
  ? [
      '# Legacy /seoul -> /en 301 permanent redirects (zero SEO loss)',
      '/seoul /en/ 301',
      '/seoul/ /en/ 301',
      '/seoul/* /en/:splat 301',
    ]
  : [
      '# Temporary /en -> /seoul bridge until 7-language Phase 2 static build deploys',
      '/en /seoul/ 302',
      '/en/ /seoul/ 302',
    ];

fs.writeFileSync(
  path.join(OUT_DIR, '_redirects'),
  [
    ...langRedirects,
    '',
    '# Play Store website alias redirect (/wholesale -> /sise)',
    '/wholesale /sise/ 301',
    '/wholesale/ /sise/ 301',
    '',
    '# Per-app SPA fallbacks (Cloudflare Pages always serves existing static files first)',
    ...spaFallbacks,
    '',
  ].join('\n'),
  'utf8',
);

// 6. Compute final capacity metrics against Cloudflare Pages limits (20,000 files / 25 MiB max file)
let totalFiles = 0;
let totalBytes = 0;
let maxFileBytes = 0;
let maxFilePath = '';

function measure(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      measure(p);
    } else {
      totalFiles++;
      const sz = fs.statSync(p).size;
      totalBytes += sz;
      if (sz > maxFileBytes) {
        maxFileBytes = sz;
        maxFilePath = path.relative(OUT_DIR, p);
      }
    }
  }
}
measure(OUT_DIR);

console.log(
  JSON.stringify(
    {
      mountedApps: UNIFIED_APPS.length,
      sitemapUrls: sitemapEntries.length,
      spaFallbackRules: spaFallbacks.length,
      totalFiles,
      cloudflareFileCapPct: `${((totalFiles / 20000) * 100).toFixed(1)}%`,
      totalMB: Number((totalBytes / 1048576).toFixed(2)),
      maxFileMB: Number((maxFileBytes / 1048576).toFixed(2)),
      maxFilePath,
    },
    null,
    2,
  ),
);

if (totalFiles >= 20000) {
  throw new Error(`Exceeded Cloudflare Pages 20,000-file limit: ${totalFiles}`);
}
if (maxFileBytes >= 25 * 1024 * 1024) {
  throw new Error(`Exceeded Cloudflare Pages 25 MiB single-file limit: ${maxFilePath} (${maxFileBytes})`);
}
