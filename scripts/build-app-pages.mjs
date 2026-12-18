import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  injectSeoIntoHtmlTemplate,
  escapeHtmlAttr,
} from '../../app-kit/packages/core/src/seoEngine.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const SITE_ORIGIN = 'https://fruitsbasket.kr';
const SITE_NAME = '후르츠 바스켓 · FRUITS BASKET';
const PLAY_DEV_URL = 'https://play.google.com/store/apps/dev?id=5714852458849310162';
const CSS_VER = '20261218v40';

/**
 * All 23 live Google Play apps by FRUITS BASKET (strictly excluding separate project Penclet).
 */
export const APPS_CATALOG = [
  {
    slug: 'gold',
    packageName: 'kr.fruitsbasket.gold',
    name: '금시세 · KRX 순금 1돈',
    shortName: '금시세 · KRX 순금',
    enName: 'KRX Gold Price',
    category: 'market',
    categoryLabel: '국내 시세',
    schemaCategory: 'FinanceApplication',
    tint: 'amber',
    tagline: '한국거래소(KRX) 순금 1g·1돈 실시간 시세와 24K·18K·14K 살 때·팔 때 정산기',
    summary:
      '한국거래소(KRX) 현물 금시장 공공데이터를 기반으로 오늘 순금 1돈(3.75g)·1g 시세와 24K·18K·14K 실제 매입·매도 정산가를 즉시 계산해 주는 무료 Android 앱입니다.',
    webUrl: '/gold/',
    webLabel: '웹 계산기 바로 쓰기',
    highlights: [
      { title: 'KRX 실시간 순금 시세', desc: '한국거래소 금시장 1g·1돈(3.75g) 기준가와 전일 대비 등락률을 한눈에 확인합니다.' },
      { title: '24K · 18K · 14K 정산 계산', desc: '부가세(10%)와 공임·차감률을 반영해 금은방 살 때/팔 때 실수령액을 바로 산출합니다.' },
      { title: '보유 금 합산 보관함', desc: '집에 보유한 돌반지·골드바 중량을 기기에 로컬 저장해 현재 평가액을 자동 합산합니다.' },
      { title: '아침·마감 정시 시세 알림', desc: '매일 오전 9:30, 오후 4:00 원하는 시각에 오늘의 금시세 알림을 받아볼 수 있습니다.' },
    ],
  },
  {
    slug: 'wholesale',
    packageName: 'kr.fruitsbasket.wholesale',
    name: '농산물·과일 도매 시세 - 가락시장',
    shortName: '농산물·과일 도매 시세',
    enName: 'Korea Wholesale Market',
    category: 'market',
    categoryLabel: '국내 시세',
    schemaCategory: 'UtilitiesApplication',
    tint: 'green',
    tagline: '가락시장·전국 29개 공영 도매시장 농산물·과일 실시간 경매가와 1kg 원탭 환산',
    summary:
      '가락시장·강서시장 등 전국 29개 공영 도매시장의 채소·과일·양념류 실시간 경매 시세를 1kg 단가로 자동 환산해 비교할 수 있는 식자재·유통·자영업자 필수 시세 앱입니다.',
    webUrl: '/sise/',
    webLabel: '웹 시세표 바로 보기',
    highlights: [
      { title: '전국 29개 도매시장 경매가', desc: '가락시장·강서·구리·부산·대구 등 공영 도매시장 법인별 낙찰가를 빠르게 조회합니다.' },
      { title: '1kg 단가 자동 환산', desc: '10kg·15kg·20kg 상자 단위가 달라도 1kg 기준 단가로 바로 비교해 사입 판단을 돕습니다.' },
      { title: '품종 · 등급 · 산지 비교', desc: '특·상·중 등급과 산지별 가격 편차를 한 화면에서 비교하고 최저·최고 시장을 찾습니다.' },
      { title: '관심 품목 북마크 & 알림', desc: '자주 사입하는 품목만 즐겨찾기해 두고 매일 아침 경매 마감 시세를 확인합니다.' },
    ],
  },
  {
    slug: 'grocery',
    packageName: 'kr.fruitsbasket.grocery',
    name: '오늘 장보기 · 마트 소매 물가',
    shortName: '오늘 장보기 · 마트 물가',
    enName: 'Korea Grocery Prices',
    category: 'market',
    categoryLabel: '국내 시세',
    schemaCategory: 'ShoppingApplication',
    tint: 'teal',
    tagline: '배추·사과·삼겹살·계란 전국 소매 평균가와 평년 대비 제철 알뜰 식재료 판정',
    summary:
      '한국농수산식품유통공사(KAMIS) 공공데이터로 전국·7개 권역 전통시장과 대형마트의 오늘 식재료 소매 물가를 비교하고 평년보다 저렴한 제철 품목을 3초 만에 골라냅니다.',
    webUrl: '/mart/',
    webLabel: '웹 물가표 바로 보기',
    highlights: [
      { title: '오늘의 알뜰 · 급등 식재료', desc: '평년 가격 대비 지금 싸게 살 수 있는 제철 알뜰 품목과 급등 품목을 자동 정리합니다.' },
      { title: '전통시장 vs 대형마트 비교', desc: '품목별로 전통시장과 대형마트 평균 소매가를 나란히 비교해 장보기 예산을 아낍니다.' },
      { title: '100g 가성비 계산 & 체크리스트', desc: '묶음·대용량 상품의 100g당 단가를 계산하고 장보기 메모를 기기에 바로 저장합니다.' },
      { title: '회원가입 없는 즉시 조회', desc: '복잡한 로그인 없이 앱을 열자마자 오늘 장바구니 핵심 식재료 시세를 확인합니다.' },
    ],
  },
  {
    slug: 'flower',
    packageName: 'kr.fruitsbasket.flower',
    name: '꽃 경매 · 양재 화훼 시세',
    shortName: '양재 화훼 · 꽃 경매 시세',
    enName: 'Yangjae Flower Auction',
    category: 'market',
    categoryLabel: '국내 시세',
    schemaCategory: 'UtilitiesApplication',
    tint: 'rose',
    tagline: 'aT 양재 화훼공판장 장미·국화·튤립 절화 1속 및 호접란·관엽 실시간 경매가격',
    summary:
      'aT 양재 화훼공판장의 절화·난·관엽 실시간 경매 단가와 반입량을 빠르게 확인하고, 플로리스트·꽃집 창업자를 위한 혼합 꽃다발 사입 원가까지 바로 계산하는 전용 앱입니다.',
    webUrl: '/flower/',
    webLabel: '웹 화훼 시세 보기',
    highlights: [
      { title: 'aT 양재 화훼공판장 실시간 단가', desc: '절화(장미·국화·튤립·프리지아), 난, 관엽 품종별 최고·평균·최저 낙찰가를 제공합니다.' },
      { title: '전년 동기 & 반입량 시그널', desc: '졸업·어버이날·성수기 반입량 변동과 작년 동기 시세를 비교해 사입 타이밍을 잡습니다.' },
      { title: '혼합 꽃다발 원가 계산기', desc: '최대 5종 꽃과 부자재 단가를 조합해 다발당 사입 원가와 권장 판매가를 산출합니다.' },
      { title: '관심 품종 즐겨찾기', desc: '매장에서 자주 쓰는 핵심 품종만 모아두고 새벽 경매 직후 가격을 빠르게 점검합니다.' },
    ],
  },
  {
    slug: 'seafood',
    packageName: 'kr.fruitsbasket.seafood',
    name: '수산물 위판 · 경매 시세 - 수협 어시장',
    shortName: '수산물 위판 · 경매 시세',
    enName: 'Korea Seafood Auction',
    category: 'market',
    categoryLabel: '국내 시세',
    schemaCategory: 'UtilitiesApplication',
    tint: 'sky',
    tagline: '전국 12개 권역 수협 산지 위판장 활어·선어·갑각류 실시간 경매가와 사입 원가 계산',
    summary:
      '전국 주요 수협 산지 위판장의 광어·우럭·갈치·오징어·꽃게·대게 실시간 경매 시세를 일상 어종명으로 검색하고, 상자 단가를 1kg·1마리 원가로 즉시 환산하는 수산물 시세 앱입니다.',
    webUrl: '/seafood/',
    webLabel: '웹 수산물 시세 보기',
    highlights: [
      { title: '전국 수협 산지 위판가 조회', desc: '부산·인천·목포·통영·제주·여수 등 전국 주요 수협 위판장의 일일 경매가를 제공합니다.' },
      { title: '활어 · 선어 · 갑각류 · 패류 분류', desc: '일상어 자동 검색과 어종 카테고리 필터로 원하는 수산물을 2터치 만에 찾습니다.' },
      { title: '위판장별 최저 · 최고가 비교', desc: '같은 어종이라도 산지별 경매 단가 차이를 한눈에 비교해 사입 효율을 높입니다.' },
      { title: '상자 → 1kg · 1마리 원가 환산', desc: '위판 상자(C/S) 가격을 실제 판매·손질 기준 1kg 및 마리당 원가로 즉시 계산합니다.' },
    ],
  },
  {
    slug: 'livestock',
    packageName: 'kr.fruitsbasket.livestock',
    name: '한우·한돈 축산 경매 시세 - 정육 원가',
    shortName: '한우·한돈 축산 시세',
    enName: 'Korea Livestock Price',
    category: 'market',
    categoryLabel: '국내 시세',
    schemaCategory: 'UtilitiesApplication',
    tint: 'coral',
    tagline: '축산물품질평가원 한우 1++·1+·1등급 거세우 및 한돈 지육 kg당 도매 경락가 일일 시세',
    summary:
      '축산물품질평가원(EKAPE) 공공데이터 기반 한우 등급별·한돈 권역별 도매 경락가와 삼겹살·목살·계란 시세를 확인하고 정육 100g·1근 원가와 판매가를 계산하는 축산 전용 앱입니다.',
    webUrl: '/livestock/',
    webLabel: '웹 축산 시세 보기',
    highlights: [
      { title: '한우 1++ · 1+ · 1등급 경락가', desc: '거세우·암소 등급별 kg당 경매 평균가와 도축 두수 흐름을 매일 업데이트합니다.' },
      { title: '한돈 지육 & 부위별 시세', desc: '제주 포함 권역별 돼지 지육 경락가와 삼겹살·목살·앞다리·닭·계란 시세를 함께 봅니다.' },
      { title: '정육 100g · 1근 원가 계산기', desc: '지육 매입가와 정육 수율을 입력하면 100g·600g(1근) 기준 원가와 마진을 즉시 계산합니다.' },
      { title: '정시 시세 알림', desc: '매일 경매가 확정 시점에 맞춰 원하는 시각에 알림을 받아볼 수 있습니다.' },
    ],
  },
  {
    slug: 'salgu',
    packageName: 'com.fruitsbasket.salgu',
    name: '살구 (SALGU) · KIIP 사회통합프로그램 시험 대비',
    shortName: '살구 · KIIP 시험 대비',
    enName: 'SALGU KIIP Prep',
    category: 'study',
    categoryLabel: '학습 · 언어 · AI',
    schemaCategory: 'EducationalApplication',
    tint: 'peach',
    tagline: '한국 체류 이주민을 위한 무료 사회통합프로그램(KIIP) 사전평가·종합평가·귀화 면접 앱',
    summary:
      '사전평가부터 1~5단계 중간·종합평가(영주용·귀화용)까지, 회원가입 없이 무료로 1,900+ 핵심 기출과 실전 모의고사를 풀고 오답을 복습할 수 있는 KIIP 학습 앱입니다.',
    webUrl: '/salgu',
    webLabel: '살구 안내 페이지',
    highlights: [
      { title: '단계별 · 영역별 문제풀이', desc: '한국어와 한국문화, 한국사회 이해 핵심 단원별 문제를 깔끔한 OMR 화면으로 연습합니다.' },
      { title: '실전 시간제한 모의고사', desc: '실제 종합평가 형식에 맞춘 실전 모의고사로 영주·귀화 시험 감각을 키웁니다.' },
      { title: '오답 노트 & 북마크 복습', desc: '틀린 문제와 헷갈리는 지문만 자동 모아 시험 직전 빠르게 반복 학습할 수 있습니다.' },
      { title: '회원가입 없는 무료 학습', desc: '개인정보 수집이나 복잡한 가입 절차 없이 설치 직후 바로 문제 풀이를 시작합니다.' },
    ],
  },
  {
    slug: 'cozyvoca',
    packageName: 'kr.fruitsbasket.cozyvoca',
    name: '코지보카 · 픽셀 방 꾸미기 영단어',
    shortName: '코지보카 · 픽셀 영단어',
    enName: 'CozyVoca Pixel Vocab',
    category: 'study',
    categoryLabel: '학습 · 언어 · AI',
    schemaCategory: 'EducationalApplication',
    tint: 'sage',
    tagline: '내 픽셀 방을 꾸미며 외우는 8,296 영단어 · 수능·일상·TOEIC·SAT + FSRS 간격반복',
    summary:
      '영단어를 외울수록 코인을 모아 아늑한 픽셀 서재와 귀여운 펫 10종을 꾸미는 감성 학습 앱입니다. 과학적 FSRS 망각곡선 복습과 1시간 오리지널 로파이 OST를 기본 제공합니다.',
    highlights: [
      { title: '8,296 필수 영단어 팩', desc: '초중고·수능·일상회화·TOEIC·SAT 핵심 영단어와 예문·원어민 발음을 단계별로 제공합니다.' },
      { title: 'FSRS 과학적 간격반복', desc: '내가 헷갈리는 단어만 잊어버리기 직전에 다시 꺼내 주는 최신 기억 알고리즘을 탑재했습니다.' },
      { title: '픽셀 방 꾸미기 & 펫 10종', desc: '복습 보상으로 가구·조명·화분·반려동물을 배치해 나만의 아늑한 공부방을 완성합니다.' },
      { title: '집중용 1시간 오리지널 OST', desc: '아침·오후·노을·밤 시간대 분위기에 맞춘 로파이 BGM으로 몰입감 있게 공부합니다.' },
    ],
  },
  {
    slug: 'philora',
    packageName: 'kr.fruitsbasket.philora',
    name: 'Philora · AI 철학자·위인 1:1 대화',
    shortName: 'Philora · AI 철학자 대화',
    enName: 'AI Character Chat - Philora',
    category: 'study',
    categoryLabel: '학습 · 언어 · AI',
    schemaCategory: 'EducationApplication',
    tint: 'amber',
    tagline: '소크라테스·니체·마르쿠스 아우렐리우스 등 역사 속 철학자와 고민을 나누는 AI 대화 앱',
    summary:
      '막막한 선택이나 관계, 일상의 고민을 역사 속 위대한 철학자·사상가 페르소나와 1:1로 깊이 있게 대화하며 스스로의 관점을 정리해 보는 AI 철학 대화 앱입니다.',
    highlights: [
      { title: '철학자별 고유 사고방식 구현', desc: '소크라테스의 산파술, 스토아 철학의 냉철한 통찰 등 각 사상가의 실제 철학 프레임으로 답합니다.' },
      { title: '아첨 없는 솔직한 성찰 대화', desc: '뻔한 위로 대신 질문을 되묻고 핵심 전제를 짚어 주며 스스로 답을 찾도록 돕습니다.' },
      { title: '한국어 · 영어 · 일본어 · 스페인어', desc: '다국어 자연어 대화를 지원해 원하는 언어로 깊이 있는 문답을 이어갈 수 있습니다.' },
      { title: '깔끔한 미니멀 채팅 UI', desc: '잡다한 배너나 방해 요소 없이 대화 본문에 온전히 집중할 수 있는 화면으로 설계했습니다.' },
    ],
  },
  {
    slug: 'mariq',
    packageName: 'kr.fruitsbasket.mariq',
    name: 'MARIQ · 매일 5분 숫자 두뇌 퍼즐',
    shortName: 'MARIQ · 숫자 퍼즐',
    enName: 'MARIQ: Number Brain Puzzle',
    category: 'lifestyle',
    categoryLabel: '퍼즐 · 라이프 · 운세',
    schemaCategory: 'GameApplication',
    tint: 'sky',
    tagline: '짧고 명쾌한 규칙으로 매일 3~5분 두뇌를 깨우는 미니멀 숫자 조합 퍼즐 게임',
    summary:
      '복잡한 튜토리얼이나 과금 유도 없이, 맑고 산뜻한 타일 위에서 숫자를 조합해 목표 값을 완성하는 미니멀 두뇌 퍼즐 게임입니다. 출퇴근길 3분 집중 루틴으로 제격입니다.',
    highlights: [
      { title: '3초 만에 이해되는 직관적 규칙', desc: '숫자 타일을 결합해 목표 패턴을 맞추는 깔끔한 논리 구조로 누구나 바로 몰입합니다.' },
      { title: '데일리 챌린지 & 기록 갱신', desc: '매일 새로운 보드로 두뇌 워밍업을 하고 최고 점수와 연속 기록을 이어갈 수 있습니다.' },
      { title: '촉각적인 타일 피드백', desc: '가볍고 산뜻한 MARIQ 컬러 팔레트와 경쾌한 조작감으로 눈의 피로 없이 즐깁니다.' },
      { title: '오프라인 쾌적 플레이', desc: '비행기 모드나 지하철에서도 끊김 없이 가볍게 실행됩니다.' },
    ],
  },
  {
    slug: 'palja',
    packageName: 'kr.fruitsbasket.palja',
    name: 'PALJA · 정통 사주팔자 · 만세력 · 토정비결',
    shortName: 'PALJA · 사주팔자·만세력',
    enName: 'Bazi & Saju Birth Chart: PALJA',
    category: 'lifestyle',
    categoryLabel: '퍼즐 · 라이프 · 운세',
    schemaCategory: 'LifestyleApplication',
    tint: 'crimson',
    tagline: '진태양시 정밀 만세력, 60갑자 일주 성향, 10년 대운·토정비결 144괘 & 연애 궁합',
    summary:
      '출생 도시의 진태양시(True Solar Time)를 보정한 정통 사주팔자(만세력)와 오행 균형, 10년 대운, 2인 궁합, 144괘 토정비결을 과장 없는 담백한 에디토리얼 문장으로 풀어냅니다.',
    webUrl: 'https://palja.fruitsbasket.kr',
    webLabel: 'PALJA 웹 보기',
    highlights: [
      { title: '진태양시 정밀 만세력 원국', desc: '출생지 경도를 보정한 연·월·일·시주 8글자와 오행(목·화·토·금·수)·십성 비율을 계산합니다.' },
      { title: '60갑자 일주 & 데일리 타이밍', desc: '막연한 미사여구 대신 오늘 밀고 나갈 일과 잠시 쉬어갈 포인트를 구체적으로 짚어줍니다.' },
      { title: '10년 대운 · 144괘 토정비결', desc: '지나온 5년의 변곡점과 현재 대운 흐름, 올해·내년 토정비결을 차분하게 조망합니다.' },
      { title: '2인 궁합 & AI 사주 문답', desc: '연인·친구·동료와의 합·충 구조를 비교하고 내 원국을 바탕으로 궁금한 점을 질문합니다.' },
    ],
  },
  {
    slug: 'inhouse',
    packageName: 'kr.fruitsbasket.inhouse',
    name: 'IN–HOUSE · 정통 서양 점성술 & 데일리 트랜짓',
    shortName: 'IN–HOUSE · 서양 점성술',
    enName: 'Birth Chart & Zodiac: IN–HOUSE',
    category: 'lifestyle',
    categoryLabel: '퍼즐 · 라이프 · 운세',
    schemaCategory: 'LifestyleApplication',
    tint: 'indigo',
    tagline: '실제 천문 좌표 기반 네이탈 차트(Big Three · 10행성 · 12하우스)와 실시간 트랜짓',
    summary:
      '실제 천문 역학으로 태양·달·상승궁(Big Three)과 10개 행성, 12하우스, 애스펙트를 정확히 계산해 오늘의 행성 트랜짓과 시나스트리 궁합을 현대적인 문체로 해석합니다.',
    webUrl: 'https://inhouse.fruitsbasket.kr',
    webLabel: 'IN–HOUSE 웹 보기',
    highlights: [
      { title: '정밀 네이탈 출생 차트', desc: 'Whole Sign · Porphyry · Placidus 하우스 체계를 자유롭게 전환하며 차트를 분석합니다.' },
      { title: '오늘의 실시간 행성 트랜짓', desc: '현재 하늘의 행성이 내 출생 차트와 맺는 각도를 바탕으로 오늘의 핵심 흐름을 안내합니다.' },
      { title: '5축 시나스트리(궁합) 분석', desc: '감정·소통·가치관·끌림·갈등 5가지 축으로 상대방과의 점성술 궁합을 입체 비교합니다.' },
      { title: '21개 언어 글로벌 지원', desc: '한국어·영어·일본어를 포함한 21개 언어로 광고 없이 깔끔하게 이용할 수 있습니다.' },
    ],
  },
  {
    slug: 'indeck',
    packageName: 'kr.fruitsbasket.indeck.tarot',
    name: 'IN–DECK · 1909 클래식 78장 타로 리딩',
    shortName: 'IN–DECK · 78장 타로',
    enName: 'Tarot Reading & Cards: IN–DECK',
    category: 'lifestyle',
    categoryLabel: '퍼즐 · 라이프 · 운세',
    schemaCategory: 'LifestyleApplication',
    tint: 'violet',
    tagline: '1909 라이더-웨이트 원화 78장 직접 셔플 · 원카드·쓰리카드·연애·진로 스프레드',
    summary:
      '1909년 파멜라 콜먼 스미스 오리지널 타로 78장을 정방향·역방향까지 섬세하게 리마스터해 원카드·쓰리카드·켈틱 크로스 리딩과 깊이 있는 해석을 제공하는 타로 앱입니다.',
    webUrl: '/tarot/',
    webLabel: '웹 무료 타로 보기',
    highlights: [
      { title: '1909 오리지널 78장 풀덱', desc: '메이저 아르카나 22장과 마이너 아르카나 56장 전체를 선명한 고해상도 카드로 담았습니다.' },
      { title: '상황별 맞춤 스프레드', desc: '오늘의 원카드, 과거-현재-미래 3카드, 속마음·관계, 선택 양자택일 스프레드를 지원합니다.' },
      { title: '과장 없는 현실적 해석', desc: '근거 없는 공포나 아첨 없이 카드의 상징과 오늘의 실천 조언을 명료하게 풀어냅니다.' },
      { title: '리딩 일지 & 78장 카드 사전', desc: '뽑은 카드 기록을 기기에 저장해 되돌아보고, 각 카드의 정·역방향 의미를 사전처럼 찾아봅니다.' },
    ],
  },
  {
    slug: 'workout',
    packageName: 'kr.fruitsbasket.stickfit3d',
    name: 'Home Workout · 3D 무장비 홈트레이닝 코치',
    shortName: 'Home Workout · 3D 홈트',
    enName: 'Home Workout: Fitness Coach',
    category: 'lifestyle',
    categoryLabel: '퍼즐 · 라이프 · 운세',
    schemaCategory: 'HealthApplication',
    tint: 'emerald',
    tagline: '기구 없이 집에서 따라 하는 3D 동작 가이드 · 부위별 루틴 · 인터벌 타이머',
    summary:
      '헬스장이나 운동 기구 없이 하루 7~15분, 3D 동작 시범과 음성·진동 카운트다운에 맞춰 복근·상체·하체·전신 홈트레이닝 루틴을 꾸준히 이어가는 피트니스 앱입니다.',
    highlights: [
      { title: '직관적인 3D 동작 가이드', desc: '스쿼트·플랭크·런지 등 핵심 맨몸 운동 자세를 3D 캐릭터 애니메이션으로 쉽게 따라 합니다.' },
      { title: '부위별 · 난이도별 맞춤 루틴', desc: '초보자 7분 전신 워밍업부터 복근·하체·상체 집중 코스까지 컨디션에 맞춰 고릅니다.' },
      { title: '자동 인터벌 타이머 & 휴식 안내', desc: '운동 시간과 휴식 카운트다운을 자동 진행해 화면을 매번 누를 필요 없이 몰입합니다.' },
      { title: '로컬 운동 캘린더 기록', desc: '완료한 루틴과 연속 운동 일수를 기기에 기록해 매일의 성취감을 눈으로 확인합니다.' },
    ],
  },
  {
    slug: 'rowlock',
    packageName: 'com.fruitsbasket.rowlock',
    name: 'RowLock · 뜨개질·코바늘 단수 카운터',
    shortName: 'RowLock · 뜨개질 카운터',
    enName: 'RowLock: Knitting Row Counter',
    category: 'lifestyle',
    categoryLabel: '퍼즐 · 라이프 · 운세',
    schemaCategory: 'UtilitiesApplication',
    tint: 'coral',
    tagline: '볼륨 버튼 카운팅 · 연동 반복 패턴 · PDF 도안 자(Ruler)를 지원하는 오프라인 뜨개 카운터',
    summary:
      '대바늘·코바늘 작업 중 손을 떼지 않고 스마트폰 볼륨 키나 대형 탭 영역으로 단수를 세고, 여러 프로젝트와 연동 반복 단수, PDF 도안 하이라이트 자까지 관리하는 전용 앱입니다.',
    highlights: [
      { title: '볼륨 버튼 & 노룩 원탭 카운팅', desc: '뜨개질 흐름이 끊기지 않도록 물리 볼륨 버튼과 넓은 화면 탭으로 즉시 단수를 올립니다.' },
      { title: '연동 반복 패턴 (Linked Repeats)', desc: '메인 단수가 올라갈 때 무늬 반복·늘림/줄임 보조 카운터가 자동으로 함께 연동됩니다.' },
      { title: 'PDF 도안 뷰어 & 이동형 자', desc: '가지고 있는 PDF 뜨개 도안을 불러와 현재 뜨는 줄에 하이라이트 자를 대고 작업합니다.' },
      { title: '100% 오프라인 · 계정 불필요', desc: '로그인 없이 무제한 프로젝트를 기기에 안전하게 보관합니다.' },
    ],
  },
  {
    slug: 'bakers',
    packageName: 'com.fruitsbasket.bakerspercent',
    name: "Baker's % · 사워도우 베이커스 퍼센트 계산기",
    shortName: "Baker's % · 베이킹 계산기",
    enName: "Baker's %: Sourdough Hydration",
    category: 'lifestyle',
    categoryLabel: '퍼즐 · 라이프 · 운세',
    schemaCategory: 'FoodAndDrinkApplication',
    tint: 'amber',
    tagline: '사워도우 가수율(Hydration) · 르방 비율 · 다중 반죽 배합량 자동 스케일링 계산기',
    summary:
      '홈베이커와 아티장 제빵사를 위해 밀가루 총량 기준 가수율, 르방(스타터) 수분 보정, 소금·재료 배합을 오프라인에서 1초 만에 스케일링해 주는 전문 베이킹 계산기입니다.',
    highlights: [
      { title: '정확한 실질 가수율 계산', desc: '르방(천연발효종) 자체의 밀가루·물 비율까지 합산해 반죽의 진짜 최종 가수율을 계산합니다.' },
      { title: '반죽 개수 · 중량 원탭 스케일링', desc: '1덩이 레시피를 3덩이·5덩이 또는 목표 총중량(g)으로 즉시 환산합니다.' },
      { title: '나만의 레시피 북 저장', desc: '성공한 깜빠뉴·치아바타·식빵 배합표를 기기에 저장하고 언제든 꺼내 씁니다.' },
      { title: '발효 타이머 & 밀가루 블렌드', desc: '강력분·통밀·호밀 혼합 비율 조절과 오토리즈·폴딩 알림을 함께 관리합니다.' },
    ],
  },
  {
    slug: 'impulse',
    packageName: 'com.fruitsbasket.impulsepause',
    name: 'Impulse Pause · 충동소비 48~72시간 쿨다운',
    shortName: 'Impulse Pause · 소비 쿨다운',
    enName: 'Impulse Pause: 48h Cart Jail',
    category: 'lifestyle',
    categoryLabel: '퍼즐 · 라이프 · 운세',
    schemaCategory: 'FinanceApplication',
    tint: 'teal',
    tagline: '사고 싶은 물건을 48~72시간 장바구니에 잠가 두고 시급 환산으로 충동구매를 막는 앱',
    summary:
      '충동구매 직전 상품과 가격을 등록하면 48~72시간 쿨다운 타이머를 걸고, 내 시급 기준 몇 시간의 노동 가치인지 계산해 불필요한 지출을 자연스럽게 줄여주는 절약 도우미입니다.',
    highlights: [
      { title: '48h · 72h 쿨다운 장바구니 감옥', desc: '지금 당장 결제하는 대신 쿨다운 타이머에 넣어두고 시간이 지난 뒤 다시 판단합니다.' },
      { title: '내 노동 시간(시급) 자동 환산', desc: '물건 가격을 내 시급 기준 근무 시간으로 보여줘 체감 가치를 객관적으로 확인합니다.' },
      { title: '절약 누적 금액 대시보드', desc: '구매를 포기하고 넘긴 항목들의 합계를 누적 절약액으로 시각화해 동기부여를 줍니다.' },
      { title: '계좌 연동 없는 프라이빗 저장', desc: '민감한 금융 계좌 연동 없이 모든 기록이 사용자 기기 내부에만 저장됩니다.' },
    ],
  },
  {
    slug: 'passflit',
    packageName: 'com.passflit.exam',
    name: 'US Citizenship Test 2027 (128) · 미국 시민권 시험',
    shortName: 'US Citizenship 128',
    enName: 'US Citizenship Test 2027 (128)',
    category: 'usexam',
    categoryLabel: '미국 자격시험',
    schemaCategory: 'EducationalApplication',
    tint: 'navy',
    tagline: 'USCIS 공식 128문항 시민권(Civics) 시험 · 구술 인터뷰 시뮬레이터 · 오디오 학습',
    summary:
      '미국 귀화(N-400) 인터뷰 대비를 위해 USCIS 공식 128문항 Civics 문제, 주별 선출직 자동 매칭, 핸즈프리 오디오 드라이브 모드, 영어 읽기·쓰기 연습을 100% 오프라인으로 제공합니다.',
    highlights: [
      { title: 'USCIS 공식 128 Civics 전 문항', desc: '2026~2027 최신 개정 기준 공식 질문·모범답안과 65/20 특별 면제 필터를 지원합니다.' },
      { title: '실전 구술 인터뷰 시뮬레이터', desc: '실제 이민국 심사관 면접 흐름처럼 무작위 출제·채점으로 합격선을 점검합니다.' },
      { title: '오디오 드라이브 & 읽기·쓰기', desc: '운전·이동 중 듣기 반복 학습과 공식 어휘 기반 영어 읽기·쓰기 받아쓰기 연습을 제공합니다.' },
      { title: '100% 오프라인 · 지역 정치인 안내', desc: '거주 주(State)를 고르면 해당 주의 상원의원·주지사 확인 링크를 바로 연결합니다.' },
    ],
  },
  {
    slug: 'usdmv',
    packageName: 'com.fruitsbasket.usdmv',
    name: 'US DMV Permit Test 2027 · 미국 운전면허 필기',
    shortName: 'US DMV Permit 2027',
    enName: 'US DMV Permit Test 2027: Signs',
    category: 'usexam',
    categoryLabel: '미국 자격시험',
    schemaCategory: 'EducationalApplication',
    tint: 'navy',
    tagline: '미국 50개 주 맞춤형 DMV 운전면허 필기 모의고사 · 200문항 · MUTCD 도로표지판 50종',
    summary:
      '캘리포니아·텍사스·뉴욕 등 미국 50개 주의 합격 기준과 문항 수에 맞춘 DMV 필기시험 시뮬레이터와 50종 공식 도로표지판(MUTCD) 도감을 오프라인으로 학습하는 앱입니다.',
    highlights: [
      { title: '미국 50개 주 합격 기준 맞춤', desc: '주별로 다른 문항 수와 통과 점수를 반영해 실제 시험과 동일한 조건으로 연습합니다.' },
      { title: '200개 핵심 법규 · 방어운전 문제', desc: '우회전·음주 규정·스쿨버스·양보 우선순위 등 자주 출제되는 함정 문제를 해설과 함께 익힙니다.' },
      { title: 'MUTCD 공식 도로표지판 50종', desc: '규제·경고·안내 표지판의 모양과 색상 의미를 시각 카드와 퀴즈로 빠르게 암기합니다.' },
      { title: '취약 단원 자동 오답 복습', desc: '틀린 문제만 모아 다시 풀고 시험 당일 최종 점검을 끝냅니다.' },
    ],
  },
  {
    slug: 'uscdl',
    packageName: 'com.fruitsbasket.uscdl',
    name: 'US CDL & Pre-Trip Prep 2027 · 미국 상용차 면허',
    shortName: 'US CDL & Pre-Trip 2027',
    enName: 'US CDL & Pre-Trip Prep 2027',
    category: 'usexam',
    categoryLabel: '미국 자격시험',
    schemaCategory: 'EducationalApplication',
    tint: 'amber',
    tagline: 'FMCSA 7대 CDL 엔도스먼트 220문항 · Air Brakes PSI 드릴 · Pre-Trip 점검 스크립트',
    summary:
      '미국 대형 트럭·버스 상용차 면허(Class A/B CDL) 필기와 실기(Pre-Trip Inspection) 대비를 위해 7개 전 과목 220문항과 에어브레이크 PSI 수치 암기 드릴을 담았습니다.',
    highlights: [
      { title: '7개 CDL 전 과목 220문항', desc: 'General Knowledge, Air Brakes, Combination, HazMat, Tanker, Doubles/Triples, Passenger 전 영역 수록.' },
      { title: 'Air Brakes PSI 집중 드릴', desc: '시험에서 가장 많이 틀리는 공기압(PSI) 경고·차단·누설 테스트 수치를 집중 훈련합니다.' },
      { title: 'Pre-Trip 구두 점검 체크리스트', desc: '엔진룸·타이어·커플링·실내 점검 항목별 실전 암기 스크립트를 오프라인으로 확인합니다.' },
      { title: '완전 오프라인 모의시험', desc: '트럭 정류장이나 인터넷이 약한 곳에서도 모든 문제와 해설을 즉시 풉니다.' },
    ],
  },
  {
    slug: 'part107',
    packageName: 'com.fruitsbasket.part107',
    name: 'FAA Part 107 Drone Prep 2027 · 미국 상업 드론 면허',
    shortName: 'FAA Part 107 Drone',
    enName: 'FAA Part 107 Drone Prep 2027',
    category: 'usexam',
    categoryLabel: '미국 자격시험',
    schemaCategory: 'EducationalApplication',
    tint: 'sky',
    tagline: '14 CFR Part 107 200문항 · METAR 항공기상 해독기 · 공역(Airspace) 레전드 · 60문항 실전',
    summary:
      '미국 연방항공청(FAA) 상업용 드론 조종사 자격(Part 107) 합격을 위한 200문항 기출 연습, 실전 60문항 타이머 시험, 인터랙티브 METAR/TAF 기상 해독기를 하나로 통합했습니다.',
    highlights: [
      { title: '14 CFR Part 107 200문항', desc: '공역(Class B/C/D/E/G), 항공기상, 하중·성능, 야간비행 및 Remote ID 규정을 상세 해설과 함께 학습합니다.' },
      { title: '실시간 METAR 기상 코드 해독기', desc: '복잡한 항공기상 전문(METAR)을 항목별 평문으로 쪼개어 직관적으로 읽는 훈련을 돕습니다.' },
      { title: '공역 & 섹셔널 차트 핵심 정리', desc: '고도 제한, LAANC 승인 구역, 차트 기호 범례를 한 화면에서 빠르게 복습합니다.' },
      { title: '60문항 2시간 실전 시뮬레이터', desc: '실제 FAA 시험과 동일한 60문항·70% 합격선 기준으로 실전 감각을 점검합니다.' },
    ],
  },
  {
    slug: 'asvab',
    packageName: 'com.fruitsbasket.asvab',
    name: 'ASVAB Military & AFQT 2027 · 미국 군 입대 시험',
    shortName: 'ASVAB & AFQT 2027',
    enName: 'ASVAB Military & AFQT 2027',
    category: 'usexam',
    categoryLabel: '미국 자격시험',
    schemaCategory: 'EducationalApplication',
    tint: 'sage',
    tagline: 'ASVAB 9개 전 과목 연습 · 55문항 AFQT 시뮬레이터 · 미군 6개 군종 합격선 계산기',
    summary:
      '미국 육·해·공·해병·우주군·해안경비대 입대 적성시험(ASVAB) 9개 전 과목 문제은행과 핵심 AFQT 점수 산출기, 6개 군종별 입대 최소 점수 기준표를 오프라인으로 제공합니다.',
    highlights: [
      { title: 'ASVAB 9개 전 서브테스트', desc: 'AR·MK·WK·PC(핵심 AFQT 4과목)부터 GS·EI·AS·MC·AO까지 전 영역 문제를 수록했습니다.' },
      { title: 'AFQT 백분위 & 6군종 커트라인', desc: '모의고사 결과를 바탕으로 예상 AFQT 점수와 6개 미군 군종 지원 가능 여부를 즉시 확인합니다.' },
      { title: '단계별 수학 · 어휘 해설', desc: '산술 추론과 수학 지식 문제마다 핵심 풀이 공식을 친절하게 정리해 두었습니다.' },
      { title: '오프라인 집중 학습 모드', desc: '계정 등록이나 구독 강요 없이 언제 어디서나 빠르게 반복 연습합니다.' },
    ],
  },
  {
    slug: 'hamradio',
    packageName: 'com.fruitsbasket.hamradio',
    name: 'FCC Ham Radio Tech 2026–2030 · 미국 아마추어무선',
    shortName: 'FCC Ham Radio Tech',
    enName: 'FCC Ham Radio Tech 2026-2030',
    category: 'usexam',
    categoryLabel: '미국 자격시험',
    schemaCategory: 'EducationalApplication',
    tint: 'navy',
    tagline: 'NCVEC 공식 Element 2 전 409문항 · 확대 가능 회로도 · 옴의 법칙·파장 계산기 내장',
    summary:
      '2026~2030년 유효한 미국 FCC 아마추어무선(Ham Radio) Technician 공식 문제은행 409문항 전체와 확대 가능한 공식 회로도(T1·T2·T3), 옴의 법칙/주파수-파장 실습 도구를 제공합니다.',
    highlights: [
      { title: 'NCVEC 공식 Element 2 전 409문항', desc: '2026년 7월~2030년 6월 적용 공식 출제 풀 100%와 T1~T0 10개 서브엘리먼트를 완비했습니다.' },
      { title: '확대 가능한 공식 회로도 뷰어', desc: '시험에 출제되는 T1·T2·T3 회로도를 선명한 벡터로 확대해 부품 기호를 정확히 익힙니다.' },
      { title: '옴의 법칙 & 파장 실습 워크벤치', desc: '전압·전류·저항(E=IR), 전력(P=IE), 주파수↔파장(300/f) 계산을 직접 입력해 체득합니다.' },
      { title: '35문항 실전 모의고사', desc: '실제 FCC 시험과 동일한 35문항(26문항 이상 합격) 시뮬레이션으로 완성도를 점검합니다.' },
    ],
  },
];

