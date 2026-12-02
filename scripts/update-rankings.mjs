import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const rankingJsonPath = path.join(rootDir, 'ranking.json');
const indexHtmlPath = path.join(rootDir, 'index.html');

const ZONE_TAG = process.env.CF_ZONE_TAG || '4308e1b9c247d2f9b5db0f7c7cf7e3b5';
const MIN_DISPLAY_VIEWS = 1_000;
const ARROW_UP_RIGHT_INNER = "<path d=\"M7 7h10v10\" /> <path d=\"M7 17 17 7\" />";

const SERVICES = [
  {
    "id": "calc",
    "cat": "tax",
    "icon": "calculator",
    "nameKo": "실수령 · 세금 계산기",
    "taglineKo": "2026 연봉 실수령액 · 법정 퇴직금 · 주휴수당 · 주택 취득세 법령 산식",
    "domain": "calc.fruitsbasket.kr",
    "hosts": [
      "calc.fruitsbasket.kr"
    ],
    "keywords": "연봉 월급 실수령액 4대보험 퇴직금 주휴수당 취득세",
    "url": "https://calc.fruitsbasket.kr",
    "catLabel": "세금 · 금융",
    "catInk": "#1d4ed8",
    "svgInner": "<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\" /> <line x1=\"8\" x2=\"16\" y1=\"6\" y2=\"6\" /> <line x1=\"16\" x2=\"16\" y1=\"14\" y2=\"18\" /> <path d=\"M16 10h.01\" /> <path d=\"M12 10h.01\" /> <path d=\"M8 10h.01\" /> <path d=\"M12 14h.01\" /> <path d=\"M8 14h.01\" /> <path d=\"M12 18h.01\" /> <path d=\"M8 18h.01\" />"
  },
  {
    "id": "gongmuwon",
    "cat": "tax",
    "icon": "building",
    "nameKo": "2026 공무원 봉급표 · 호봉 · 실수령액 계산기",
    "taglineKo": "일반직 9~4급 · 경찰·소방 · 군인 원문 호봉표(2026.1.2 개정) · 급식비 16만 · 연금 반영",
    "domain": "gongmuwon.fruitsbasket.kr",
    "hosts": [
      "gongmuwon.fruitsbasket.kr"
    ],
    "keywords": "공무원 호봉표 봉급표 9급 7급 경찰 소방 순경 소방사 하사 병장 월급 실수령액 정액급식비 16만원",
    "url": "https://gongmuwon.fruitsbasket.kr",
    "catLabel": "세금 · 금융",
    "catInk": "#1d4ed8",
    "svgInner": "<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\" ry=\"2\" /> <path d=\"M9 22v-4h6v4\" /> <path d=\"M8 6h.01\" /> <path d=\"M16 6h.01\" /> <path d=\"M12 6h.01\" /> <path d=\"M12 10h.01\" /> <path d=\"M12 14h.01\" /> <path d=\"M16 10h.01\" /> <path d=\"M16 14h.01\" /> <path d=\"M8 10h.01\" /> <path d=\"M8 14h.01\" />"
  },
  {
    "id": "freelance",
    "cat": "tax",
    "icon": "hand-coins",
    "nameKo": "3.3% 프리랜서 종합소득세 환급 계산기",
    "taglineKo": "국세청 업종별 단순·기준경비율 적용 · 수수료 없이 5월 예상 환급액 계산",
    "domain": "freelance.fruitsbasket.kr",
    "hosts": [
      "freelance.fruitsbasket.kr"
    ],
    "keywords": "프리랜서 3.3% 삼쩜삼 종소세 종합소득세 환급 경비율",
    "url": "https://freelance.fruitsbasket.kr",
    "catLabel": "세금 · 금융",
    "catInk": "#1d4ed8",
    "svgInner": "<path d=\"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17\" /> <path d=\"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\" /> <path d=\"m2 16 6 6\" /> <circle cx=\"16\" cy=\"9\" r=\"2.9\" /> <circle cx=\"6\" cy=\"5\" r=\"3\" />"
  },
  {
    "id": "gift",
    "cat": "tax",
    "icon": "gift",
    "nameKo": "자녀 증여세 · 미성년 자산관리 계산기",
    "taglineKo": "10년 주기 비과세 한도(2천·5천만) · 유기정기금 3% 할인 절세 · 복리 플랜",
    "domain": "gift.fruitsbasket.kr",
    "hosts": [
      "gift.fruitsbasket.kr"
    ],
    "keywords": "자녀 증여세 미성년 2000만원 유기정기금 세대생략 조부모",
    "url": "https://gift.fruitsbasket.kr",
    "catLabel": "세금 · 금융",
    "catInk": "#1d4ed8",
    "svgInner": "<path d=\"M12 7v14\" /> <path d=\"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\" /> <path d=\"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5\" /> <rect x=\"3\" y=\"7\" width=\"18\" height=\"4\" rx=\"1\" />"
  },
  {
    "id": "biz",
    "cat": "tax",
    "icon": "store",
    "nameKo": "소상공인 정책자금 · 창업 세액감면 계산기",
    "taglineKo": "청년 창업중소기업 5년 50~100% 세액감면 및 정책자금 거치·원리금 계산",
    "domain": "biz.fruitsbasket.kr",
    "hosts": [
      "biz.fruitsbasket.kr"
    ],
    "keywords": "청년창업 세액감면 조특법 제6조 소상공인 정책자금 대출",
    "url": "https://biz.fruitsbasket.kr",
    "catLabel": "세금 · 금융",
    "catInk": "#1d4ed8",
    "svgInner": "<path d=\"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5\" /> <path d=\"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244\" /> <path d=\"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05\" />"
  },
  {
    "id": "fire",
    "cat": "tax",
    "icon": "trending-up",
    "nameKo": "복리 · 배당 · 은퇴자금(FIRE) 계산기",
    "taglineKo": "월 적립식 복리 자산표 · 세후 월배당 현금흐름 · 4% 은퇴 달성 연도 계산",
    "domain": "fire.fruitsbasket.kr",
    "hosts": [
      "fire.fruitsbasket.kr"
    ],
    "keywords": "복리 계산기 배당금 배당소득세 ISA 연금저축 파이어족 은퇴",
    "url": "https://fire.fruitsbasket.kr",
    "catLabel": "세금 · 금융",
    "catInk": "#1d4ed8",
    "svgInner": "<path d=\"M16 7h6v6\" /> <path d=\"m22 7-8.5 8.5-5-5L2 17\" />"
  },
  {
    "id": "bizcheck",
    "cat": "tax",
    "icon": "badge-check",
    "nameKo": "사업자등록번호 검증 · 간이/일반 부가세 계산기",
    "taglineKo": "10자리 체크섬·법인유형 해독 및 연매출 1억400만원 기준 간이·일반 부가세 비교",
    "domain": "bizcheck.fruitsbasket.kr",
    "hosts": [
      "bizcheck.fruitsbasket.kr"
    ],
    "keywords": "사업자등록번호 조회 검증 간이과세자 일반과세자 부가세 1억400만",
    "url": "https://bizcheck.fruitsbasket.kr",
    "catLabel": "세금 · 금융",
    "catInk": "#1d4ed8",
    "svgInner": "<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\" /> <path d=\"m16 9-5.5 5.5L8 12\" />"
  },
  {
    "id": "company",
    "cat": "tax",
    "icon": "id-card",
    "nameKo": "국민연금 기업 평균연봉 · 사업주 부담금 계산기",
    "taglineKo": "사업장 국민연금 고지액 기반 추정 평균연봉 역산 및 채용 실질 인건비 계산",
    "domain": "company.fruitsbasket.kr",
    "hosts": [
      "company.fruitsbasket.kr"
    ],
    "keywords": "국민연금 회사 평균연봉 역산 4대보험 사업주 부담금 인건비",
    "url": "https://company.fruitsbasket.kr",
    "catLabel": "세금 · 금융",
    "catInk": "#1d4ed8",
    "svgInner": "<path d=\"M13 19a4 4 0 00-8 0\" /> <path d=\"M16 10h2\" /> <path d=\"M16 14h2\" /> <circle cx=\"9\" cy=\"12\" r=\"3\" /> <rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\" />"
  },
  {
    "id": "gold",
    "cat": "tax",
    "icon": "gem",
    "nameKo": "순금 1돈 · KRX 금시세 계산기",
    "taglineKo": "한국거래소 순금 1g·1돈 실시간 시세 및 24K·18K·14K 살 때·팔 때 계산",
    "domain": "gold.fruitsbasket.kr",
    "hosts": [
      "gold.fruitsbasket.kr"
    ],
    "keywords": "오늘 금시세 순금 한돈 1돈 18K 14K KRX 금값",
    "url": "https://gold.fruitsbasket.kr",
    "catLabel": "세금 · 금융",
    "catInk": "#1d4ed8",
    "svgInner": "<path d=\"M10.5 3 8 9l4 13 4-13-2.5-6\" /> <path d=\"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z\" /> <path d=\"M2 9h20\" />"
  },
  {
    "id": "onbid",
    "cat": "tax",
    "icon": "gavel",
    "nameKo": "온비드 공매 · 관용차 입찰 총원가 계산기",
    "taglineKo": "회차별 10% 유찰 최저입찰가 · 보증금 10% · 취등록세 포함 총 매입원가 계산",
    "domain": "onbid.fruitsbasket.kr",
    "hosts": [
      "onbid.fruitsbasket.kr"
    ],
    "keywords": "온비드 공매 관용차 불용물품 입찰보증금 유찰 취등록세",
    "url": "https://onbid.fruitsbasket.kr",
    "catLabel": "세금 · 금융",
    "catInk": "#1d4ed8",
    "svgInner": "<path d=\"m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381\" /> <path d=\"m16 16 6-6\" /> <path d=\"m21.5 10.5-8-8\" /> <path d=\"m8 8 6-6\" /> <path d=\"m8.5 7.5 8 8\" />"
  },
  {
    "id": "alba",
    "cat": "tax",
    "icon": "clock",
    "nameKo": "2026 알바 주휴수당 · 퇴직금 · 4대보험 계산기",
    "taglineKo": "2026 최저임금(10,320원) · 주휴포함 실질시급 · 5인 미만 가산수당 판독",
    "domain": "alba.fruitsbasket.kr",
    "hosts": [
      "alba.fruitsbasket.kr"
    ],
    "keywords": "알바 주휴수당 시급 10320원 최저임금 5인미만 야간수당 월급",
    "url": "https://alba.fruitsbasket.kr",
    "catLabel": "세금 · 금융",
    "catInk": "#1d4ed8",
    "svgInner": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 6v6l4 2\" />"
  },
  {
    "id": "bid",
    "cat": "tax",
    "icon": "scale",
    "nameKo": "나라장터 소액수의 · 적격심사 투찰가 계산기",
    "taglineKo": "기초금액·사정률·낙찰하한율(87.995%·84.245%) 반영 적정 투찰가 및 보증금 계산",
    "domain": "bid.fruitsbasket.kr",
    "hosts": [
      "bid.fruitsbasket.kr"
    ],
    "keywords": "나라장터 입찰 소액수의 적격심사 낙찰하한율 사정률 투찰가",
    "url": "https://bid.fruitsbasket.kr",
    "catLabel": "세금 · 금융",
    "catInk": "#1d4ed8",
    "svgInner": "<path d=\"M12 3v18\" /> <path d=\"m19 8 3 8a5 5 0 0 1-6 0zV7\" /> <path d=\"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1\" /> <path d=\"m5 8 3 8a5 5 0 0 1-6 0zV7\" /> <path d=\"M7 21h10\" />"
  },
  {
    "id": "silup",
    "cat": "tax",
    "icon": "briefcase-business",
    "nameKo": "2026 실업급여(구직급여) · 육아휴직급여 계산기",
    "taglineKo": "고용보험 120~270일 구직급여 총액 및 사후지급금 폐지 반영 최대 450만 육아휴직급여",
    "domain": "silup.fruitsbasket.kr",
    "hosts": [
      "silup.fruitsbasket.kr"
    ],
    "keywords": "실업급여 구직급여 육아휴직급여 6+6 부모육아휴직 고용보험 사후지급금 폐지",
    "url": "https://silup.fruitsbasket.kr",
    "catLabel": "세금 · 금융",
    "catInk": "#1d4ed8",
    "svgInner": "<path d=\"M12 12h.01\" /> <path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\" /> <path d=\"M22 13a18.15 18.15 0 0 1-20 0\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />"
  },
  {
    "id": "yeoncha",
    "cat": "tax",
    "icon": "calendar-check-2",
    "nameKo": "연차유급휴가 발생개수 · 미사용 연차수당 · 통상임금 계산기",
    "taglineKo": "근로기준법 제60·61조 · 365일 vs 366일 퇴사 판례 · 대법원 정기상여 통상임금 반영",
    "domain": "yeoncha.fruitsbasket.kr",
    "hosts": [
      "yeoncha.fruitsbasket.kr"
    ],
    "keywords": "연차 계산기 연차수당 통상임금 정기상여금 1년만근 26개 11개 연차사용촉진",
    "url": "https://yeoncha.fruitsbasket.kr",
    "catLabel": "세금 · 금융",
    "catInk": "#1d4ed8",
    "svgInner": "<path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <path d=\"M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8\" /> <path d=\"M3 10h18\" /> <path d=\"m16 20 2 2 4-4\" />"
  },
  {
    "id": "apt",
    "cat": "housing",
    "icon": "building-2",
    "nameKo": "아파트 청약 가점 · 무순위 줍줍 자격 계산기",
    "taglineKo": "무주택·부양가족·청약통장(배우자 합산) 84점 만점 산식 및 무순위 진단",
    "domain": "apt.fruitsbasket.kr",
    "hosts": [
      "apt.fruitsbasket.kr"
    ],
    "keywords": "청약 가점 계산기 84점 무순위 줍줍 청약홈 부양가족 무주택",
    "url": "https://apt.fruitsbasket.kr",
    "catLabel": "부동산 · 주거",
    "catInk": "#0f766e",
    "svgInner": "<path d=\"M10 12h4\" /> <path d=\"M10 8h4\" /> <path d=\"M14 21v-3a2 2 0 0 0-4 0v3\" /> <path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\" /> <path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\" />"
  },
  {
    "id": "rent",
    "cat": "housing",
    "icon": "shield-check",
    "nameKo": "전월세 전환율 · 전세가율 · 보증보험 계산기",
    "taglineKo": "공시가격 126% HUG 전세보증보험 한도 판독 및 법정 전월세 전환율 계산",
    "domain": "rent.fruitsbasket.kr",
    "hosts": [
      "rent.fruitsbasket.kr"
    ],
    "keywords": "전세가율 깡통전세 HUG 전세보증보험 126% 전월세 전환율 월세",
    "url": "https://rent.fruitsbasket.kr",
    "catLabel": "부동산 · 주거",
    "catInk": "#0f766e",
    "svgInner": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />"
  },
  {
    "id": "lh",
    "cat": "housing",
    "icon": "key-round",
    "nameKo": "LH · SH 행복 · 청년임대 자격 · 보증금 계산기",
    "taglineKo": "행복주택·청년매입임대·국민임대 소득·자산 판독 및 상호전환 월임대료 계산",
    "domain": "lh.fruitsbasket.kr",
    "hosts": [
      "lh.fruitsbasket.kr"
    ],
    "keywords": "LH SH 행복주택 청년매입임대 국민임대 전환보증금 상호전환",
    "url": "https://lh.fruitsbasket.kr",
    "catLabel": "부동산 · 주거",
    "catInk": "#0f766e",
    "svgInner": "<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\" /> <circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />"
  },
  {
    "id": "deal",
    "cat": "housing",
    "icon": "handshake",
    "nameKo": "아파트 중개보수(복비) · 매수 총비용 · 하락률 계산기",
    "taglineKo": "매매·전월세 법정 복비 상한요율(0.4~0.7%) · 6~9억 사선 취득세 · 고점 대비 하락률",
    "domain": "deal.fruitsbasket.kr",
    "hosts": [
      "deal.fruitsbasket.kr"
    ],
    "keywords": "부동산 중개보수 복비 계산기 아파트 취득세 실거래 하락률",
    "url": "https://deal.fruitsbasket.kr",
    "catLabel": "부동산 · 주거",
    "catInk": "#0f766e",
    "svgInner": "<path d=\"m11 17 2 2a1 1 0 1 0 3-3\" /> <path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\" /> <path d=\"m21 3 1 11h-2\" /> <path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\" /> <path d=\"M3 4h8\" />"
  },
  {
    "id": "yangdo",
    "cat": "housing",
    "icon": "receipt-text",
    "nameKo": "부동산 양도소득세 · 장기보유특별공제 계산기",
    "taglineKo": "1세대1주택 12억 비과세 고가주택 안분 · 보유·거주 장특공제 80% · 부부 공동명의 비교",
    "domain": "yangdo.fruitsbasket.kr",
    "hosts": [
      "yangdo.fruitsbasket.kr"
    ],
    "keywords": "양도소득세 계산기 1세대1주택 12억 비과세 장기보유특별공제 80% 부부 공동명의",
    "url": "https://yangdo.fruitsbasket.kr",
    "catLabel": "부동산 · 주거",
    "catInk": "#0f766e",
    "svgInner": "<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\" /> <path d=\"M14 8H8\" /> <path d=\"M16 12H8\" /> <path d=\"M13 16H8\" />"
  },
  {
    "id": "dsr",
    "cat": "housing",
    "icon": "landmark",
    "nameKo": "스트레스 DSR · 주택담보대출 한도 · 중도상환수수료 계산기",
    "taglineKo": "은행 DSR 40%·50% 한도 역산 · 5년 주기형/혼합형/변동형 비교 · 실비용 중도상환수수료",
    "domain": "dsr.fruitsbasket.kr",
    "hosts": [
      "dsr.fruitsbasket.kr"
    ],
    "keywords": "스트레스 DSR 계산기 주택담보대출 한도 주기형 혼합형 변동금리 중도상환수수료 마이너스통장",
    "url": "https://dsr.fruitsbasket.kr",
    "catLabel": "부동산 · 주거",
    "catInk": "#0f766e",
    "svgInner": "<line x1=\"3\" x2=\"21\" y1=\"22\" y2=\"22\" /> <line x1=\"6\" x2=\"6\" y1=\"18\" y2=\"11\" /> <line x1=\"10\" x2=\"10\" y1=\"18\" y2=\"11\" /> <line x1=\"14\" x2=\"14\" y1=\"18\" y2=\"11\" /> <line x1=\"18\" x2=\"18\" y1=\"18\" y2=\"11\" /> <polygon points=\"12 2 20 7 4 7\" />"
  },
  {
    "id": "idaeum",
    "cat": "edu",
    "icon": "languages",
    "nameKo": "이다음 · 다문화 · 특별전형 진학지도",
    "taglineKo": "이주배경 · 다문화 학생 초중고 · 대입 특별전형 자격 판정 및 서류 안내",
    "domain": "idaeum.fruitsbasket.kr",
    "hosts": [
      "idaeum.fruitsbasket.kr"
    ],
    "keywords": "이다음 다문화 외국인 특별전형 아포스티유 진학 대입 고입",
    "url": "https://idaeum.fruitsbasket.kr",
    "catLabel": "입시 · 자격 · 교육",
    "catInk": "#4338ca",
    "svgInner": "<path d=\"m5 8 6 6\" /> <path d=\"m4 14 6-6 2-3\" /> <path d=\"M2 5h12\" /> <path d=\"M7 2h1\" /> <path d=\"m22 22-5-10-5 10\" /> <path d=\"M14 18h6\" />"
  },
  {
    "id": "jeongsi",
    "cat": "edu",
    "icon": "chart-column",
    "nameKo": "전국 정시 백분위 컷 검색기",
    "taglineKo": "가·나·다군 대학별 70% 백분위 컷 · 영역 반영비율 · 추합 충원율 비교",
    "domain": "jeongsi.fruitsbasket.kr",
    "hosts": [
      "jeongsi.fruitsbasket.kr"
    ],
    "keywords": "정시 백분위 등급컷 가군 나군 다군 충원율 추합 수능",
    "url": "https://jeongsi.fruitsbasket.kr",
    "catLabel": "입시 · 자격 · 교육",
    "catInk": "#4338ca",
    "svgInner": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />"
  },
  {
    "id": "susi",
    "cat": "edu",
    "icon": "list-checks",
    "nameKo": "전국 수시 수능최저 검색기",
    "taglineKo": "모평·수능 6개 영역 등급으로 의치한약수·인서울·거점국립대 최저 판독",
    "domain": "susi.fruitsbasket.kr",
    "hosts": [
      "susi.fruitsbasket.kr",
      "mincut.fruitsbasket.kr"
    ],
    "keywords": "수시 수능최저 최저학력기준 의대 약대 인서울 모의고사 등급컷",
    "url": "https://susi.fruitsbasket.kr",
    "catLabel": "입시 · 자격 · 교육",
    "catInk": "#4338ca",
    "svgInner": "<path d=\"M13 5h8\" /> <path d=\"M13 12h8\" /> <path d=\"M13 19h8\" /> <path d=\"m3 17 2 2 4-4\" /> <path d=\"m3 7 2 2 4-4\" />"
  },
  {
    "id": "procut",
    "cat": "edu",
    "icon": "stethoscope",
    "nameKo": "간호 · 보건 · 전문대 입결컷 검색기",
    "taglineKo": "전국 전문대 전 학과 및 4년제 간호·보건계열 평균·최저등급·경쟁률 비교",
    "domain": "procut.fruitsbasket.kr",
    "hosts": [
      "procut.fruitsbasket.kr",
      "ipsi.fruitsbasket.kr"
    ],
    "keywords": "간호학과 물리치료 치위생 전문대 입결 내신 등급컷 수시",
    "url": "https://procut.fruitsbasket.kr",
    "catLabel": "입시 · 자격 · 교육",
    "catInk": "#4338ca",
    "svgInner": "<path d=\"M11 2v2\" /> <path d=\"M5 2v2\" /> <path d=\"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1\" /> <path d=\"M8 15a6 6 0 0 0 12 0v-3\" /> <circle cx=\"20\" cy=\"10\" r=\"2\" />"
  },
  {
    "id": "special",
    "cat": "edu",
    "icon": "compass",
    "nameKo": "전국 대입 특별전형 검색기",
    "taglineKo": "농어촌 · 기초차상위 · 장애인 · 특성화고 · 재직자 · 보훈 6대 전형 비교",
    "domain": "special.fruitsbasket.kr",
    "hosts": [
      "special.fruitsbasket.kr"
    ],
    "keywords": "농어촌전형 기회균형 기초수급 특성화고 재직자전형 특별전형",
    "url": "https://special.fruitsbasket.kr",
    "catLabel": "입시 · 자격 · 교육",
    "catInk": "#4338ca",
    "svgInner": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\" />"
  },
  {
    "id": "school",
    "cat": "edu",
    "icon": "notebook-pen",
    "nameKo": "고교 내신 등급 계산기 (5등급 · 9등급제)",
    "taglineKo": "수강자수·석차·동석차 중간석차 산식 기반 2028 5등급제 & 9등급제 동시 판독",
    "domain": "school.fruitsbasket.kr",
    "hosts": [
      "school.fruitsbasket.kr"
    ],
    "keywords": "고등학교 내신 등급 계산기 5등급제 9등급제 중간석차 동석차 커트라인",
    "url": "https://school.fruitsbasket.kr",
    "catLabel": "입시 · 자격 · 교육",
    "catInk": "#4338ca",
    "svgInner": "<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\" /> <path d=\"M2 6h4\" /> <path d=\"M2 10h4\" /> <path d=\"M2 14h4\" /> <path d=\"M2 18h4\" /> <path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\" />"
  },
  {
    "id": "scholar",
    "cat": "edu",
    "icon": "graduation-cap",
    "nameKo": "국가장학금 소득인정액 · 1~10구간 계산기",
    "taglineKo": "한국장학재단 소득·재산·부채 환산액 기반 학자금 지원구간 및 다자녀 지원금 계산",
    "domain": "scholar.fruitsbasket.kr",
    "hosts": [
      "scholar.fruitsbasket.kr"
    ],
    "keywords": "국가장학금 소득구간 학자금 지원구간 한국장학재단 다자녀 등록금",
    "url": "https://scholar.fruitsbasket.kr",
    "catLabel": "입시 · 자격 · 교육",
    "catInk": "#4338ca",
    "svgInner": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />"
  },
  {
    "id": "cert",
    "cat": "edu",
    "icon": "award",
    "nameKo": "국가자격증 시험일정 · 응시자격 계산기",
    "taglineKo": "큐넷 기사·산업기사·기능사·컴활·한국사 원서접수 D-Day 및 합격률 조회",
    "domain": "cert.fruitsbasket.kr",
    "hosts": [
      "cert.fruitsbasket.kr"
    ],
    "keywords": "큐넷 국가기술자격증 전기기사 정보처리기사 컴활 시험일정 원서접수",
    "url": "https://cert.fruitsbasket.kr",
    "catLabel": "입시 · 자격 · 교육",
    "catInk": "#4338ca",
    "svgInner": "<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\" /> <circle cx=\"12\" cy=\"8\" r=\"6\" />"
  },
  {
    "id": "imyong",
    "cat": "edu",
    "icon": "book-open",
    "nameKo": "초등임용 기출 · 백지암기",
    "taglineKo": "2022 개정 교육과정 · 교원임용 기출 분석 및 핵심 개념 인출 학습",
    "domain": "imyong.fruitsbasket.kr",
    "hosts": [
      "imyong.fruitsbasket.kr"
    ],
    "keywords": "초등임용 교원임용 교육과정 백지암기 기출문제",
    "url": "https://imyong.fruitsbasket.kr",
    "catLabel": "입시 · 자격 · 교육",
    "catInk": "#4338ca",
    "svgInner": "<path d=\"M12 5v16\" /> <path d=\"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z\" />"
  },
  {
    "id": "teacher",
    "cat": "edu",
    "icon": "school",
    "nameKo": "2026 초등교사 · 중등교사 호봉표 · 실수령액 계산기",
    "taglineKo": "공무원보수규정 [별표 11] 8~40호봉 · 담임20만/보직15만 · 공무원연금 9%·교직원공제회",
    "domain": "teacher.fruitsbasket.kr",
    "hosts": [
      "teacher.fruitsbasket.kr"
    ],
    "keywords": "초등교사 중등교사 호봉표 실수령액 교원 봉급표 담임수당 보직교사 공무원연금 교직원공제회",
    "url": "https://teacher.fruitsbasket.kr",
    "catLabel": "입시 · 자격 · 교육",
    "catInk": "#4338ca",
    "svgInner": "<path d=\"M14 22v-4a2 2 0 1 0-4 0v4\" /> <path d=\"m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10\" /> <path d=\"M18 5v17\" /> <path d=\"m4 6 7.106-3.553a2 2 0 0 1 1.788 0L20 6\" /> <path d=\"M6 5v17\" /> <circle cx=\"12\" cy=\"9\" r=\"2\" />"
  },
  {
    "id": "text",
    "cat": "edu",
    "icon": "pen-line",
    "nameKo": "자소서 글자수 세기 · 학점 변환 · 만나이 계산기",
    "taglineKo": "브라우저 로컬 자동저장 글자수·바이트 계산 및 4.3↔4.5 학점·만나이 환산",
    "domain": "text.fruitsbasket.kr",
    "hosts": [
      "text.fruitsbasket.kr"
    ],
    "keywords": "자소서 글자수세기 바이트 계산기 학점 변환 4.5 4.3 만나이",
    "url": "https://text.fruitsbasket.kr",
    "catLabel": "입시 · 자격 · 교육",
    "catInk": "#4338ca",
    "svgInner": "<path d=\"M13 21h8\" /> <path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" />"
  },
  {
    "id": "growth",
    "cat": "edu",
    "icon": "ruler",
    "nameKo": "소아청소년 키 · 성장 백분위 계산기",
    "taglineKo": "질병관리청(KDCA) 성장도표 또래 상위 % 곡선 및 부모 키 예상 성인키 계산",
    "domain": "growth.fruitsbasket.kr",
    "hosts": [
      "growth.fruitsbasket.kr"
    ],
    "keywords": "아이 키 백분위 성장도표 예상키 소아청소년 몸무게 BMI",
    "url": "https://growth.fruitsbasket.kr",
    "catLabel": "입시 · 자격 · 교육",
    "catInk": "#4338ca",
    "svgInner": "<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\" /> <path d=\"m14.5 12.5 2-2\" /> <path d=\"m11.5 9.5 2-2\" /> <path d=\"m8.5 6.5 2-2\" /> <path d=\"m17.5 15.5 2-2\" />"
  },
  {
    "id": "exam",
    "cat": "edu",
    "icon": "book-check",
    "nameKo": "국가기술자격 필기 과락 · 합격점수 계산기 & 핵심공식",
    "taglineKo": "과목별 40점 과락 · 평균 60점 합격 판독 및 전기·산안기·정처기·컴활 공식표",
    "domain": "exam.fruitsbasket.kr",
    "hosts": [
      "exam.fruitsbasket.kr"
    ],
    "keywords": "기사 필기 과락 점수 계산기 CBT 전기기사 산안기 정처기 공식",
    "url": "https://exam.fruitsbasket.kr",
    "catLabel": "입시 · 자격 · 교육",
    "catInk": "#4338ca",
    "svgInner": "<path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\" /> <path d=\"m9 9.5 2 2 4-4\" />"
  },
  {
    "id": "gov",
    "cat": "public",
    "icon": "landmark",
    "nameKo": "정부 보조금 · 2026 기준중위소득 계산기",
    "taglineKo": "가구원수별 중위소득 32%~180% 판독 및 청년·육아·소상공인 지원금 조회",
    "domain": "gov.fruitsbasket.kr",
    "hosts": [
      "gov.fruitsbasket.kr"
    ],
    "keywords": "정부 보조금24 기준중위소득 2026 건보료 청년월세 부모급여",
    "url": "https://gov.fruitsbasket.kr",
    "catLabel": "창업 · 공모 · 안전",
    "catInk": "#15803d",
    "svgInner": "<path d=\"M10 18v-7\" /> <path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\" /> <path d=\"M14 18v-7\" /> <path d=\"M18 18v-7\" /> <path d=\"M3 22h18\" /> <path d=\"M6 18v-7\" />"
  },
  {
    "id": "menu",
    "cat": "public",
    "icon": "utensils",
    "nameKo": "식당 메뉴 원가율 · 배달수수료 순이익 계산기",
    "taglineKo": "식자재·포장 원가율(%) 및 배달앱 수수료·배달비·부가세 차감 후 실순이익 계산",
    "domain": "menu.fruitsbasket.kr",
    "hosts": [
      "menu.fruitsbasket.kr"
    ],
    "keywords": "식당 메뉴 원가율 배달앱 수수료 배달비 마진율 자영업 순이익",
    "url": "https://menu.fruitsbasket.kr",
    "catLabel": "창업 · 공모 · 안전",
    "catInk": "#15803d",
    "svgInner": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /> <path d=\"M7 2v20\" /> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\" />"
  },
  {
    "id": "ev",
    "cat": "public",
    "icon": "plug-zap",
    "nameKo": "전기차 지자체 보조금 · 실구매가 계산기",
    "taglineKo": "시·도별 국고·지방비 보조금 · 청년 생애최초·다자녀 혜택 & 취득세 감면 계산",
    "domain": "ev.fruitsbasket.kr",
    "hosts": [
      "ev.fruitsbasket.kr"
    ],
    "keywords": "전기차 보조금 실구매가 EV3 아이오닉5 모델Y 취득세 감면",
    "url": "https://ev.fruitsbasket.kr",
    "catLabel": "창업 · 공모 · 안전",
    "catInk": "#15803d",
    "svgInner": "<path d=\"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z\" /> <path d=\"m2 22 3-3\" /> <path d=\"M7.5 13.5 10 11\" /> <path d=\"M10.5 16.5 13 14\" /> <path d=\"m18 3-4 4h6l-4 4\" />"
  },
  {
    "id": "airadar",
    "cat": "public",
    "icon": "cpu",
    "nameKo": "AI 해커톤 · 경진대회 · 학회 마감 일정",
    "taglineKo": "국내외 공개 AI 해커톤 · 데이터 경진대회 · 주요 학회 접수 D-Day 비교",
    "domain": "airadar.fruitsbasket.kr",
    "hosts": [
      "airadar.fruitsbasket.kr"
    ],
    "keywords": "AI 해커톤 데이콘 캐글 NeurIPS ICML CVPR 학회 마감",
    "url": "https://airadar.fruitsbasket.kr",
    "catLabel": "창업 · 공모 · 안전",
    "catInk": "#15803d",
    "svgInner": "<path d=\"M12 20v2\" /> <path d=\"M12 2v2\" /> <path d=\"M17 20v2\" /> <path d=\"M17 2v2\" /> <path d=\"M2 12h2\" /> <path d=\"M2 17h2\" /> <path d=\"M2 7h2\" /> <path d=\"M20 12h2\" /> <path d=\"M20 17h2\" /> <path d=\"M20 7h2\" /> <path d=\"M7 20v2\" /> <path d=\"M7 2v2\" /> <rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\" /> <rect x=\"8\" y=\"8\" width=\"8\" height=\"8\" rx=\"1\" />"
  },
  {
    "id": "contest",
    "cat": "public",
    "icon": "trophy",
    "nameKo": "공모전 · 대외활동 상금순 · 마감순 조회",
    "taglineKo": "대학생 · 일반인 영상·디자인·기획·창업 공모전 총상금순 · 마감임박 비교",
    "domain": "contest.fruitsbasket.kr",
    "hosts": [
      "contest.fruitsbasket.kr"
    ],
    "keywords": "대학생 공모전 대외활동 서포터즈 디자인 영상 상금 마감일",
    "url": "https://contest.fruitsbasket.kr",
    "catLabel": "창업 · 공모 · 안전",
    "catInk": "#15803d",
    "svgInner": "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\" /> <path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\" /> <path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\" /> <path d=\"M4 22h16\" /> <path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\" /> <path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\" />"
  },
  {
    "id": "safety",
    "cat": "public",
    "icon": "clipboard-check",
    "nameKo": "행사 · 축제 법정 안전관리계획 체크리스트",
    "taglineKo": "관람객 1,000명·산/수면·화기 기준 재난안전법(21일 전)·공연법 서류 판독",
    "domain": "safety.fruitsbasket.kr",
    "hosts": [
      "safety.fruitsbasket.kr"
    ],
    "keywords": "지역축제 행사 안전관리계획서 재해대처계획 재난안전법 공연법",
    "url": "https://safety.fruitsbasket.kr",
    "catLabel": "창업 · 공모 · 안전",
    "catInk": "#15803d",
    "svgInner": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"m9 14 2 2 4-4\" />"
  },
  {
    "id": "startup",
    "cat": "public",
    "icon": "rocket",
    "nameKo": "K-Startup 정부 창업지원금 · 현금/현물 자부담 계산기",
    "taglineKo": "예창패·초창패·창도패·청창사 총사업비 역산(정부 70% · 현금 10% · 현물 20%)",
    "domain": "startup.fruitsbasket.kr",
    "hosts": [
      "startup.fruitsbasket.kr"
    ],
    "keywords": "예비창업패키지 초기창업패키지 청년창업사관학교 현금 현물 자부담금",
    "url": "https://startup.fruitsbasket.kr",
    "catLabel": "창업 · 공모 · 안전",
    "catInk": "#15803d",
    "svgInner": "<path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\" /> <path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09\" /> <path d=\"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z\" /> <path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05\" />"
  },
  {
    "id": "area",
    "cat": "public",
    "icon": "map-pin",
    "nameKo": "카페 · 식당 · 무인매장 손익분기점(BEP) 계산기",
    "taglineKo": "임대료·인건비·원가율 기반 일 최소 매출(BEP) 및 권리금·시설비 회수 기간 계산",
    "domain": "area.fruitsbasket.kr",
    "hosts": [
      "area.fruitsbasket.kr"
    ],
    "keywords": "상권 손익분기점 BEP 카페 창업 월세 권리금 회수기간",
    "url": "https://area.fruitsbasket.kr",
    "catLabel": "창업 · 공모 · 안전",
    "catInk": "#15803d",
    "svgInner": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />"
  },
  {
    "id": "survive",
    "cat": "public",
    "icon": "umbrella",
    "nameKo": "업종별 생존율 · 희망리턴패키지 폐업철거비 계산기",
    "taglineKo": "외식·소매·서비스 1·3·5년 생존율 비교 및 평당 폐업철거 지원금(최대 400만) 계산",
    "domain": "survive.fruitsbasket.kr",
    "hosts": [
      "survive.fruitsbasket.kr"
    ],
    "keywords": "자영업 생존율 폐업지원금 희망리턴패키지 점포철거비 원상복구",
    "url": "https://survive.fruitsbasket.kr",
    "catLabel": "창업 · 공모 · 안전",
    "catInk": "#15803d",
    "svgInner": "<path d=\"M12 13v7a2 2 0 0 0 4 0\" /> <path d=\"M12 2v2\" /> <path d=\"M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z\" />"
  },
  {
    "id": "s2b",
    "cat": "public",
    "icon": "school",
    "nameKo": "학교장터(S2B) · 국방조달(D2B) 수의계약 한도 계산기",
    "taglineKo": "추정가격 2천만·5천만·1억 1인/2인 수의계약 판독 및 계약·하자보증금 계산",
    "domain": "s2b.fruitsbasket.kr",
    "hosts": [
      "s2b.fruitsbasket.kr"
    ],
    "keywords": "학교장터 S2B 국방전자조달 D2B 1인 수의계약 여성기업 소기업 한도",
    "url": "https://s2b.fruitsbasket.kr",
    "catLabel": "창업 · 공모 · 안전",
    "catInk": "#15803d",
    "svgInner": "<path d=\"M14 21v-3a2 2 0 0 0-4 0v3\" /> <path d=\"M18 4.933V21\" /> <path d=\"m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6\" /> <path d=\"m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11\" /> <path d=\"M6 4.933V21\" /> <circle cx=\"12\" cy=\"9\" r=\"2\" />"
  },
  {
    "id": "sise",
    "cat": "life",
    "icon": "wheat",
    "nameKo": "농수축산물 도매 · 가락시장 경매 시세",
    "taglineKo": "가락시장·강서시장·전국 공판장 농산·수산·축산 실시간 경매가 & 1kg 비교",
    "domain": "sise.fruitsbasket.kr",
    "hosts": [
      "sise.fruitsbasket.kr"
    ],
    "keywords": "가락시장 경매시세 농산물 수산물 축산물 도매가 1kg 단가",
    "url": "https://sise.fruitsbasket.kr",
    "catLabel": "시세 · 생활 · 문화",
    "catInk": "#b45309",
    "svgInner": "<path d=\"M2 22 16 8\" /> <path d=\"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\" /> <path d=\"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\" /> <path d=\"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\" /> <path d=\"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z\" /> <path d=\"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\" /> <path d=\"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\" /> <path d=\"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\" />"
  },
  {
    "id": "mart",
    "cat": "life",
    "icon": "shopping-basket",
    "nameKo": "오늘 장보기 · 마트 소매 물가 비교",
    "taglineKo": "배추·사과·삼겹살·계란 전국 소매평균가 및 평년 대비 제철 알뜰 품목",
    "domain": "mart.fruitsbasket.kr",
    "hosts": [
      "mart.fruitsbasket.kr"
    ],
    "keywords": "장보기 마트 물가 소매가 제철 식재료 계란 삼겹살 가격",
    "url": "https://mart.fruitsbasket.kr",
    "catLabel": "시세 · 생활 · 문화",
    "catInk": "#b45309",
    "svgInner": "<path d=\"m15 11-1 9\" /> <path d=\"m19 11-4-7\" /> <path d=\"M2 11h20\" /> <path d=\"m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4\" /> <path d=\"M4.5 15.5h15\" /> <path d=\"m5 11 4-7\" /> <path d=\"m9 11 1 9\" />"
  },
  {
    "id": "flower",
    "cat": "life",
    "icon": "flower-2",
    "nameKo": "양재 화훼공판장 · 꽃 경매 시세",
    "taglineKo": "aT 화훼공판장 장미·국화·튤립 절화 1속 및 호접란·관엽 실시간 경매가격",
    "domain": "flower.fruitsbasket.kr",
    "hosts": [
      "flower.fruitsbasket.kr"
    ],
    "keywords": "양재 화훼공판장 꽃 시세 장미 국화 튤립 경매가 꽃집",
    "url": "https://flower.fruitsbasket.kr",
    "catLabel": "시세 · 생활 · 문화",
    "catInk": "#b45309",
    "svgInner": "<path d=\"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1\" /> <circle cx=\"12\" cy=\"8\" r=\"2\" /> <path d=\"M12 10v12\" /> <path d=\"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z\" /> <path d=\"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z\" />"
  },
  {
    "id": "scrap",
    "cat": "life",
    "icon": "recycle",
    "nameKo": "고철 · 구리 · 비철금속 시세 계산기",
    "taglineKo": "철스크랩 중량A·구리(A동)·알루미늄·폐지 kg당 단가 및 상차 중량 정산",
    "domain": "scrap.fruitsbasket.kr",
    "hosts": [
      "scrap.fruitsbasket.kr"
    ],
    "keywords": "고철 시세 구리값 비철금속 알루미늄 폐지 고물상 kg 단가",
    "url": "https://scrap.fruitsbasket.kr",
    "catLabel": "시세 · 생활 · 문화",
    "catInk": "#b45309",
    "svgInner": "<path d=\"M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5\" /> <path d=\"M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12\" /> <path d=\"m14 16-3 3 3 3\" /> <path d=\"M8.293 13.596 7.196 9.5 3.1 10.598\" /> <path d=\"m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843\" /> <path d=\"m13.378 9.633 4.096 1.098 1.097-4.096\" />"
  },
  {
    "id": "material",
    "cat": "life",
    "icon": "brick-wall",
    "nameKo": "건설자재 · 철근 · 레미콘 단가 조회",
    "taglineKo": "조달청·표준시장단가 기준 이형철근·레미콘·시멘트·석고보드 권역별 시세",
    "domain": "material.fruitsbasket.kr",
    "hosts": [
      "material.fruitsbasket.kr"
    ],
    "keywords": "철근 단가 레미콘 시멘트 석고보드 건설자재 물량 시세",
    "url": "https://material.fruitsbasket.kr",
    "catLabel": "시세 · 생활 · 문화",
    "catInk": "#b45309",
    "svgInner": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M12 9v6\" /> <path d=\"M16 15v6\" /> <path d=\"M16 3v6\" /> <path d=\"M3 15h18\" /> <path d=\"M3 9h18\" /> <path d=\"M8 15v6\" /> <path d=\"M8 3v6\" />"
  },
  {
    "id": "ocean",
    "cat": "life",
    "icon": "waves",
    "nameKo": "전국 물때표 · 만조간조 · 갯벌 체험 시간표",
    "taglineKo": "서해·남해·동해·제주 음력 8물식 사리·조금 물때 및 해루질·바닷길 시간표",
    "domain": "ocean.fruitsbasket.kr",
    "hosts": [
      "ocean.fruitsbasket.kr"
    ],
    "keywords": "물때표 만조 간조 갯벌체험 해루질 제부도 바닷길 바다낚시",
    "url": "https://ocean.fruitsbasket.kr",
    "catLabel": "시세 · 생활 · 문화",
    "catInk": "#b45309",
    "svgInner": "<path d=\"M2 12q2.5 2 5 0t5 0 5 0 5 0\" /> <path d=\"M2 19q2.5 2 5 0t5 0 5 0 5 0\" /> <path d=\"M2 5q2.5 2 5 0t5 0 5 0 5 0\" />"
  },
  {
    "id": "run",
    "cat": "life",
    "icon": "timer",
    "nameKo": "마라톤 페이스 · 완주시간 계산기 & 대회 일정",
    "taglineKo": "5K·10K·하프·풀코스 구간별 스플릿 통과시간표 및 전국 주요 마라톤 일정",
    "domain": "run.fruitsbasket.kr",
    "hosts": [
      "run.fruitsbasket.kr"
    ],
    "keywords": "마라톤 페이스 계산기 러닝 하프 풀코스 서브4 서울마라톤 춘천마라톤",
    "url": "https://run.fruitsbasket.kr",
    "catLabel": "시세 · 생활 · 문화",
    "catInk": "#b45309",
    "svgInner": "<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" /> <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" /> <circle cx=\"12\" cy=\"14\" r=\"8\" />"
  },
  {
    "id": "concert",
    "cat": "life",
    "icon": "ticket",
    "nameKo": "전국 콘서트 · 뮤지컬 · 전시 티켓 일정",
    "taglineKo": "공연예술통합전산망(KOPIS) 콘서트·뮤지컬·연극 예매 랭킹 및 공연장 안내",
    "domain": "concert.fruitsbasket.kr",
    "hosts": [
      "concert.fruitsbasket.kr"
    ],
    "keywords": "콘서트 뮤지컬 연극 클래식 티켓 예매 일정 KOPIS 공연",
    "url": "https://concert.fruitsbasket.kr",
    "catLabel": "시세 · 생활 · 문화",
    "catInk": "#b45309",
    "svgInner": "<path d=\"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\" /> <path d=\"M13 5v2\" /> <path d=\"M13 17v2\" /> <path d=\"M13 11v2\" />"
  },
  {
    "id": "trot",
    "cat": "life",
    "icon": "mic-vocal",
    "nameKo": "전국 트로트 콘서트 · 지역 축제 일정",
    "taglineKo": "인기 트로트 가수별 전국투어 콘서트 예매 일정 및 지역 축제 큰글씨 조회",
    "domain": "trot.fruitsbasket.kr",
    "hosts": [
      "trot.fruitsbasket.kr"
    ],
    "keywords": "트로트 콘서트 전국투어 지역축제 효도 티켓 일정",
    "url": "https://trot.fruitsbasket.kr",
    "catLabel": "시세 · 생활 · 문화",
    "catInk": "#b45309",
    "svgInner": "<path d=\"m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12\" /> <path d=\"M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5\" /> <circle cx=\"16\" cy=\"7\" r=\"5\" />"
  },
  {
    "id": "tarot",
    "cat": "life",
    "icon": "moon-star",
    "nameKo": "무료 타로 · 78장 카드 해석 백과",
    "taglineKo": "1909 원화 리마스터 원카드·쓰리카드 셔플 뽑기 및 속마음·재물 해석 사전",
    "domain": "tarot.fruitsbasket.kr",
    "hosts": [
      "tarot.fruitsbasket.kr"
    ],
    "keywords": "무료 타로 오늘의 운세 속마음 재물운 메이저 아르카나 78장",
    "url": "https://tarot.fruitsbasket.kr",
    "catLabel": "시세 · 생활 · 문화",
    "catInk": "#b45309",
    "svgInner": "<path d=\"M18 5h4\" /> <path d=\"M20 3v4\" /> <path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />"
  },
  {
    "id": "fortune",
    "cat": "life",
    "icon": "sun-moon",
    "nameKo": "무료 정통 만세력 · 평생사주 · 2인 궁합",
    "taglineKo": "24절기 진태양시 8글자 · 대운·세운 · 길일택일 · 2인 궁합 종합감정서",
    "domain": "fortune.fruitsbasket.kr",
    "hosts": [
      "fortune.fruitsbasket.kr"
    ],
    "keywords": "무료 만세력 사주팔자 평생사주 궁합 택일 오행 일주 오늘의운세 신년운세",
    "url": "https://fortune.fruitsbasket.kr",
    "catLabel": "시세 · 생활 · 문화",
    "catInk": "#b45309",
    "svgInner": "<path d=\"M12 2v2\" /> <path d=\"M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715\" /> <path d=\"M16 12a4 4 0 0 0-4-4\" /> <path d=\"m19 5-1.256 1.256\" /> <path d=\"M20 12h2\" />"
  },
  {
    "id": "tojeong",
    "cat": "life",
    "icon": "book-open",
    "nameKo": "무료 신토정비결 · 144괘 총운 · 월별대조",
    "taglineKo": "선천수·중천수 144괘 원문 작괘 · 1~12월 달력 · 3개년 흐름 · 2인 대조",
    "domain": "tojeong.fruitsbasket.kr",
    "hosts": [
      "tojeong.fruitsbasket.kr"
    ],
    "keywords": "무료 토정비결 신토정비결 2027 토정비결 144괘 신년운세 월별운세 궁합",
    "url": "https://tojeong.fruitsbasket.kr",
    "catLabel": "시세 · 생활 · 문화",
    "catInk": "#9a3412",
    "svgInner": "<path d=\"M12 7v14\" /> <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />"
  },
  {
    "id": "medi",
    "cat": "life",
    "icon": "heart-pulse",
    "nameKo": "응급실 경증 본인부담금(90%) · 달빛어린이병원 계산기",
    "taglineKo": "권역응급실 경증 90% 본인부담 vs 달빛어린이병원·야간약국 공휴가산 비교",
    "domain": "medi.fruitsbasket.kr",
    "hosts": [
      "medi.fruitsbasket.kr"
    ],
    "keywords": "응급실 본인부담금 90% 달빛어린이병원 야간약국 공휴일 가산",
    "url": "https://medi.fruitsbasket.kr",
    "catLabel": "시세 · 생활 · 문화",
    "catInk": "#b45309",
    "svgInner": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" /> <path d=\"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\" />"
  },
  {
    "id": "camp",
    "cat": "life",
    "icon": "tent-tree",
    "nameKo": "전국 자연휴양림 추첨일정 · 다자녀 감면 계산기",
    "taglineKo": "숲나들e 매월 4~9일 추첨일정 및 주중·성수기 다자녀·장애인·보훈 감면 계산",
    "domain": "camp.fruitsbasket.kr",
    "hosts": [
      "camp.fruitsbasket.kr"
    ],
    "keywords": "국립자연휴양림 숲나들e 추첨일정 다자녀 할인 야영데크 객실료",
    "url": "https://camp.fruitsbasket.kr",
    "catLabel": "시세 · 생활 · 문화",
    "catInk": "#b45309",
    "svgInner": "<circle cx=\"4\" cy=\"4\" r=\"2\" /> <path d=\"m14 5 3-3 3 3\" /> <path d=\"m14 10 3-3 3 3\" /> <path d=\"M17 14V2\" /> <path d=\"M17 14H7l-5 8h20Z\" /> <path d=\"M8 14v8\" /> <path d=\"m9 14 5 8\" />"
  },
  {
    "id": "nongyak",
    "cat": "life",
    "icon": "sprout",
    "nameKo": "농약 희석배수 · 물 말(20L)·드럼(500L) 계산기",
    "taglineKo": "500배~3,000배 희석배수별 정확한 약제량(mL·g) 및 밭 평수별 살포 물량 환산",
    "domain": "nongyak.fruitsbasket.kr",
    "hosts": [
      "nongyak.fruitsbasket.kr"
    ],
    "keywords": "농약 희석배수 계산기 1000배 500배 1말 20L 500L PLS",
    "url": "https://nongyak.fruitsbasket.kr",
    "catLabel": "시세 · 생활 · 문화",
    "catInk": "#b45309",
    "svgInner": "<path d=\"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3\" /> <path d=\"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4\" /> <path d=\"M5 21h14\" />"
  }
];

