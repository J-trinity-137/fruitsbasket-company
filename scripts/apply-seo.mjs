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
      '후르츠 바스켓 · FRUITS BASKET — 무료 계산기 · 입시 · 물때 · 교통 · 타로 64종 허브',
    description:
      '후르츠 바스켓(FRUITS BASKET)은 세금·금융·건보·IRP, 정시·수시 입시, 전국 물때표, 기후동행카드·공항교통·KTX 계산기, 정통 사주·타로까지 회원가입 없이 바로 쓰는 64종 무료 웹 유틸리티 허브입니다.',
  },
  {
    file: 'salgu.html',
    route: 'salgu',
    title: '살구 — 사회통합프로그램(KIIP) 한국어·한국사회 무료 시험대비 앱 · 후르츠 바스켓',
    description:
      '살구는 한국 체류 이주민을 위한 무료 사회통합프로그램(KIIP) 시험 대비 모바일 앱입니다. 한국어·한국사회 이해 문제 연습과 실전 모의고사를 제공합니다.',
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

fs.writeFileSync(
  path.join(rootDir, 'sitemap.xml'),
  buildSitemapXml([
    { loc: 'https://fruitsbasket.kr/', lastmod: TODAY },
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
      '세금·금융, 대학 입시(정시·수시·전문대·특별전형), 전국 물때표, 서울·한국 교통 계산기, 정통 만세력·신토정비결·78장 타로 등 64종 무료 웹·모바일 유틸리티 스튜디오입니다.',
    routes: [
      {
        url: 'https://fruitsbasket.kr/',
        title: '후르츠 바스켓 무료 계산기 · 조회 도구 64선 허브',
        summary: '64종 무료 국내 웹 유틸리티, 다국어 서울 여행 가이드 및 글로벌 앱 공식 디렉토리',
      },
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