const CATEGORIES = [
  { id: 'all', label: '전체' },
  { id: 'market', label: '국내 시세' },
  { id: 'study', label: '학습 · 언어 · AI' },
  { id: 'lifestyle', label: '퍼즐 · 라이프 · 운세' },
  { id: 'usexam', label: '미국 자격시험' },
];

const HEADER_HTML = `  <header class="site-header-bar">
    <div class="site-header">
      <a class="wordmark" href="/" aria-label="후르츠 바스켓 홈">
        <img src="/assets/fruitsbasket-logo-color.svg" width="28" height="28" alt="">
        <span class="wordmark-ko">후르츠 바스켓</span>
        <span class="wordmark-en">FRUITS BASKET</span>
      </a>
      <nav class="header-nav" aria-label="주요 섹션 이동">
        <a href="/#services">무료 도구</a>
        <a href="/apps/" class="is-active">모바일 앱</a>
        <a href="/en/" class="nav-global-link">🌐 Global</a>
      </nav>
    </div>
  </header>`;

const FOOTER_HTML = `  <footer class="site-footer" role="contentinfo">
    <div class="wrap footer-stack">
      <div class="footer-top">
        <span class="footer-brand">
          <img src="/assets/fruitsbasket-logo-color.svg" width="20" height="20" alt="">
          <span>후르츠 바스켓 (FRUITS BASKET)</span>
        </span>
        <nav class="footer-legal-nav" aria-label="약관 및 정책">
          <a href="/">무료 도구 67종</a>
          <a href="/apps/">모바일 앱 23종</a>
          <a href="${PLAY_DEV_URL}" target="_blank" rel="noopener noreferrer">Google Play 스토어</a>
          <a href="/terms">이용약관</a>
          <a href="/privacy" class="privacy-strong">개인정보처리방침</a>
          <a href="mailto:support@fruitsbasket.kr">고객지원</a>
        </nav>
      </div>
      <div class="footer-biz">
        <p>상호: 후르츠 바스켓 | 대표자: 이정찬 | 개인정보보호책임자: 이정찬</p>
        <p>사업자등록번호: 320-51-01002 <a href="https://www.ftc.go.kr/bizCommPop.do?wrkr_no=3205101002" target="_blank" rel="noopener noreferrer">[사업자정보확인]</a> | 통신판매업신고번호: 제 2026-서울양천-1390 호</p>
        <p>이메일: support@fruitsbasket.kr | 공식 웹사이트: https://fruitsbasket.kr</p>
        <p>© 2026 FRUITS BASKET. All rights reserved.</p>
      </div>
    </div>
  </footer>`;

