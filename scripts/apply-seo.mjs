import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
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
      '후르츠 바스켓 · FRUITS BASKET — 무료 웹·모바일 계산기·입시·자격증·타로 유틸리티 허브',
    description:
      '후르츠 바스켓(FRUITS BASKET)은 누구나 2번의 터치 안에 이해할 수 있는 무료 웹·모바일 유틸리티로 만드는 대한민국의 앱·웹서비스 개발 사업체입니다.',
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

fs.writeFileSync(
  path.join(rootDir, 'sitemap.xml'),
  buildSitemapXml([
    { loc: 'https://fruitsbasket.kr/', lastmod: TODAY },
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
    extraSitemapUrls: FRUITS_BASKET_FAMILY_SERVICES.map(
      (s) => `${s.url.replace(/\/+$/, '')}/sitemap.xml`,
    ),
  }),
  'utf8',
);

fs.writeFileSync(
  path.join(rootDir, 'llms.txt'),
  buildLlmsTxt({
    siteName: SITE_NAME,
    siteOrigin: SITE_ORIGIN,
    tagline:
      '누구나 2번의 터치 안에 이해할 수 있는 무료 웹·모바일 유틸리티로 만드는 대한민국의 앱·웹서비스 개발 사업체입니다.',
    routes: [
      {
        url: 'https://fruitsbasket.kr/',
        title: '후르츠 바스켓 공식 서비스 허브 및 월간 순위표',
        summary: '10대 무료 국내 웹 유틸리티 및 글로벌 앱 공식 디렉토리',
      },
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

console.log('Applied full SEO head tags, sitemap.xml, robots.txt, and llms.txt to fruitsbasket-company.');
