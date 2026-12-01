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
  {
    id: 'gold',
    nameKo: '순금 1돈 · KRX 금시세 계산기',
    taglineKo: '한국거래소 순금 1g·1돈 실시간 시세 및 살 때·팔 때 공임·부가세 계산',
    ctaKo: '오늘 금시세 조회',
    domain: 'gold.fruitsbasket.kr',
    url: 'https://gold.fruitsbasket.kr',
    hosts: ['gold.fruitsbasket.kr'],
    bg: '#fffbeb',
    border: '#fcd34d',
    accent: '#92400e',
    badgeBg: '#92400e',
    badgeFg: '#ffffff',
    iconPathD:
      'M12 3L4 9l8 12 8-12-8-6zm0 3.2L16.6 9H7.4L12 6.2zM6.8 11h10.4L12 18.8 6.8 11z',
  },
  {
    id: 'sise',
    nameKo: '농수축산물 도매 · 가락시장 경매 시세',
    taglineKo: '가락시장·강서시장·전국 위판장 농산·수산·축산 실시간 경매가 & 1kg 비교',
    ctaKo: '도매 경매가 조회',
    domain: 'sise.fruitsbasket.kr',
    url: 'https://sise.fruitsbasket.kr',
    hosts: ['sise.fruitsbasket.kr'],
    bg: '#f0f5fa',
    border: '#bfdbfe',
    accent: '#1e3a5f',
    badgeBg: '#1e3a5f',
    badgeFg: '#ffffff',
    iconPathD:
      'M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z',
  },
  {
    id: 'flower',
    nameKo: '양재 화훼공판장 · 꽃 경매 시세',
    taglineKo: 'aT 화훼공판장 장미·국화·튤립 절화 1속 및 난·관엽 실시간 경매가격',
    ctaKo: '화훼 경매가 조회',
    domain: 'flower.fruitsbasket.kr',
    url: 'https://flower.fruitsbasket.kr',
    hosts: ['flower.fruitsbasket.kr'],
    bg: '#fdf2f8',
    border: '#fbcfe8',
    accent: '#9d174d',
    badgeBg: '#9d174d',
    badgeFg: '#ffffff',
    iconPathD:
      'M12 22c4.97 0 9-4.03 9-9-4.97 0-9 4.03-9 9zM5.6 10.25c0 1.38 1.12 2.5 2.5 2.5.53 0 1.01-.16 1.42-.44l-.02.19c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5l-.02-.19c.4.28.89.44 1.42.44 1.38 0 2.5-1.12 2.5-2.5 0-1-.59-1.85-1.43-2.25.84-.4 1.43-1.25 1.43-2.25 0-1.38-1.12-2.5-2.5-2.5-.53 0-1.01.16-1.42.44l.02-.19C14.5 2.12 13.38 1 12 1S9.5 2.12 9.5 3.5l.02.19c-.4-.28-.89-.44-1.42-.44-1.38 0-2.5 1.12-2.5 2.5 0 1 .59 1.85 1.43 2.25-.84.4-1.43 1.25-1.43 2.25zM12 5.5c1.38 0 2.5 1.12 2.5 2.5s-1.12 2.5-2.5 2.5S9.5 9.38 9.5 8s1.12-2.5 2.5-2.5zM3 13c0 4.97 4.03 9 9 9 0-4.97-4.03-9-9-9z',
  },
  {
    id: 'mart',
    nameKo: '오늘 장보기 · 마트 소매 물가 비교',
    taglineKo: '배추·사과·삼겹살·계란 전국 소매평균가 및 평년 대비 제철 특가 품목',
    ctaKo: '소매 물가 비교',
    domain: 'mart.fruitsbasket.kr',
    url: 'https://mart.fruitsbasket.kr',
    hosts: ['mart.fruitsbasket.kr'],
    bg: '#f0fdfa',
    border: '#99f6e4',
    accent: '#0f766e',
    badgeBg: '#0f766e',
    badgeFg: '#ffffff',
    iconPathD:
      'M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2zM7.16 14.26l.04-.12.94-1.7h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A.996.996 0 0 0 20.04 3H5.21l-.94-2H1v2h2l3.6 7.59-1.35 2.44C4.52 14.37 5.48 16 7 16h12v-2H7.42c-.14 0-.25-.11-.26-.24z',
  },
  {
    id: 'scrap',
    nameKo: '고철 · 구리 · 비철금속 시세 계산기',
    taglineKo: '철스크랩 중량A·구리(A동)·알루미늄·폐지 kg당 단가 및 중량 정산 계산',
    ctaKo: '고철·구리 계산',
    domain: 'scrap.fruitsbasket.kr',
    url: 'https://scrap.fruitsbasket.kr',
    hosts: ['scrap.fruitsbasket.kr'],
    bg: '#f8fafc',
    border: '#cbd5e1',
    accent: '#334155',
    badgeBg: '#475569',
    badgeFg: '#ffffff',
    iconPathD:
      'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l4.59-4.58L18 11l-6 6z',
  },
  {
    id: 'material',
    nameKo: '건설자재 · 철근 · 레미콘 단가 조회',
    taglineKo: '조달청·표준시장단가 기준 철근·레미콘·시멘트·석고보드 권역별 시세',
    ctaKo: '자재 단가 조회',
    domain: 'material.fruitsbasket.kr',
    url: 'https://material.fruitsbasket.kr',
    hosts: ['material.fruitsbasket.kr'],
    bg: '#f1f5f9',
    border: '#cbd5e1',
    accent: '#1e293b',
    badgeBg: '#334155',
    badgeFg: '#ffffff',
    iconPathD:
      'M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm5 15h-2v-6H9v6H7v-7.81l5-4.5 5 4.5V18z',
  },
  {
    id: 'growth',
    nameKo: '소아청소년 키 · 성장 백분위 계산기',
    taglineKo: '질병관리청(KDCA) 성장도표 또래 상위 % 곡선 & 부모 키 예상 성인키 계산',
    ctaKo: '성장 백분위 계산',
    domain: 'growth.fruitsbasket.kr',
    url: 'https://growth.fruitsbasket.kr',
    hosts: ['growth.fruitsbasket.kr'],
    bg: '#eefbf3',
    border: '#bbf7d0',
    accent: '#166534',
    badgeBg: '#15803d',
    badgeFg: '#ffffff',
    iconPathD:
      'M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4V7zm-1-5C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z',
  },
  {
    id: 'trot',
    nameKo: '전국 트로트 콘서트 · 축제 일정 알리미',
    taglineKo: '인기 트로트 가수별 전국투어 콘서트 예매 일정 · 지역 축제 큰글씨 조회',
    ctaKo: '공연 일정 조회',
    domain: 'trot.fruitsbasket.kr',
    url: 'https://trot.fruitsbasket.kr',
    hosts: ['trot.fruitsbasket.kr'],
    bg: '#fff7ed',
    border: '#fed7aa',
    accent: '#9a3412',
    badgeBg: '#c2410c',
    badgeFg: '#ffffff',
    iconPathD:
      'M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z',
  },
  {
    id: 'gov',
    nameKo: '정부 보조금 · 2026 기준중위소득 계산기',
    taglineKo: '가구원수별 중위소득 32%~180% 판독 및 청년·육아·소상공인 지원금 조회',
    ctaKo: '보조금 자격 조회',
    domain: 'gov.fruitsbasket.kr',
    url: 'https://gov.fruitsbasket.kr',
    hosts: ['gov.fruitsbasket.kr'],
    bg: '#ecfdf5',
    border: '#a7f3d0',
    accent: '#065f46',
    badgeBg: '#059669',
    badgeFg: '#ffffff',
    iconPathD:
      'M12 2L2 7v2h20V7L12 2zm-7 4h14l-7-3.5L5 6zm-1 5v7h3v-7H4zm6.5 0v7h3v-7h-3zM17 11v7h3v-7h-3zM2 20v2h20v-2H2z',
  },
  {
    id: 'apt',
    nameKo: '아파트 청약 가점 계산기 · 무순위 줍줍 자격',
    taglineKo: '무주택·부양가족·청약통장(배우자 합산) 84점 만점 산식 및 무순위 진단',
    ctaKo: '청약 가점 계산',
    domain: 'apt.fruitsbasket.kr',
    url: 'https://apt.fruitsbasket.kr',
    hosts: ['apt.fruitsbasket.kr'],
    bg: '#eff6ff',
    border: '#93c5fd',
    accent: '#1e40af',
    badgeBg: '#2563eb',
    badgeFg: '#ffffff',
    iconPathD:
      'M17 11V3H7v4H3v14h8v-4h2v4h8V11h-4zM7 19H5v-2h2v2zm0-4H5v-2h2v2zm0-4H5V9h2v2zm4 4H9v-2h2v2zm0-4H9V9h2v2zm0-4H9V5h2v2zm4 8h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm4 12h-2v-2h2v2zm0-4h-2v-2h2v2z',
  },
  {
    id: 'concert',
    nameKo: '전국 콘서트 · 뮤지컬 · 전시 티켓 일정',
    taglineKo: 'KOPIS 공연예술통합전산망 콘서트·뮤지컬·연극 예매 랭킹 & 월간 달력',
    ctaKo: '공연 랭킹 조회',
    domain: 'concert.fruitsbasket.kr',
    url: 'https://concert.fruitsbasket.kr',
    hosts: ['concert.fruitsbasket.kr'],
    bg: '#f5f3ff',
    border: '#ddd6fe',
    accent: '#4c1d95',
    badgeBg: '#5b21b6',
    badgeFg: '#ffffff',
    iconPathD:
      'M20 4H4c-1.1 0-2 .9-2 2v4c1.1 0 2 .9 2 2s-.9 2-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2s.9-2 2-2V6c0-1.1-.9-2-2-2zm-7 13h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2z',
  },
  {
    id: 'gift',
    nameKo: '자녀 증여세 · 미성년 자산관리 계산기',
    taglineKo: '10년 주기 비과세 한도(2천·5천만) · 유기정기금 3% 할인 절세 · 복리 플랜',
    ctaKo: '자녀 증여세 계산',
    domain: 'gift.fruitsbasket.kr',
    url: 'https://gift.fruitsbasket.kr',
    hosts: ['gift.fruitsbasket.kr'],
    bg: '#f0fdfa',
    border: '#99f6e4',
    accent: '#115e59',
    badgeBg: '#0f766e',
    badgeFg: '#ffffff',
    iconPathD:
      'M20 6h-2.18c.11-.31.18-.65.18-1a3 3 0 0 0-5.5-1.65l-.5.67-.5-.68A2.99 2.99 0 0 0 9 2C7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-5h16v5zm0-7H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v4z',
  },
  {
    id: 'biz',
    nameKo: '소상공인 정책자금 · 창업 세액감면 계산기',
    taglineKo: '청년 창업중소기업 5년 50~100% 세액감면 및 정책자금 거치·원리금 계산',
    ctaKo: '창업 감면세 계산',
    domain: 'biz.fruitsbasket.kr',
    url: 'https://biz.fruitsbasket.kr',
    hosts: ['biz.fruitsbasket.kr'],
    bg: '#eff6ff',
    border: '#bfdbfe',
    accent: '#1e3a8a',
    badgeBg: '#1e40af',
    badgeFg: '#ffffff',
    iconPathD:
      'M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z',
  },
  {
    id: 'fire',
    nameKo: '복리 · 배당 · 은퇴자금(FIRE) 계산기',
    taglineKo: '월 적립식 복리 자산표 · 세후 월배당 현금흐름 · 4% 은퇴 달성 연도 계산',
    ctaKo: '복리 · 배당 계산',
    domain: 'fire.fruitsbasket.kr',
    url: 'https://fire.fruitsbasket.kr',
    hosts: ['fire.fruitsbasket.kr'],
    bg: '#f0fdfa',
    border: '#99f6e4',
    accent: '#115e59',
    badgeBg: '#0f766e',
    badgeFg: '#ffffff',
    iconPathD: 'M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6z',
  },
  {
    id: 'text',
    nameKo: '자소서 글자수 세기 · 학점 변환 · 만나이 계산기',
    taglineKo: '공백 포함·제외 글자수 & 바이트(자동 임시저장) · 4.3↔4.5 학점 · 만나이 계산',
    ctaKo: '글자수 · 학점 계산',
    domain: 'text.fruitsbasket.kr',
    url: 'https://text.fruitsbasket.kr',
    hosts: ['text.fruitsbasket.kr'],
    bg: '#eef2ff',
    border: '#c7d2fe',
    accent: '#312e81',
    badgeBg: '#3730a3',
    badgeFg: '#ffffff',
    iconPathD: 'M2.5 4v3h5v12h3V7h5V4h-13zm19 5h-9v3h3v7h3v-7h3V9z',
  },
  {
    id: 'airadar',
    nameKo: 'AI 해커톤 · 경진대회 · 학회 마감 일정',
    taglineKo: '국내외 AI 해커톤 · 경진대회 · NeurIPS/ICML 학회 접수 D-Day 카운트다운',
    ctaKo: 'AI 마감 일정 조회',
    domain: 'airadar.fruitsbasket.kr',
    url: 'https://airadar.fruitsbasket.kr',
    hosts: ['airadar.fruitsbasket.kr'],
    bg: '#eef2ff',
    border: '#c7d2fe',
    accent: '#3730a3',
    badgeBg: '#4f46e5',
    badgeFg: '#ffffff',
    iconPathD:
      'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z',
  },
  {
    id: 'contest',
    nameKo: '공모전 · 대외활동 상금순 · 마감순 조회',
    taglineKo: '대학생 · 일반인 공모전 · 서포터즈 총상금순 · 마감임박 D-Day 비교',
    ctaKo: '공모전 상금순 조회',
    domain: 'contest.fruitsbasket.kr',
    url: 'https://contest.fruitsbasket.kr',
    hosts: ['contest.fruitsbasket.kr'],
    bg: '#fdf2f8',
    border: '#fbcfe8',
    accent: '#9d174d',
    badgeBg: '#be185d',
    badgeFg: '#ffffff',
    iconPathD:
      'M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z',
  },
  {
    id: 'ev',
    nameKo: '전기차 지자체 보조금 · 실구매가 계산기',
    taglineKo: '시·도별 국고·지방비 전기차 보조금 · 청년/다자녀 추가지원 & 취득세 감면 계산',
    ctaKo: '전기차 실구매가 계산',
    domain: 'ev.fruitsbasket.kr',
    url: 'https://ev.fruitsbasket.kr',
    hosts: ['ev.fruitsbasket.kr'],
    bg: '#f0f9ff',
    border: '#bae6fd',
    accent: '#0369a1',
    badgeBg: '#0284c7',
    badgeFg: '#ffffff',
    iconPathD:
      'M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z',
  },
  {
    id: 'lh',
    nameKo: 'LH · SH 청년 · 신혼 · 행복주택 자격 · 보증금 계산기',
    taglineKo: '행복주택·청년매입임대·국민임대 소득·자산 판독 및 상호전환 월임대료 계산',
    ctaKo: '임대주택 자격 계산',
    domain: 'lh.fruitsbasket.kr',
    url: 'https://lh.fruitsbasket.kr',
    hosts: ['lh.fruitsbasket.kr'],
    bg: '#f0fdfa',
    border: '#99f6e4',
    accent: '#0f766e',
    badgeBg: '#0d9488',
    badgeFg: '#ffffff',
    iconPathD: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
  },
  {
    id: 'company',
    nameKo: '국민연금 기업 평균연봉 · 4대보험 사업주 부담금 계산기',
    taglineKo: '사업장 국민연금 고지액 기반 추정 평균연봉 역산 및 채용 실질 인건비 계산',
    ctaKo: '기업 평균연봉 역산',
    domain: 'company.fruitsbasket.kr',
    url: 'https://company.fruitsbasket.kr',
    hosts: ['company.fruitsbasket.kr'],
    bg: '#eff6ff',
    border: '#bfdbfe',
    accent: '#1e40af',
    badgeBg: '#1e3a8a',
    badgeFg: '#ffffff',
    iconPathD:
      'M14 6V4h-4v2h4zM4 8v11h16V8H4zm16-2c1.11 0 2 .89 2 2v11c0 1.11-.89 2-2 2H4c-1.11 0-2-.89-2-2l.01-11c0-1.11.88-2 1.99-2h4V4c0-1.11.89-2 2-2h4c1.11 0 2 .89 2 2v2h4z',
  },
  {
    id: 'ocean',
    nameKo: '전국 물때표 · 만조간조 · 갯벌 체험 시간표',
    taglineKo: '서해·남해·동해·제주 음력 물때(사리·조금) · 해루질·바다갈라짐 체험 시간표',
    ctaKo: '오늘 물때 조회',
    domain: 'ocean.fruitsbasket.kr',
    url: 'https://ocean.fruitsbasket.kr',
    hosts: ['ocean.fruitsbasket.kr'],
    bg: '#f0f9ff',
    border: '#bae6fd',
    accent: '#075985',
    badgeBg: '#0369a1',
    badgeFg: '#ffffff',
    iconPathD:
      'M17 16.99c-1.35 0-2.2.42-2.95.8-.65.33-1.18.6-2.05.6-.9 0-1.4-.25-2.05-.6-.75-.38-1.57-.8-2.95-.8s-2.2.42-2.95.8c-.65.33-1.17.6-2.05.6v1.95c1.35 0 2.2-.42 2.95-.8.65-.33 1.17-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.57.8 2.95.8s2.2-.42 2.95-.8c.65-.33 1.18-.6 2.05-.6.9 0 1.4.25 2.05.6.75.38 1.58.8 2.95.8v-1.95c-.9 0-1.4-.25-2.05-.6-.75-.38-1.6-.8-2.95-.8zm0-4.45c-1.35 0-2.2.43-2.95.8-.65.32-1.18.6-2.05.6-.9 0-1.4-.25-2.05-.6-.75-.38-1.57-.8-2.95-.8s-2.2.43-2.95.8c-.65.32-1.17.6-2.05.6v1.95c1.35 0 2.2-.43 2.95-.8.65-.35 1.15-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.57.8 2.95.8s2.2-.43 2.95-.8c.65-.35 1.15-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.58.8 2.95.8v-1.95c-.9 0-1.4-.25-2.05-.6-.75-.38-1.6-.8-2.95-.8zm2.95-8.08c-.75-.38-1.58-.8-2.95-.8s-2.2.42-2.95.8c-.65.32-1.18.6-2.05.6-.9 0-1.4-.25-2.05-.6-.75-.37-1.57-.8-2.95-.8s-2.2.42-2.95.8c-.65.33-1.17.6-2.05.6v1.93c1.35 0 2.2-.43 2.95-.8.65-.33 1.17-.6 2.05-.6s1.4.25 2.05.6c.75.38 1.57.8 2.95.8s2.2-.43 2.95-.8c.65-.32 1.18-.6 2.05-.6.9 0 1.4.25 2.05.6.75.38 1.58.8 2.95.8V5.04c-.9 0-1.4-.25-2.05-.58z',
  },
  {
    id: 'rent',
    nameKo: '전월세 전환율 · 전세가율 · 보증보험 계산기',
    taglineKo: '공시가격 126% HUG 전세보증보험 한도 판독 및 법정 전월세 전환율 계산',
    ctaKo: '전세 안전도 판독',
    domain: 'rent.fruitsbasket.kr',
    url: 'https://rent.fruitsbasket.kr',
    hosts: ['rent.fruitsbasket.kr'],
    bg: '#eff6ff',
    border: '#bfdbfe',
    accent: '#1e40af',
    badgeBg: '#1d4ed8',
    badgeFg: '#ffffff',
    iconPathD:
      'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z',
  },
  {
    id: 'menu',
    nameKo: '식당 메뉴 원가율 · 배달수수료 순이익 계산기',
    taglineKo: '식자재 원가율(%) · 배달앱 중개수수료·배달비·부가세 공제 후 실순이익 계산',
    ctaKo: '메뉴 순마진 계산',
    domain: 'menu.fruitsbasket.kr',
    url: 'https://menu.fruitsbasket.kr',
    hosts: ['menu.fruitsbasket.kr'],
    bg: '#fff7ed',
    border: '#fed7aa',
    accent: '#9a3412',
    badgeBg: '#c2410c',
    badgeFg: '#ffffff',
    iconPathD:
      'M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z',
  },
  {
    id: 'bizcheck',
    nameKo: '사업자등록번호 유효성 검증 · 간이/일반 부가세 계산기',
    taglineKo: '10자리 체크섬·법인유형 판독 및 연매출 1억400만원 기준 간이·일반 부가세 비교',
    ctaKo: '사업자 검증 · 부가세',
    domain: 'bizcheck.fruitsbasket.kr',
    url: 'https://bizcheck.fruitsbasket.kr',
    hosts: ['bizcheck.fruitsbasket.kr'],
    bg: '#f0fdfa',
    border: '#99f6e4',
    accent: '#115e59',
    badgeBg: '#0f766e',
    badgeFg: '#ffffff',
    iconPathD:
      'M18 17H6v-2h12v2zm0-4H6v-2h12v2zm0-4H6V7h12v2zM3 22l1.5-1.5L6 22l1.5-1.5L9 22l1.5-1.5L12 22l1.5-1.5L15 22l1.5-1.5L18 22l1.5-1.5L21 22V2l-1.5 1.5L18 2l-1.5 1.5L15 2l-1.5 1.5L12 2l-1.5 1.5L9 2 7.5 3.5 6 2 4.5 3.5 3 2v20z',
  },
  {
    id: 'scholar',
    nameKo: '국가장학금 소득인정액 · 지원구간(1~10구간) 계산기',
    taglineKo: '한국장학재단 소득·재산 환산액 기반 학자금 지원구간 및 다자녀 지원금 계산',
    ctaKo: '장학금 구간 계산',
    domain: 'scholar.fruitsbasket.kr',
    url: 'https://scholar.fruitsbasket.kr',
    hosts: ['scholar.fruitsbasket.kr'],
    bg: '#eef2ff',
    border: '#c7d2fe',
    accent: '#3730a3',
    badgeBg: '#4338ca',
    badgeFg: '#ffffff',
    iconPathD: 'M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z',
  },
  {
    id: 'run',
    nameKo: '마라톤 페이스 · 완주시간 계산기 & 전국 대회 일정',
    taglineKo: '10K·하프·풀코스 km당 페이스·구간별 통과시간 계산 및 주요 마라톤 접수 일정',
    ctaKo: '러닝 페이스 계산',
    domain: 'run.fruitsbasket.kr',
    url: 'https://run.fruitsbasket.kr',
    hosts: ['run.fruitsbasket.kr'],
    bg: '#ecfdf5',
    border: '#a7f3d0',
    accent: '#065f46',
    badgeBg: '#059669',
    badgeFg: '#ffffff',
    iconPathD:
      'M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-3.6 13.9l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1l-5.2 2.2v4.7h2v-3.4l1.8-.7-1.6 8.1-4.9-1-.4 2 7 1.4z',
  },
  {
    id: 'safety',
    nameKo: '행사 · 축제 법정 안전관리계획 체크리스트 생성기',
    taglineKo: '관람객 1,000명·산/수면·화기 기준 재난안전법·공연법 제출기한 및 서류 판독',
    ctaKo: '법정 안전서류 판독',
    domain: 'safety.fruitsbasket.kr',
    url: 'https://safety.fruitsbasket.kr',
    hosts: ['safety.fruitsbasket.kr'],
    bg: '#fffbeb',
    border: '#fde68a',
    accent: '#92400e',
    badgeBg: '#b45309',
    badgeFg: '#ffffff',
    iconPathD: 'M12 2L1 21h22L12 2zm1 16h-2v-2h2v2zm0-4h-2v-4h2v4z',
  },
  {
    id: 'school',
    nameKo: '고교 내신 등급 계산기 — 2028 5등급제 & 9등급제 비교',
    taglineKo: '수강자수·석차·동석차 중간석차 산식 기반 5등급제(10%·34%) & 9등급제 동시 판독',
    ctaKo: '내신 등급 계산',
    domain: 'school.fruitsbasket.kr',
    url: 'https://school.fruitsbasket.kr',
    hosts: ['school.fruitsbasket.kr'],
    bg: '#f0f9ff',
    border: '#bae6fd',
    accent: '#075985',
    badgeBg: '#0369a1',
    badgeFg: '#ffffff',
    iconPathD:
      'M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z',
  },
  {
    id: 'onbid',
    nameKo: '온비드 공매 · 관용차 입찰 유찰감가 · 총원가 계산기',
    taglineKo: '회차별 10% 유찰 최저입찰가 · 보증금 10% · 취등록세 포함 총 매입원가 계산',
    ctaKo: '공매 총원가 계산',
    domain: 'onbid.fruitsbasket.kr',
    url: 'https://onbid.fruitsbasket.kr',
    hosts: ['onbid.fruitsbasket.kr'],
    bg: '#eff6ff',
    border: '#bfdbfe',
    accent: '#1e40af',
    badgeBg: '#1e3a8a',
    badgeFg: '#ffffff',
    iconPathD:
      'M1 21h12v2H1v-2zM5.24 8.07l2.83-2.83 14.14 14.14-2.83 2.83L5.24 8.07zM12.32 1l5.66 5.66-2.83 2.83-5.66-5.66L12.32 1zM3.83 9.48l5.66 5.66-2.83 2.83L1 12.31l2.83-2.83z',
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
    .slice(0, 10)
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