function renderAppDetailHtml(app) {
  const playUrl = `https://play.google.com/store/apps/details?id=${app.packageName}`;
  const pageUrl = `${SITE_ORIGIN}/apps/${app.slug}`;
  const title = `${app.name} — 무료 Android 앱 소개 및 다운로드 | 후르츠 바스켓`;
  const description = app.summary;

  const siblings = APPS_CATALOG.filter((a) => a.slug !== app.slug && a.category === app.category)
    .concat(APPS_CATALOG.filter((a) => a.slug !== app.slug && a.category !== app.category))
    .slice(0, 4);

  const shotItems = [1, 2, 3, 4]
    .map(
      (n) => `          <figure class="app-shot-frame">
            <img src="/assets/app-screens/${app.slug}/0${n}.webp" width="460" height="818" alt="${escapeHtmlAttr(app.shortName)} 실제 앱 화면 ${n}" loading="${n <= 2 ? 'eager' : 'lazy'}">
          </figure>`,
    )
    .join('\n');

  const featureCards = app.highlights
    .map(
      (h, idx) => `          <article class="app-feature-card">
            <span class="app-feature-num">0${idx + 1}</span>
            <h3>${h.title}</h3>
            <p>${h.desc}</p>
          </article>`,
    )
    .join('\n');

  const relatedCards = siblings
    .map(
      (s) => `          <a class="play-app-card" href="/apps/${s.slug}/">
            <img class="play-app-icon" src="/assets/app-icons/${s.slug}.png" width="48" height="48" alt="" loading="lazy">
            <div class="play-app-copy">
              <strong class="play-app-name">${s.shortName}</strong>
              <span class="play-app-desc">${s.categoryLabel} · ${s.tagline}</span>
            </div>
            <span class="play-app-arrow" aria-hidden="true">→</span>
          </a>`,
    )
    .join('\n');

  const secondaryBtn = app.webUrl
    ? `<a class="app-cta-secondary" href="${app.webUrl}"${app.webUrl.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${app.webLabel} <span aria-hidden="true">→</span></a>`
    : `<a class="app-cta-secondary" href="/apps/">전체 앱 23종 둘러보기</a>`;

  const appJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: app.name,
    alternateName: app.enName,
    description: app.summary,
    operatingSystem: 'ANDROID',
    applicationCategory: app.schemaCategory,
    url: pageUrl,
    downloadUrl: playUrl,
    installUrl: playUrl,
    image: `${SITE_ORIGIN}/assets/app-icons/${app.slug}.png`,
    screenshot: [1, 2, 3, 4].map((n) => `${SITE_ORIGIN}/assets/app-screens/${app.slug}/0${n}.webp`),
    author: {
      '@type': 'Organization',
      name: '후르츠 바스켓 (FRUITS BASKET)',
      url: `${SITE_ORIGIN}/`,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'KRW',
    },
  });

  const rawHtml = `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" type="image/svg+xml" href="/assets/fruitsbasket-logo-color.svg">
  <link rel="stylesheet" href="/styles.css?v=${CSS_VER}">
  <script type="application/ld+json">${appJsonLd}</script>
</head>
<body>
  <a class="skip" href="#main">본문으로 건너뛰기</a>
${HEADER_HTML}

  <main id="main" class="wrap app-detail-main">
    <nav class="app-breadcrumb" aria-label="현재 위치">
      <a href="/">홈</a>
      <span aria-hidden="true">/</span>
      <a href="/apps/">모바일 앱</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">${app.shortName}</span>
    </nav>

    <section class="app-hero-banner app-hero-banner--${app.tint}" aria-labelledby="app-hero-title">
      <div class="app-hero-top">
        <img class="app-hero-icon" src="/assets/app-icons/${app.slug}.png" width="96" height="96" alt="${escapeHtmlAttr(app.shortName)} 앱 아이콘">
        <div class="app-hero-meta">
          <div class="app-hero-badges">
            <span class="app-live-pill">Google Play 정식 출시</span>
            <span class="app-cat-pill">${app.categoryLabel}</span>
            <span class="app-cat-pill">무료 · Android</span>
          </div>
          <h1 id="app-hero-title">${app.name}</h1>
          <p class="app-hero-tagline">${app.tagline}</p>
        </div>
      </div>
      <p class="app-hero-summary">${app.summary}</p>
      <div class="app-hero-actions">
        <a class="app-cta-primary" href="${playUrl}" target="_blank" rel="noopener noreferrer">
          Google Play에서 무료 설치하기 <span aria-hidden="true">↗</span>
        </a>
        ${secondaryBtn}
      </div>
    </section>

    <section class="app-section-block" aria-labelledby="shots-title">
      <div class="app-sec-head">
        <div>
          <span class="services-kicker">APP PREVIEW</span>
          <h2 id="shots-title">실제 앱 화면 미리보기</h2>
        </div>
      </div>
      <div class="app-shots-grid">
${shotItems}
      </div>
    </section>

    <section class="app-section-block" aria-labelledby="features-title">
      <div class="app-sec-head">
        <div>
          <span class="services-kicker">KEY FEATURES</span>
          <h2 id="features-title">주요 기능</h2>
        </div>
      </div>
      <div class="app-features-grid">
${featureCards}
      </div>
    </section>

    <section class="app-section-block" aria-labelledby="spec-title">
      <div class="app-sec-head">
        <div>
          <span class="services-kicker">APP INFORMATION</span>
          <h2 id="spec-title">앱 정보</h2>
        </div>
      </div>
      <dl class="app-spec-grid">
        <div class="app-spec-item"><dt>개발사</dt><dd>후르츠 바스켓 (FRUITS BASKET)</dd></div>
        <div class="app-spec-item"><dt>플랫폼</dt><dd>Android (Google Play)</dd></div>
        <div class="app-spec-item"><dt>가격</dt><dd>무료 다운로드</dd></div>
        <div class="app-spec-item"><dt>패키지 ID</dt><dd><code>${app.packageName}</code></dd></div>
        <div class="app-spec-item"><dt>데이터 처리</dt><dd>로컬 우선(Local-First) · <a href="/privacy">개인정보처리방침</a></dd></div>
        <div class="app-spec-item"><dt>고객지원</dt><dd><a href="mailto:dev@fruitsbasket.kr">dev@fruitsbasket.kr</a></dd></div>
      </dl>
    </section>

    <section class="app-section-block" aria-labelledby="related-title">
      <div class="app-sec-head">
        <div>
          <span class="services-kicker">MORE APPS</span>
          <h2 id="related-title">후르츠 바스켓의 다른 앱</h2>
        </div>
        <a class="apps-store-link" href="/apps/">전체 23종 보기 <span aria-hidden="true">→</span></a>
      </div>
      <div class="play-apps-grid play-apps-grid--2col">
${relatedCards}
      </div>
    </section>
  </main>

${FOOTER_HTML}
</body>
</html>`;

  return injectSeoIntoHtmlTemplate(rawHtml, {
    siteOrigin: SITE_ORIGIN,
    siteName: SITE_NAME,
    route: `apps/${app.slug}`,
    title,
    description,
    ogImageUrl: `${SITE_ORIGIN}/assets/og-image.png`,
  });
}