function formatViewsKo(monthlyViews, fallbackBadgeKo) {
  if (!Number.isFinite(monthlyViews) || monthlyViews < MIN_DISPLAY_VIEWS) {
    return fallbackBadgeKo.replace(/\s*▲/g, '');
  }
  if (monthlyViews >= 10_000) {
    const man = Math.floor(monthlyViews / 1_000) / 10;
    return `월 ${man.toFixed(man % 1 === 0 ? 0 : 1)}만+회`;
  }
  const floored = Math.floor(monthlyViews / 100) * 100;
  return `월 ${floored.toLocaleString('ko-KR')}+회`;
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
      fallbackBadgeKo: isSurging ? '시즌 급상승' : '신규 오픈',
      fallbackBadgeEn: isSurging ? 'Seasonal' : 'New',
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

function renderLucideSvg(inner, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

function renderBannerGridHtml() {
  return SERVICES.map(
    (svc) => `        <li class="palette-banner-item svc-card-item" data-cat="${svc.cat}" data-search="${svc.nameKo} ${svc.taglineKo} ${svc.domain} ${svc.keywords}">
          <a class="svc-card" href="${svc.url}" style="--cat-ink:${svc.catInk}">
            <div class="svc-card-head">
              <span class="svc-icon-box" aria-hidden="true">
                ${renderLucideSvg(svc.svgInner, 20)}
              </span>
              <div class="svc-title-wrap">
                <strong class="svc-name">${svc.nameKo}</strong>
                <span class="svc-meta">${svc.domain} · ${svc.catLabel}</span>
              </div>
              <span class="svc-arrow" aria-hidden="true">
                ${renderLucideSvg(ARROW_UP_RIGHT_INNER, 16)}
              </span>
            </div>
            <p class="svc-desc">${svc.taglineKo}</p>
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
            <a class="rank-row" href="${svc.url}" style="--cat-ink:${svc.catInk}">
              <span class="rank-left">
                <span class="rank-num${isTop3 ? ' rank-num--top' : ''}">${r.rank}</span>
                <span class="rank-icon-box" aria-hidden="true">
                  ${renderLucideSvg(svc.svgInner, 18)}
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

  console.log(`Generated ${SERVICES.length} unified Lucide service cards + TOP ${rankings.length} leaderboard.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
