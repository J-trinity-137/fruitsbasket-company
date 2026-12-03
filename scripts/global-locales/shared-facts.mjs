// Verified 2026 numerical constants & Hangul phrase cards shared across all 7 languages.
// Single Source of Truth: prevents any fare or measurement drift across translations.

export const CLIMATE_ROWS = [
  ['1-Day', '₩5,000', '₩8,000', '4 (no card) / 6 (new card)'],
  ['2-Day', '₩8,000', '₩11,000', '6 / 8'],
  ['3-Day', '₩10,000', '₩13,000', '7 / 9 (or 4 + ICN drop-off)'],
  ['5-Day', '₩15,000', '₩18,000', '10 / 12'],
  ['7-Day', '₩20,000', '₩23,000', '13 / 15'],
];

export const AIRPORT_ROWS = [
  ['AREX All-Stop', '₩4,650–5,650', '52–89 min', 'Hongdae, Seoul Stn, Gimpo (T-money)'],
  ['AREX Express', '₩11,000', '43–51 min', 'Nonstop Seoul Stn ONLY (skips Hongdae)'],
  ['Limousine Bus', '₩17,000', '65–95 min', 'Direct hotel drop-off, luggage bay'],
  ['Standard Taxi', '₩58,000–84,000', '55–78 min', 'Best for 3–4 travelers or late night'],
];

export const INTERCITY_ROWS = [
  ['Busan', '₩54,400 (2h 30m)', '₩52,600 (2h 25m)', '₩39,000 (4h 15m)'],
  ['Gangneung', '₩27,600 (2h 00m)', '—', '₩23,000 (2h 50m)'],
  ['Gyeongju', '₩49,300 (2h 10m)', '₩44,600 (2h 00m)', '₩33,600 (3h 30m)'],
  ['Jeonju', '₩34,400 (1h 40m)', '—', '₩22,000 (2h 50m)'],
  ['Daegu', '₩43,500 (1h 45m)', '₩38,900 (1h 40m)', '₩30,000 (3h 30m)'],
  ['Yeosu', '₩47,200 (2h 50m)', '₩41,600 (2h 40m)', '₩32,000 (4h 05m)'],
];

export const SIZE_CLOTH_ROWS = [
  ['KR 44', 'XXS–XS', 'US 0–2', 'UK 4–6', 'EU 32–34', '80 / 61 cm'],
  ['KR 55', 'S', 'US 4', 'UK 8', 'EU 36', '85 / 66 cm'],
  ['KR 55.5', 'S–M', 'US 4–6', 'UK 8–10', 'EU 36–38', '88 / 69 cm'],
  ['KR 66', 'M', 'US 6–8', 'UK 10–12', 'EU 38–40', '91 / 72 cm'],
  ['KR 77', 'L', 'US 10', 'UK 14', 'EU 42', '97 / 78 cm'],
  ['KR 88', 'XL', 'US 12–14', 'UK 16–18', 'EU 44–46', '103 / 84 cm'],
];

export const SIZE_SHOE_ROWS = [
  ['225 mm', 'US W 5.5', 'US M 4.5', 'EU 35.5', 'UK 3.5'],
  ['235 mm', 'US W 6.5', 'US M 5.5', 'EU 37', 'UK 4.5'],
  ['240 mm', 'US W 7', 'US M 6', 'EU 38', 'UK 5'],
  ['250 mm', 'US W 8', 'US M 7', 'EU 39', 'UK 6'],
  ['260 mm', 'US W 9', 'US M 8', 'EU 41', 'UK 7'],
  ['270 mm', 'US W 10', 'US M 9', 'EU 42.5', 'UK 8'],
  ['280 mm', 'US W 11', 'US M 10', 'EU 44', 'UK 9'],
];

export const KOREAN_PHRASES = {
  climateBuy: {
    kr: '기후동행카드 실물 카드 있나요? 3일권으로 충전하고 싶어요.',
    rom: 'Gihu-donghaeng-kadeu silmul kadeu innayo? Sam-il-gwon-euro chungjeon-hago sipeoyo.',
  },
  climateReload: {
    kr: '기후동행카드 단기권 충전은 현금만 되나요, 카드도 되나요?',
    rom: 'Gihu-donghaeng-kadeu dangi-gwon chungjeon-eun hyeongeum-man doenayo, kadeu-do doenayo?',
  },
  airportTrain: {
    kr: '공항철도 일반열차 타는 곳은 어디인가요?',
    rom: 'Gonghang-cheoldo ilban-yeolcha taneun gos-eun eodi-ingayo?',
  },
  airportTaxi: {
    kr: '이 주소로 가 주세요. 미터기로 가 주실 수 있나요?',
    rom: 'I juso-ro ga juseyo. Miteo-gi-ro ga jusil su innayo?',
  },
  ktxSeat: {
    kr: '부산행 KTX 일반실 표 두 장 부탁드립니다.',
    rom: 'Busan-haeng KTX ilbansil pyo du jang butak-deurimnida.',
  },
  ktxPlatform: {
    kr: '이 기차 타는 곳(승강장)이 몇 번인가요?',
    rom: 'I gicha taneun got(seunggangjang)-i myeot beon-ingayo?',
  },
  sizeTry: {
    kr: '이거 55(또는 66) 사이즈 있나요? 입어 봐도 될까요?',
    rom: 'Igeo o-sip-o (ttoneun yuk-sip-yuk) saijeu innayo? Ibeo bwado doelkkayo?',
  },
  sizeShoe: {
    kr: '240 사이즈 신어 봐도 될까요?',
    rom: 'I-baek-sa-sip saijeu sineo bwado doelkkayo?',
  },
  taxFree: {
    kr: '여권 있어요. 즉시환급(택스프리) 가능한가요?',
    rom: 'Yeogwon isseoyo. Jeuksi-hwangeup (taekseu-peuri) ganeung-hangayo?',
  },
  oySet: {
    kr: '이 제품 1+1 기획세트나 리필 구성 있나요?',
    rom: 'I jepum won-peulleoseu-won gihoek-seteu-na ripil guseong innayo?',
  },
  popupWalkin: {
    kr: '현장 웨이팅 등록은 어디서 하나요? 예약 없이 입장 가능한가요?',
    rom: 'Hyeonjang weiting deungnok-eun eodiseo hanayo? Yeyak eopsi ipjang ganeung-hangayo?',
  },
  cafeOrder: {
    kr: '아이스 아메리카노 한 잔, 매장 이용(또는 테이크아웃) 할게요.',
    rom: 'Aiseu amerikano han jan, maejang iyong (ttoneun teikeu-aut) halgeyo.',
  },
  hangangRent: {
    kr: '돗자리랑 담요 세트 4시간 대여하고 싶어요.',
    rom: 'Dotjari-rang damyo seteu ne-sigan daeyeo-hago sipeoyo.',
  },
  hangangRamen: {
    kr: '한강 라면 용기랑 젓가락 같이 주세요.',
    rom: 'Hangang ramyeon yonggi-rang jeotgarak gachi juseyo.',
  },
  headSpa: {
    kr: '두피 진단 포함 15단계 헤드스파 코스 예약했어요. 민감성 두피예요.',
    rom: 'Dupi jindan poham sib-o-dangye hedeuseupa koseu yeyak-haesseoyo. Mingamseong dupi-yeyo.',
  },
  coupleSplit: {
    kr: '계산은 카드 두 장으로 나눠서 결제할 수 있을까요?',
    rom: 'Gyesan-eun kadeu du jang-euro nanwoseo gyeolje-hal su isseulkkayo?',
  },
};