function renderAppsHubHtml() {
  const counts = { all: APPS_CATALOG.length };
  for (const a of APPS_CATALOG) {
    counts[a.category] = (counts[a.category] || 0) + 1;
  }

  const filterChips = CATEGORIES.map(
    (c, idx) => `          <button type="button" class="cat-chip${idx === 0 ? ' cat-chip--active' : ''}" data-app-filter="${c.id}" aria-pressed="${idx === 0 ? 'true' : 'false'}">
            ${c.label} <span class="cat-chip-num">${counts[c.id] || 0}</span>
          </button>`,
  ).join('\n');

  const cardsHtml = APPS_CATALOG.map((app) => {
    const playUrl = `https://play.google.com/store/apps/details?id=${app.packageName}`;
    return `        <article class="app-hub-card" data-app-cat="${app.category}" data-app-search="${escapeHtmlAttr(`${app.name} ${app.enName} ${app.tagline} ${app.categoryLabel} ${app.packageName}`)}">
          <a class="app-hub-card-main" href="/apps/${app.slug}/">
            <img class="app-hub-icon" src="/assets/app-icons/${app.slug}.png" width="60" height="60" alt="${escapeHtmlAttr(app.shortName)} 아이콘" loading="lazy">
            <div class="app-hub-copy">
              <span class="app-hub-cat">${app.categoryLabel}</span>
              <h2 class="app-hub-name">${app.shortName}</h2>
              <p class="app-hub-desc">${app.tagline}</p>
            </div>
          </a>
          <div class="app-hub-foot">
            <a class="app-hub-detail-link" href="/apps/${app.slug}/">상세 소개 보기 →</a>
            <a class="app-hub-play-link" href="${playUrl}" target="_blank" rel="noopener noreferrer">Google Play ↗</a>
          </div>
        </article>`;
  }).join('\n');

  const rawHtml = `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" type="image/svg+xml" href="/assets/fruitsbasket-logo-color.svg">
  <link rel="stylesheet" href="/styles.css?v=${CSS_VER}">
</head>
<body>
  <a class="skip" href="#main">본문으로 건너뛰기</a>
${HEADER_HTML}

  <main id="main" class="wrap app-hub-main">
    <section class="airy-hero airy-hero--compact" aria-labelledby="apps-hub-title">
      <div class="airy-hero-copy">
        <span class="airy-hero-badge">FRUITS BASKET ANDROID STUDIO</span>
        <h1 id="apps-hub-title">후르츠 바스켓 모바일 앱 23종</h1>
        <p class="airy-hero-lead">국내 실시간 시세 6종부터 KIIP 살구·코지보카·AI 철학자 Philora·MARIQ 퍼즐·미국 자격시험 6종까지. 모든 앱의 실제 화면과 기능을 확인하고 Google Play에서 무료로 설치하세요.</p>
        <div class="app-hero-actions">
          <a class="app-cta-primary" href="${PLAY_DEV_URL}" target="_blank" rel="noopener noreferrer">
            Google Play 개발자 스토어 열기 <span aria-hidden="true">↗</span>
          </a>
          <a class="app-cta-secondary" href="/">무료 웹 도구 67종 보기</a>
        </div>
      </div>
      <div class="airy-hero-tiles airy-hero-tiles--hub" aria-hidden="true">
        <img src="/assets/app-icons/gold.png" width="76" height="76" alt="">
        <img src="/assets/app-icons/mariq.png" width="76" height="76" alt="">
        <img src="/assets/app-icons/seafood.png" width="76" height="76" alt="">
        <img src="/assets/app-icons/salgu.png" width="76" height="76" alt="">
        <img src="/assets/app-icons/philora.png" width="76" height="76" alt="">
        <img src="/assets/app-icons/cozyvoca.png" width="76" height="76" alt="">
      </div>
    </section>

    <section class="app-hub-catalog" aria-label="모바일 앱 목록">
      <div class="app-hub-controls">
        <div class="cat-filter-bar" role="group" aria-label="앱 분야별 필터">
${filterChips}
        </div>
        <div class="app-hub-search-box">
          <input id="app-hub-search" type="search" placeholder="앱 이름, 기능, 시세, 자격시험 검색..." aria-label="모바일 앱 검색">
        </div>
      </div>

      <div id="app-hub-grid" class="app-hub-grid">
${cardsHtml}
      </div>
    </section>
  </main>

${FOOTER_HTML}

  <script>
    (function () {
      var chips = Array.prototype.slice.call(document.querySelectorAll('[data-app-filter]'));
      var cards = Array.prototype.slice.call(document.querySelectorAll('.app-hub-card'));
      var input = document.getElementById('app-hub-search');
      var active = 'all';

      function run() {
        var q = (input ? input.value : '').trim().toLowerCase();
        for (var i = 0; i < cards.length; i++) {
          var el = cards[i];
          var catOk = active === 'all' || el.getAttribute('data-app-cat') === active;
          var hay = (el.getAttribute('data-app-search') || '').toLowerCase();
          var qOk = !q || hay.indexOf(q) !== -1;
          el.hidden = !(catOk && qOk);
        }
      }

      chips.forEach(function (btn) {
        btn.addEventListener('click', function () {
          active = btn.getAttribute('data-app-filter') || 'all';
          chips.forEach(function (c) {
            var on = c === btn;
            c.classList.toggle('cat-chip--active', on);
            c.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
          run();
        });
      });

      if (input) input.addEventListener('input', run);
    })();
  </script>
</body>
</html>`;

  return injectSeoIntoHtmlTemplate(rawHtml, {
    siteOrigin: SITE_ORIGIN,
    siteName: SITE_NAME,
    route: 'apps',
    title: '후르츠 바스켓 모바일 앱 23종 — Google Play 무료 Android 앱 디렉토리',
    description:
      '국내 실시간 시세 6종, 살구(KIIP), 코지보카, Philora, MARIQ 숫자 퍼즐, 사주·타로, 미국 자격시험 6종까지 후르츠 바스켓 공식 Android 앱 23종의 상세 소개와 무료 설치 링크를 한눈에 확인하세요.',
    ogImageUrl: `${SITE_ORIGIN}/assets/og-image.png`,
  });
}

