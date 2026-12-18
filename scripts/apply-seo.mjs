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
  injectSeoIntoHtmlTemplate,
} from '../../app-kit/packages/core/src/seoEngine.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const SITE_ORIGIN = 'https://fruitsbasket.kr';
const SITE_NAME = '후르츠 바스켓 · FRUITS BASKET';
const OG_IMAGE = 'https://fruitsbasket.kr/assets/og-image.png';
const TODAY = new Date().toISOString().slice(0, 10);

const STATIC_PAGES = [
  {
    file: 'index.html',
    route: '',
    title:
      '후르츠 바스켓 · FRUITS BASKET — 2027 정시 합격예측 · 수능 기출문제은행 · 무료 도구 67종 & Android 앱 23종',
    description:
      '2027 정시 합격예측(가·나·다군 배치·6·9·수능 등급컷·PDF 리포트)과 수능·모의고사 기출문제은행(무료 PDF·HWP), 실시간 시세·세금·금융 67종 무료 웹 도구 및 23종 Google Play 앱을 회원가입 없이 바로 이용하세요.',
  },
  {
    file: 'salgu.html',
    route: 'salgu',
    title: '살구 (SALGU) — 사회통합프로그램(KIIP) 무료 시험대비 앱 · Google Play 출시',
    description:
      '살구는 한국 체류 이주민을 위한 무료 사회통합프로그램(KIIP) 시험 대비 모바일 앱입니다. Google Play에서 무료 설치하고 한국어·한국사회 이해 문제 연습과 실전 모의고사를 바로 시작하세요.',
  },
  {
    file: 'privacy.html',
    route: 'privacy',
    title: '통합 개인정보처리방침 · 후르츠 바스켓 (FRUITS BASKET)',
    description:
      '후르츠 바스켓(FRUITS BASKET) 공식 웹사이트 및 산하 무료 유틸리티 서브도메인·모바일 앱의 로컬 우선(Local-First) 개인정보처리방침 안내입니다.',
  },
  {
    file: 'terms.html',
    route: 'terms',
    title: '서비스 이용약관 · 후르츠 바스켓 (FRUITS BASKET)',
    description:
      '후르츠 바스켓(FRUITS BASKET)이 제공하는 무료 웹·모바일 계산기, 입시·자격증 조회, 타로·운세 유틸리티 서비스의 통합 이용약관 및 면책 고지입니다.',
  },
];

for (const page of STATIC_PAGES) {
  const filePath = path.join(rootDir, page.file);
  const rawHtml = fs.readFileSync(filePath, 'utf8');
  const updatedHtml = injectSeoIntoHtmlTemplate(rawHtml, {
    siteOrigin: SITE_ORIGIN,
    siteName: SITE_NAME,
    route: page.route,
    title: page.title,
    description: page.description,
    ogImageUrl: OG_IMAGE,
  });
  fs.writeFileSync(filePath, updatedHtml, 'utf8');
}

const howtoRoutesPath = path.join(__dirname, 'howto-routes.json');
const howtoRoutes = fs.existsSync(howtoRoutesPath)
  ? JSON.parse(fs.readFileSync(howtoRoutesPath, 'utf8'))
  : [];
const globalRoutesPath = path.join(__dirname, 'global-routes.json');
const globalRoutes = fs.existsSync(globalRoutesPath)
  ? JSON.parse(fs.readFileSync(globalRoutesPath, 'utf8'))
  : [];
const appRoutesPath = path.join(__dirname, 'app-routes.json');
const appRoutes = fs.existsSync(appRoutesPath)
  ? JSON.parse(fs.readFileSync(appRoutesPath, 'utf8'))
  : [];

fs.writeFileSync(
  path.join(rootDir, 'sitemap.xml'),
  buildSitemapXml([
    { loc: 'https://fruitsbasket.kr/', lastmod: TODAY },
    ...appRoutes.map((r) => ({ loc: r.url, lastmod: TODAY })),
    ...howtoRoutes.map((r) => ({ loc: r.url, lastmod: TODAY })),
    ...globalRoutes.map((r) => ({ loc: r.url, lastmod: TODAY })),
    { loc: 'https://fruitsbasket.kr/salgu', lastmod: TODAY },
    { loc: 'https://fruitsbasket.kr/privacy', lastmod: TODAY },
    { loc: 'https://fruitsbasket.kr/terms', lastmod: TODAY },
  ]),
  'utf8',
);

fs.writeFileSync(
  path.join(rootDir, 'robots.txt'),
  buildRobotsTxt({
    siteOrigin: SITE_ORIGIN,
  }),
  'utf8',
);

const adsTxtContent = buildGoogleAdsTxt(FRUITS_BASKET_ADSENSE_CLIENT);
if (adsTxtContent) {
  fs.writeFileSync(path.join(rootDir, 'ads.txt'), adsTxtContent, 'utf8');
}

fs.writeFileSync(
  path.join(rootDir, 'llms.txt'),
  buildLlmsTxt({
    siteName: SITE_NAME,
    siteOrigin: SITE_ORIGIN,
    tagline:
      '2027 정시 합격예측, 수능·모의고사 기출문제은행(PDF·HWP), 세금·금융, 실시간 시세 6종, 전국 물때표, 정통 만세력·78장 타로 등 67종 무료 웹 도구와 23종 Google Play Android 앱 스튜디오입니다.',
    routes: [
      {
        url: 'https://fruitsbasket.kr/',
        title: '후르츠 바스켓 — 2027 정시 합격예측 · 수능 기출문제은행 · 무료 도구 67선',
        summary: '2027 정시 합격예측, 수능 기출문제은행, 67종 무료 국내 웹 유틸리티 및 23종 Google Play Android 앱 공식 디렉토리',
      },
      {
        url: 'https://play.google.com/store/apps/dev?id=5714852458849310162',
        title: 'FRUITS BASKET Google Play 공식 개발자 스토어',
        summary: '무료 오프라인 Android 앱 23종 (국내 시세 6종, 살구 KIIP, 코지보카, Philora, MARIQ, 미국 자격시험 6종, 글로벌 유틸리티)',
      },
      ...appRoutes.map((r) => ({
        url: r.url,
        title: r.title,
        summary: r.summary,
      })),
      ...howtoRoutes.map((r) => ({
        url: r.url,
        title: r.title,
        summary: r.summary,
      })),
      ...FRUITS_BASKET_FAMILY_SERVICES.map((s) => ({
        url: s.url,
        title: s.nameKo,
        summary: s.taglineKo,
      })),
      {
        url: 'https://inhouse.fruitsbasket.kr',
        title: 'IN–HOUSE (Global App)',
        summary: 'Sharp daily astrology, natal transits, and synastry for global readers.',
      },
    ],
  }),
  'utf8',
);

console.log(
  'Applied full SEO head tags, sitemap.xml, robots.txt, and llms.txt to fruitsbasket-company.',
);