// Build /apps/ hub + all 23 /apps/<slug>/ pages
const appsRoot = path.join(rootDir, 'apps');
fs.rmSync(appsRoot, { recursive: true, force: true });
fs.mkdirSync(appsRoot, { recursive: true });

fs.writeFileSync(path.join(appsRoot, 'index.html'), renderAppsHubHtml(), 'utf8');

const routeManifest = [
  {
    url: `${SITE_ORIGIN}/apps`,
    title: '후르츠 바스켓 모바일 앱 23종 공식 쇼케이스',
    summary: 'Google Play에 출시된 후르츠 바스켓 무료 Android 앱 23종의 상세 소개, 실제 스크린샷 및 다운로드 허브',
  },
];

for (const app of APPS_CATALOG) {
  const dir = path.join(appsRoot, app.slug);
  fs.mkdirSync(dir, { recursive: true });
  const html = renderAppDetailHtml(app);
  if (/>\s*undefined\s*</i.test(html) || /\bundefined\b/.test(html.replace(/undefined\s*===/g, ''))) {
    throw new Error(`Literal undefined detected in /apps/${app.slug}/`);
  }
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf8');
  routeManifest.push({
    url: `${SITE_ORIGIN}/apps/${app.slug}`,
    title: `${app.name} — 무료 Android 앱`,
    summary: app.tagline,
  });
}

fs.writeFileSync(
  path.join(__dirname, 'app-routes.json'),
  JSON.stringify(routeManifest, null, 2) + '\n',
  'utf8',
);

console.log(`[PASS] Built /apps/ hub + ${APPS_CATALOG.length} dedicated Android app showcase pages (24 static pages total)!`);
