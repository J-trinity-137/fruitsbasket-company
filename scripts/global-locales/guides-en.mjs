import {
  AIRPORT_ROWS,
  CLIMATE_ROWS,
  INTERCITY_ROWS,
  SIZE_CLOTH_ROWS,
  SIZE_SHOE_ROWS,
} from './shared-facts.mjs';

export default {
  hub: {
    seoTitle: 'Korea Travel Calculators & Seoul Local Guides (2026) | FRUITS BASKET',
    seoDesc:
      'Live 2026 Korea travel calculators (Climate Card, Incheon Airport, KTX/SRT/Bus, Korean Size Converter) plus zero-fluff Seoul local guides for Olive Young, Seongsu pop-ups, Hangang, and head spas.',
    kicker: '2026 KOREA LOCAL DESK · 10 VERIFIED GUIDES & CALCULATORS',
    h1: 'Seoul & Korea Travel Calculators and Local Guides',
    lead: 'Check exact 2026 transit fares, convert Korean clothing and shoe sizes instantly, calculate Olive Young instant tax refunds, and follow local-verified Seoul courses with zero tourist traps.',
    cards: {
      'seoul-climate-card-calculator': {
        tag: 'TRANSIT CALC',
        title: 'Seoul Climate Card vs T-money Break-Even Calculator',
        desc: '1/2/3/5/7-day short-term pass math, free Seoul→Incheon Airport drop-off, and K-Pass update.',
      },
      'incheon-airport-to-seoul-calculator': {
        tag: 'AIRPORT CALC',
        title: 'Incheon Airport (T1/T2) to Seoul Cost & Time Calculator',
        desc: 'Compare AREX All-Stop, Express, ₩17,000 Limousine Bus, and Taxi by terminal, party size, and late-night arrival.',
      },
      'korea-ktx-srt-bus-calculator': {
        tag: 'INTERCITY CALC',
        title: 'KTX vs SRT vs Express Bus Fare Calculator (6 Cities)',
        desc: 'Sept 2026 integrated fares for Busan, Gangneung, Gyeongju, Jeonju, Daegu, and Yeosu.',
      },
      'korean-clothing-size-converter': {
        tag: 'SIZE CONVERTER',
        title: 'Korean Clothing (44–88), Shoe (mm) & KS Ring Converter',
        desc: 'Convert KR 55/66/Free Size, 220–290mm shoes, and Korean KS ring sizes to US, UK, and EU.',
      },
      'oliveyoung-shopping-guide': {
        tag: 'K-BEAUTY',
        title: 'Olive Young Shopping Guide & Instant Tax-Free Picks',
        desc: '6 local-favorite 1+1 special sets, live instant VAT refund estimator, and flagship store tips.',
      },
      'seoul-popup-stores': {
        tag: 'POP-UPS',
        title: 'Seongsu, The Hyundai Seoul & Hannam Pop-Up Guide',
        desc: 'Walk-in vs CatchTable/Naver reservation strategy, best hours, and weekend wait avoidance.',
      },
      'where-korean-20s-hang-out': {
        tag: 'LOCAL SPOTS',
        title: 'Where Korean 20s Actually Hang Out in Seoul (Top 3)',
        desc: 'Real local routes across Seongsu, Yeonnam/Hongdae, and Hangang without crowded tourist traps.',
      },
      'korean-couple-date-courses': {
        tag: 'DATE ROUTES',
        title: '4 Korean Couple Date Courses in Seoul (14:00–21:00)',
        desc: 'Timed afternoon-to-evening itineraries in Seongsu, Seochon, Yeonnam, and Hannam with budget split.',
      },
      'hangang-picnic-guide': {
        tag: 'HANGANG',
        title: 'Hangang River Picnic Guide: Delivery Zones, Ramen & Mats',
        desc: 'Compare Yeouido, Ttukseom, Banpo, and Mangwon parks with exact sunset timing and mat rental rates.',
      },
      'korean-head-spa-guide': {
        tag: 'HEAD SPA',
        title: 'Korean 15-Step Head Spa Guide: Prices & Booking Tips',
        desc: 'Verified 2026 scalp scaling prices (₩70k–₩180k), non-medical wellness salons, and reservation rules.',
      },
    },
  },
  pages: {
    'seoul-climate-card-calculator': {
      seoTitle: 'Seoul Climate Card vs T-money Calculator (2026 Official Fares) | FRUITS BASKET',
      seoDesc:
        'Calculate whether Seoul’s 1, 2, 3, 5, or 7-day Climate Card beats T-money in 2026. Includes ₩1,550 subway fare, free Seoul→Incheon Airport drop-off, and Sept 30 30-day pass update.',
      crumb: 'Climate Card Calculator',
      kicker: 'SEOUL TRANSIT CALCULATOR · 2026 VERIFIED',
      h1: 'Seoul Climate Card vs T-money Break-Even Calculator (2026)',
      lead: 'Enter your trip length and daily rides to see whether a 1–7 day Climate Card short-term pass saves money over pay-as-you-go T-money.',
      readTime: '3 min read',
      tldr: [
        { lead: '1–7 Day tourist passes are active:', body: '1-day ₩5,000 · 2-day ₩8,000 · 3-day ₩10,000 · 5-day ₩15,000 · 7-day ₩20,000 (+₩3,000 physical card one-time).' },
        { lead: 'Free Seoul → Incheon Airport drop-off:', body: 'Riding AREX All-Stop from Seoul to ICN T1/T2 to exit is free (saves ₩4,750–₩5,350), but boarding AT Incheon Airport is blocked.' },
        { lead: '30-day pass ended Sept 30, 2026:', body: 'Long-term residents moved to K-Pass; visitors should stick to 1–7 day passes or standard T-money.' },
      ],
      tableTitle: '2026 Climate Card Short-Term Pass Break-Even Table (Subway Base ₩1,550)',
      tableHeaders: ['Pass', 'Top-Up', 'With New Card', 'Rides Needed to Break Even'],
      tableRows: CLIMATE_ROWS,
      tipsTitle: '3 Practical Rules Before Buying',
      tips: [
        { num: '01', tag: 'WHERE TO BUY', title: 'Buy at Seoul Subway Tourist Info Centers or CU / GS25', body: 'Look for physical cards at Seoul Station, Myeongdong, or Hongdae station customer centers (₩3,000). Top up short-term passes at station kiosks (cash or Korean card; some stations now accept foreign Visa/Mastercard).' },
        { num: '02', tag: 'COVERAGE TRAP', title: 'Shinbundang Line & Red Intercity Buses Excluded', body: 'Unlimited rides cover Seoul Subway Lines 1–9, Gimpo Goldline, Seoul blue/green/town buses, and Ttareungyi bikes. Shinbundang Line (DX), GTX, and Gyeonggi red buses are excluded.' },
        { num: '03', tag: 'AIRPORT HACK', title: 'Use T-money In, Climate Card Out', body: 'Arrive from Incheon Airport on a standard T-money or single-journey ticket, activate your 3- or 5-day Climate Card in Seoul, and ride free to Incheon Airport on departure day.' },
      ],
      phrases: [
        { key: 'climateBuy', meaning: 'Do you have a physical Climate Card? I want to load the 3-day pass.' },
        { key: 'climateReload', meaning: 'Can I pay for the Climate Card short-term pass by card, or cash only?' },
      ],
      faqs: [
        { q: 'Can I use the Climate Card from Incheon Airport into Seoul?', a: 'No. Boarding at Incheon Airport T1 or T2 stations is not supported. You can only tap out (exit) at Incheon Airport when traveling from Seoul.' },
        { q: 'Is the 30-day Climate Card still available in late 2026?', a: 'No. Seoul ended the 30-day pass on September 30, 2026 as residents transitioned to K-Pass. Tourist 1, 2, 3, 5, and 7-day passes remain fully active.' },
        { q: 'Does the Climate Card work on the AREX Express Train?', a: 'No. Only the AREX All-Stop commuter train accepts Climate Card for Seoul-to-Incheon drop-offs.' },
      ],
    },
    'incheon-airport-to-seoul-calculator': {
      seoTitle: 'Incheon Airport (T1/T2) to Seoul Transport Calculator (2026 Fares) | FRUITS BASKET',
      seoDesc:
        'Compare 2026 fares and travel times from Incheon Airport Terminal 1 and Terminal 2 to Hongdae, Seoul Station, Myeongdong, and Gangnam across AREX, Limousine Bus, and Taxi.',
      crumb: 'Incheon Airport Transport',
      kicker: 'INCHEON AIRPORT TRANSIT · 2026 OFFICIAL FARES',
      h1: 'Incheon Airport (T1/T2) to Seoul Cost & Time Calculator',
      lead: 'Select your terminal, Seoul neighborhood, party size, and arrival hour to compare AREX All-Stop, Express, ₩17,000 Limousine Bus, and Taxi side-by-side.',
      readTime: '3 min read',
      tldr: [
        { lead: 'Going to Hongdae? Take AREX All-Stop:', body: 'T1→Hongdae is ₩4,650 (52 min), T2 is ₩5,250 (59 min). AREX Express skips Hongdae completely.' },
        { lead: '3–4 travelers or heavy suitcases:', body: 'Standard taxi (₩58,000–₩84,000 incl. reduced ₩3,200 Yeongjong Bridge toll) beats 4 limousine tickets (₩68,000) on both time and comfort.' },
        { lead: 'Late-night arrivals (23:30–05:20):', body: 'AREX stops around 23:30; take Airport Night Bus N6000/N6001/N6002 (₩17,000) or a taxi.' },
      ],
      tableTitle: '2026 Incheon Airport → Seoul 4-Mode Comparison',
      tableHeaders: ['Mode', '2026 Fare', 'Travel Time', 'Best For'],
      tableRows: AIRPORT_ROWS,
      tipsTitle: '3 Airport Arrival Shortcuts',
      tips: [
        { num: '01', tag: 'TERMINAL 2', title: 'Add +7 Minutes & +₩600 From T2', body: 'Korean Air, Delta, Air France, and KLM land at T2. AREX starts at T2 so you almost always get a seat on the All-Stop train.' },
        { num: '02', tag: 'GANGNAM', title: 'Airport Limousine Bus Wins for Solo Gangnam Trips', body: 'Subway from Incheon to Gangnam requires transfers with luggage (80–90 min). Bus 6009/6020 drops you along Gangnam-daero for ₩17,000 with under-bus luggage storage.' },
        { num: '03', tag: 'TAXI RULE', title: 'Always Queue at Official Taxi Stands', body: 'Use Kakao T, Uber (UT), or the official outdoor taxi queue. Decline anyone soliciting rides inside the arrivals hall.' },
      ],
      phrases: [
        { key: 'airportTrain', meaning: 'Where is the boarding platform for the AREX All-Stop train?' },
        { key: 'airportTaxi', meaning: 'Please take me to this address. Can you run the meter?' },
      ],
      faqs: [
        { q: 'Does the AREX Express train stop at Hongdae?', a: 'No. AREX Express runs nonstop between Incheon Airport T2/T1 and Seoul Station only. For Hongdae, board the blue AREX All-Stop train.' },
        { q: 'How much is the Yeongjong Bridge toll by taxi in 2026?', a: 'The passenger-car toll was reduced to ₩3,200 (and ₩2,000 on Incheon Bridge), which is added to the metered fare.' },
        { q: 'Can I pay for the Airport Limousine Bus with a foreign credit card?', a: 'Yes. Ticket kiosks and counters inside the arrival hall accept Visa and Mastercard, and buses also accept loaded T-money cards.' },
      ],
    },
    'korea-ktx-srt-bus-calculator': {
      seoTitle: 'Korea KTX vs SRT vs Express Bus Fare Calculator (2026 Integrated Fares) | FRUITS BASKET',
      seoDesc:
        'Compare 2026 KTX, SRT, and Express Bus fares and times from Seoul to Busan, Gangneung, Gyeongju, Jeonju, Daegu, and Yeosu with instant party & round-trip totals.',
      crumb: 'KTX · SRT · Bus Calculator',
      kicker: 'KOREA INTERCITY RAIL & BUS · SEPT 2026 FARES',
      h1: 'KTX vs SRT vs Express Bus Fare & Time Calculator (6 Cities)',
      lead: 'Compare Korea’s 2026 integrated KTX–SRT fares against Express Buses across the 6 most popular day-trip and weekend cities from Seoul.',
      readTime: '3 min read',
      tldr: [
        { lead: 'Sept 2026 KTX–SRT fare integration:', body: 'Seoul↔Busan KTX Economy dropped to ₩54,400 (2h 30m) and Gangnam Suseo SRT is ₩52,600 (2h 25m).' },
        { lead: 'Staying in Gangnam? Take SRT:', body: 'SRT departs from Suseo Station (Line 3 / Suin-Bundang), saving 30–40 min vs crossing Seoul to Seoul Station.' },
        { lead: 'Gyeongju & Jeonju station check:', body: 'KTX Gyeongju Station is 25 min outside downtown by bus, while Express Bus drops you right in the historic center.' },
      ],
      tableTitle: '2026 One-Way Economy Fares From Seoul (Standard Adult)',
      tableHeaders: ['City', 'KTX (Seoul/Yongsan)', 'SRT (Suseo)', 'Express Bus'],
      tableRows: INTERCITY_ROWS,
      tipsTitle: 'Booking & Departure Station Guide',
      tips: [
        { num: '01', tag: 'BOOKING', title: 'Book KTX Up to 30 Days Ahead on LetsKorail or Trip.com', body: 'Weekend Seoul↔Busan and Gangneung trains sell out 1–2 weeks ahead. LetsKorail.com (official English site) charges zero markup; Trip.com is convenient if your foreign card fails.' },
        { num: '02', tag: 'STATIONS', title: 'Check Seoul Station vs Yongsan Station', body: 'Busan, Daegu, Gyeongju, and Gangneung depart mainly from Seoul Station (some Gangneung from Cheongnyangni). Jeonju and Yeosu depart from Yongsan Station.' },
        { num: '03', tag: 'BUS COMFORT', title: 'Premium Bus (프리미엄) Feels Like Business Class', body: 'On 3–4 hour routes like Busan or Yeosu, Korean Premium Express Buses feature wide reclining pods, privacy curtains, and USB charging at lower cost than KTX First Class.' },
      ],
      phrases: [
        { key: 'ktxSeat', meaning: 'Two Economy Class KTX tickets to Busan, please.' },
        { key: 'ktxPlatform', meaning: 'Which platform number does this train depart from?' },
      ],
      faqs: [
        { q: 'Is the Korail Pass worth it for a Seoul–Busan round trip?', a: 'Usually no. A 2-day Flexible Korail Pass costs around ₩131,000, whereas two individual Seoul↔Busan KTX tickets now cost ₩108,800 (2026 integrated fare). Only buy Korail Pass for 3+ long rides.' },
        { q: 'Do I need to scan my KTX ticket at a turnstile?', a: 'No. Korean KTX and SRT stations have open platforms with no ticket gates—just walk straight to your car and seat number.' },
        { q: 'Where do I store large suitcases on KTX?', a: 'Each car has luggage racks between doors plus overhead shelves. Arrive 10 minutes early for large 28-inch suitcases.' },
      ],
    },
    'korean-clothing-size-converter': {
      seoTitle: 'Korean Clothing (44–88), Shoe (mm) & Ring Size Converter | FRUITS BASKET',
      seoDesc:
        'Instantly convert Korean women’s sizes (44, 55, 66, 77, Free Size), Korean shoe sizes (220–290mm), and Korean KS ring sizes to US, UK, and EU measurements.',
      crumb: 'Korean Size Converter',
      kicker: 'KOREA SHOPPING TOOL · CLOTHING, SHOES & RINGS',
      h1: 'Korean Clothing (44–88), Shoe (mm) & KS Ring Size Converter',
      lead: 'Shopping in Seongsu, Hongdae, or Musinsa? Convert Korean 44/55/66/77 apparel, millimeter shoe sizing, and updated KS ring numbers in one second.',
      readTime: '3 min read',
      tldr: [
        { lead: 'KR 55 = US 4 (Standard S), KR 66 = US 6–8 (M):', body: 'Korean women’s sizing runs roughly one size smaller than US/EU retail.' },
        { lead: 'Shoes use exact foot length in mm:', body: '240mm = 24.0cm foot = US Women 7 / EU 38 / UK 5. Size up +5mm for narrow sneakers.' },
        { lead: 'Korean "Free Size" = slim S–M:', body: 'One-size boutique tops fit US 2–6 best; oversized hoodies and knits fit up to US 8–10.' },
      ],
      tableTitle: 'Korean Women’s Clothing Size Chart (KR 44–88)',
      tableHeaders: ['KR', 'Intl', 'US', 'UK', 'EU', 'Bust / Waist'],
      tableRows: SIZE_CLOTH_ROWS,
      secondaryTableTitle: 'Korean Shoe Size Conversion Chart (mm ↔ US / EU / UK)',
      secondaryTableHeaders: ['KR (mm)', 'US Women', 'US Men', 'EU', 'UK'],
      secondaryTableRows: SIZE_SHOE_ROWS,
      tipsTitle: '3 Local Shopping Fit Rules',
      tips: [
        { num: '01', tag: 'MEN’S TOPS', title: 'KR 95 = S · 100 = M · 105 = L · 110 = XL', body: 'Korean menswear uses chest circumference in cm (95, 100, 105, 110). Streetwear brands in Seongsu (Musinsa Standard, Matin Kim, Mardi) often cut intentionally boxy.' },
        { num: '02', tag: 'TRYING ON', title: 'Ask Before Trying White Tops or Knitwear', body: 'Small Hongdae/Seongsu boutiques often prohibit trying on white tops or light knits due to makeup transfer—look for face covers inside fitting rooms.' },
        { num: '03', tag: 'RING KS', title: 'Check New KS Standard vs Old Ring Gauge', body: 'Korea standardized ring sizes to KS (inner circumference = size + 43mm, so KS 11 = 54mm = US 6.75). Always ask whether a boutique uses KS standard.' },
      ],
      phrases: [
        { key: 'sizeTry', meaning: 'Do you have this in size 55 (or 66)? May I try it on?' },
        { key: 'sizeShoe', meaning: 'May I try these shoes in size 240?' },
      ],
      faqs: [
        { q: 'What US size is Korean size 55 and 66?', a: 'Korean 55 corresponds to US 4 (EU 36, Standard S) and Korean 66 corresponds to US 6–8 (EU 38–40, Standard M).' },
        { q: 'What is 250mm shoe size in US and EU?', a: '250mm equals US Women 8, US Men 7, EU 39, and UK 6.' },
        { q: 'Does Korean Free Size fit US Medium or Large?', a: 'Fitted Korean Free Size tops fit US 2–6 (XS–S/M). Only explicitly oversized sweatshirts, jackets, and knits fit US 8–10 comfortably.' },
      ],
    },
    'oliveyoung-shopping-guide': {
      seoTitle: 'Olive Young Shopping Guide (2026): Best 1+1 Sets & Instant Tax Refund | FRUITS BASKET',
      seoDesc:
        '2026 Olive Young Korea shopping guide with live instant VAT tax-refund calculator, 6 verified 1+1 special-set bestsellers, and Seongsu/Myeongdong flagship strategy.',
      crumb: 'Olive Young Guide',
      kicker: 'K-BEAUTY SHOPPING · 2026 LOCAL PICKS',
      h1: 'Olive Young Korea Shopping Guide: Best 1+1 Sets & Instant Tax-Free',
      lead: 'Skip single full-price items. Target Korea-only 1+1 refill boxes (기획세트), calculate your instant register tax refund, and shop tax-free with your physical passport.',
      readTime: '4 min read',
      tldr: [
        { lead: 'Always hunt for "기획" (Special Set) boxes:', body: '1+1 twin tubes and 100+100 refill pads cost 30–40% less per unit than overseas retail.' },
        { lead: 'Instant Tax-Free from ₩15,000:', body: 'Show your physical passport at checkout for immediate 6–7% VAT deduction up to ₩1,000,000 per receipt.' },
        { lead: 'Best flagship stores:', body: 'Olive Young N Seongsu (5-story flagship) and Myeongdong Town (largest foreign-friendly stock).' },
      ],
      oliveYoungSectionTitle: 'Top 6 Local-Favorite Olive Young Special Sets (Tap to Estimate Tax-Free)',
      oyPicksOverride: null, // Uses English strings directly from oliveyoung-picks.json
      tipsTitle: '3 Rules for Smart Olive Young Shopping',
      tips: [
        { num: '01', tag: 'TIMING', title: 'Check Big Sale Months (Mar, Jun, Sep, Dec) & 25th–27th', body: 'Olive Young’s seasonal "Ol-Young Sale" runs 7 days in March, June, September, and December, plus monthly "Ol-Young Day" on the 25th–27th.' },
        { num: '02', tag: 'PASSPORT', title: 'Physical Passport Only — Photos Rejected', body: 'Instant register tax refund requires scanning the machine-readable zone of your physical passport. Keep tax-free bags sealed only if claiming extra refund at airport kiosks over ₩1M.' },
        { num: '03', tag: 'STOCK CHECK', title: 'Seongsu N & Hongdae Town Restock Fastest', body: 'If Myeongdong sells out of viral masks or lip tints by evening, check Yeonnam/Hongdae Town or Gangnam Town branches the next morning at 10:00.' },
      ],
      phrases: [
        { key: 'taxFree', meaning: 'I have my passport. Is instant tax refund available here?' },
        { key: 'oySet', meaning: 'Do you have a 1+1 special set or refill pack for this product?' },
      ],
      faqs: [
        { q: 'What is the minimum spend for Olive Young instant tax refund in 2026?', a: '₩15,000 per single receipt, up to ₩1,000,000 per receipt and ₩5,000,000 total per trip.' },
        { q: 'Can I open Olive Young products in Korea after instant tax refund?', a: 'Technically tax-free goods are meant to be exported unused within 3 months, though standard immediate register refunds under ₩1,000,000 rarely require customs inspection.' },
        { q: 'Are Olive Young prices cheaper in Korea than Olive Young Global?', a: 'Yes—especially Korea-only 1+1 and refill special sets (기획세트), which typically run 25–40% cheaper in-store plus ~6% instant VAT deduction.' },
      ],
    },
    'seoul-popup-stores': {
      seoTitle: 'Seoul Pop-Up Stores Guide (2026): Seongsu, The Hyundai Seoul & Hannam | FRUITS BASKET',
      seoDesc:
        'How to find and enter Seongsu-dong, The Hyundai Seoul B2, and Hannam-dong pop-up stores in 2026 without 2-hour queues—walk-in times, CatchTable, and tax-free tips.',
      crumb: 'Seoul Pop-Up Stores',
      kicker: 'SEOUL POP-UP STRATEGY · SEONGSU & YEOUIDO',
      h1: 'Seongsu, The Hyundai Seoul & Hannam Pop-Up Stores Guide (2026)',
      lead: 'Seoul rotates 50+ fashion, beauty, and character pop-ups every week. Follow local weekday timing and walk-in registration tricks to skip weekend lines.',
      readTime: '4 min read',
      tldr: [
        { lead: '3 Core Pop-Up Hubs:', body: 'Seongsu-dong (Yeonmujang-gil street flagships), The Hyundai Seoul B2 Iconic Zone (rain-proof indoor), and Hannam-dong (luxury/fragrance).' },
        { lead: 'Beat queues on Tue–Thu 11:00–13:00:', body: 'Weekend waitlists in Seongsu frequently close by 14:00; weekday mornings allow 5–15 min walk-ins.' },
        { lead: 'Foreigner waitlist workaround:', body: 'Many Seongsu tablets require a Korean phone number—ask staff at the door for email/manual foreign-visitor queuing or use CatchTable Global.' },
      ],
      tableTitle: 'Seoul’s 3 Major Pop-Up Districts Compared',
      tableHeaders: ['Hub', 'Subway Exit', 'Peak Hours', 'Best Vibe'],
      tableRows: [
        ['Seongsu Yeonmujang-gil', 'Seongsu Stn Exit 3 & 4', '11:00–20:00', 'Street K-beauty, sneakers, viral flagships'],
        ['The Hyundai Seoul B2', 'Yeouinaru Exit 1 / Yeouido Exit 3', '10:30–20:00', 'K-pop, characters, indie fashion (indoor)'],
        ['Hannam / Itaewon-ro', 'Hangangjin Stn Exit 3', '11:30–20:00', 'Niche perfume, designer apparel, quiet cafes'],
      ],
      tipsTitle: '4 Local Rules for Pop-Up Hunting',
      tips: [
        { num: '01', tag: 'SEONGSU LOOP', title: 'Walk Yeonmujang-gil → Seoul Forest Atelier Street', body: 'Start at Seongsu Station Exit 3 (Olive Young N, Tamburins, Dior Seongsu), sweep south along Yeonmujang-gil, then cross to Ttukseom/Seoul Forest cafe alleys.' },
        { num: '02', tag: 'THE HYUNDAI', title: 'Register Waitlist at B2 Kiosk at 10:30 Sharp', body: 'The Hyundai Seoul opens at 10:30 (Fri–Sun until 20:30). Head straight to B2 Iconic Zone to tap walk-in kiosks before grabbing coffee.' },
        { num: '03', tag: 'FREEBIES', title: 'Keep Instagram & Naver Map Ready', body: 'Over 70% of beauty pop-ups hand out deluxe travel minis or keyrings when you follow their Instagram or post a quick Story.' },
      ],
      phrases: [
        { key: 'popupWalkin', meaning: 'Where can I register for walk-in waiting? Can I enter without a reservation?' },
        { key: 'taxFree', meaning: 'I have my passport. Is instant tax refund available here?' },
      ],
      faqs: [
        { q: 'Can foreigners enter Seongsu pop-ups without a Korean phone number?', a: 'Yes. Use CatchTable Global when listed, or politely ask the door staff to register your email or issue a paper ticket for walk-in entry.' },
        { q: 'What day of the week are Seoul pop-ups closed?', a: 'Many independent Seongsu shops close Mondays, and The Hyundai Seoul closes roughly one Monday per month. Tuesday–Friday is safest.' },
        { q: 'Do pop-up stores offer tax-free shopping?', a: 'Permanent flagships in Seongsu and The Hyundai Seoul offer tax refund (₩15,000+ with physical passport); short 1-week pop-ups often do not.' },
      ],
    },
    'where-korean-20s-hang-out': {
      seoTitle: 'Where Korean 20s Actually Hang Out in Seoul (2026 Top 3 Local Areas) | FRUITS BASKET',
      seoDesc:
        'Skip outdated tourist traps. Discover where Korean 20-somethings actually meet in 2026—Seongsu, Yeonnam/Mangwon, and Hangang—with real routes and café tips.',
      crumb: 'Seoul 20s Hotspots',
      kicker: 'SEOUL LOCAL GUIDE · REAL 20S ROUTES',
      h1: 'Where Korean 20s Actually Hang Out in Seoul (2026 Top 3)',
      lead: 'Ask locals in their twenties where they meet friends this weekend and three neighborhoods dominate: Seongsu, Yeonnam/Mangwon, and Ttukseom/Yeouido Hangang.',
      readTime: '4 min read',
      tldr: [
        { lead: '01 Seongsu-dong:', body: 'Industrial brick warehouses turned into Seoul’s #1 hub for K-beauty flagships, select shops, and specialty espresso bars.' },
        { lead: '02 Yeonnam & Mangwon:', body: 'Relaxed residential alleys right beside Hongdae—walkable bakeries, vinyl bars, and zero club-street chaos.' },
        { lead: '03 Hangang at Golden Hour:', body: 'Grab convenience-store ramen and fried chicken 60 minutes before sunset at Ttukseom or Mangwon Park.' },
      ],
      tipsTitle: 'Top 3 Neighborhoods & Exact Local Timing',
      tips: [
        { num: '01', tag: 'SEONGSU', title: 'Seongsu-dong & Seoul Forest (13:00–18:00)', body: 'Exit Seongsu Stn #3 for flagships and pop-ups, then walk 15 min west to Seoul Forest Cafe Street for quieter dessert spots and indie vintage stores.' },
        { num: '02', tag: 'YEONNAM · MANGWON', title: 'Yeonnam-dong Park & Mangwon Market (15:00–21:00)', body: 'Take Hongik Univ. Stn Exit 3 along Gyeongui Line Forest Park (Yeontral Park). For cheaper street snacks and boutique goods, hop 1 stop to Mangwon Market.' },
        { num: '03', tag: 'EULJIRO NIGHT', title: 'Euljiro 3-ga "Hipjiro" (18:30–22:30)', body: 'By day a printing-alley district; after 18:00 locals pack hidden rooftop pochas, craft beer taprooms, and charcoal BBQ alleys around Euljiro 3-ga Exit 10–12.' },
      ],
      phrases: [
        { key: 'cafeOrder', meaning: 'One Iced Americano, for here (or to go), please.' },
        { key: 'popupWalkin', meaning: 'Where can I register for walk-in waiting? Can I enter without a reservation?' },
      ],
      faqs: [
        { q: 'Is Myeongdong still where young Koreans hang out?', a: 'Myeongdong is great for currency exchange and tourist convenience, but local 20s mostly meet in Seongsu, Yeonnam, Mangwon, Hannam, and Euljiro.' },
        { q: 'How much does a typical afternoon+dinner hangout cost per person?', a: 'Around ₩35,000–₩55,000 per person (coffee+pastry ₩12,000 + dinner ₩20,000–₩30,000 + subway/photo booth).' },
        { q: 'Do I need Naver Map instead of Google Maps?', a: 'Yes! Google Maps lacks walking navigation in South Korea. Install Naver Map or KakaoMap (both support English search).' },
      ],
    },
    'korean-couple-date-courses': {
      seoTitle: '4 Korean Couple Date Courses in Seoul (14:00–21:00 Local Timetables) | FRUITS BASKET',
      seoDesc:
        'Follow 4 timed Korean couple date itineraries in Seongsu, Seochon, Yeonnam, and Hannam with exact walking flow, sunset spots, and a 2-person budget splitter.',
      crumb: 'Seoul Couple Date Courses',
      kicker: 'SEOUL ITINERARIES · 14:00 TO 21:00',
      h1: '4 Korean Couple Date Courses in Seoul (Timed Local Routes)',
      lead: 'Copy real Seoul weekend date flows—paired with a live 2-person budget splitter so you know exact dinner, café, and activity costs ahead of time.',
      readTime: '4 min read',
      tldr: [
        { lead: 'Best First-Timer Classic:', body: 'Seochon Hanok Alley → Daeo Bookstore / Coffee → Gyeongbokgung stone wall → Tongin / Samcheong dinner (~₩95,000 for 2).' },
        { lead: 'Best Trendy Vibe:', body: 'Seoul Forest Picnic → Seongsu Flagships & Photo Booth → Evening Pasta/Wine Bar (~₩120,000 for 2).' },
        { lead: 'Best Quiet Luxury:', body: 'Leeum Museum of Art (book ahead) → Hannam-dong boutiques → Namsan night view (~₩140,000 for 2).' },
      ],
      tableTitle: '4 Timed Seoul Date Courses (2-Person Total Budget)',
      tableHeaders: ['Course', 'Subway', 'Flow (14:00–21:00)', 'Est. for 2'],
      tableRows: [
        ['Seochon Hanok', 'Gyeongbokgung Exit 2', 'Gallery → Hanok Cafe → Stone Wall → Bistro', '₩90,000–110,000'],
        ['Seongsu + Forest', 'Seoul Forest Exit 5', 'Park Walk → Pop-ups → 4-Cut Photo → Wine', '₩110,000–135,000'],
        ['Yeonnam + Mangwon', 'Hongik Univ. Exit 3', 'Forest Park → Bakery → Mangwon Sunset → BBQ', '₩85,000–105,000'],
        ['Hannam Art Walk', 'Hangangjin Exit 1', 'Leeum Museum → Scent Shop → Rooftop Dinner', '₩130,000–160,000'],
      ],
      tipsTitle: '3 Korean Date Traditions Worth Trying',
      tips: [
        { num: '01', tag: 'PHOTO BOOTH', title: 'Take ₩4,000–₩5,000 "Life4Cuts" (인생네컷) Photos', body: 'Every date neighborhood has unmanned 4-cut photo booths (Photoism, Haru Film, Life4Cuts) that print two strips plus a QR download video.' },
        { num: '02', tag: 'RESERVATIONS', title: 'Book Popular Dinner Tables on CatchTable Global', body: 'Weekend dinner slots at trendy Seongsu and Hannam restaurants fill up 3–5 days early. CatchTable Global supports foreign cards and emails.' },
        { num: '03', tag: 'NIGHT WALK', title: 'End Along Cheonggyecheon or Naksan Fortress Wall', body: 'Free, safe, and softly lit until midnight—Naksan Park (Hyehwa Station) gives a panoramic Seoul skyline view with zero ticket fee.' },
      ],
      phrases: [
        { key: 'coupleSplit', meaning: 'Can we split the bill across two cards?' },
        { key: 'cafeOrder', meaning: 'One Iced Americano, for here (or to go), please.' },
      ],
      faqs: [
        { q: 'Is Leeum Museum of Art free?', a: 'The permanent antique & contemporary galleries are free, while special exhibitions require paid tickets—both require advance online reservation.' },
        { q: 'Is tipping expected at Seoul restaurants or date spots?', a: 'No. Tipping is not practiced anywhere in South Korea; the menu price already includes tax and service.' },
        { q: 'What time do Seoul cafes and dinner spots close?', a: 'Most neighborhood cafes close at 21:00–22:00 and restaurants take last orders around 20:30–21:30.' },
      ],
    },
    'hangang-picnic-guide': {
      seoTitle: 'Hangang River Picnic Guide (2026): Delivery Zones, Ramen & Mat Rentals | FRUITS BASKET',
      seoDesc:
        'Complete 2026 Hangang picnic guide comparing Yeouido, Ttukseom, Banpo, and Mangwon parks—mat rental prices, convenience-store ramen machines, and sunset timing.',
      crumb: 'Hangang Picnic Guide',
      kicker: 'SEOUL RIVERSIDE · SUNSET & RAMEN GUIDE',
      h1: 'Hangang River Picnic Guide: Delivery Zones, Ramen & Mat Rentals',
      lead: 'Pick the right Hangang Park for your vibe, rent a ₩10,000 picnic set near the subway exit, cook automatic riverside ramen, and catch golden hour.',
      readTime: '4 min read',
      tldr: [
        { lead: '4 Best Parks:', body: 'Yeouido (iconic skyline & liveliest), Banpo (Rainbow Bridge fountain), Ttukseom (closest to Seongsu), Mangwon (local sunset gem).' },
        { lead: 'Picnic Set Rental:', body: '₩10,000–₩15,000 for 4 hours (mat + folding table + blanket) right outside subway exits—bring ID or small cash deposit.' },
        { lead: 'Hangang Ramen Machine:', body: 'Buy foil-bowl ramen (₩3,500–₩4,500) at riverside CU/GS25/7-Eleven and cook in 3 minutes on the outdoor induction cooker.' },
      ],
      tableTitle: '4 Hangang Parks Side-by-Side Comparison',
      tableHeaders: ['Park', 'Subway Exit', 'Best Feature', 'Crowd Level'],
      tableRows: [
        ['Yeouido Hangang', 'Yeouinaru Exit 2 & 3', 'Delivery Zones 1–3, skyline, rental tents', 'High (lively)'],
        ['Banpo Hangang', 'Express Bus Tml Exit 8-1', 'Moonlight Rainbow Fountain (Apr–Oct)', 'High at night'],
        ['Ttukseom Hangang', 'Jayang (Ttukseom) Exit 2', '10 min from Seongsu, Lotte Tower view', 'Medium'],
        ['Mangwon Hangang', 'Mangwon Exit 1 (12m walk)', 'Quiet local sunset, Mangwon Market takeout', 'Low–Medium'],
      ],
      tipsTitle: '3 Essential Hangang Picnic Rules',
      tips: [
        { num: '01', tag: 'FOOD HACK', title: 'Foreigner Easy Chicken Option Without Korean Delivery Apps', body: 'Delivery apps often require a Korean phone number. Instead, buy fresh fried chicken & kimbap at Mangwon Market or Yeouinaru exit stalls before walking onto the lawn.' },
        { num: '02', tag: 'GOLDEN HOUR', title: 'Arrive 60–90 Minutes Before Sunset', body: 'River breezes drop temperatures fast after sunset (even in May & September). Bring a light cardigan or include a blanket in your rental set.' },
        { num: '03', tag: 'TENT RULES', title: 'Shade Tents Must Leave 2 Sides Open', body: 'Seoul allows pop-up shade tents only in marked tent zones until 19:00 with at least two sides open; open picnic mats are welcome all evening.' },
      ],
      phrases: [
        { key: 'hangangRent', meaning: 'I would like to rent a picnic mat and blanket set for 4 hours.' },
        { key: 'hangangRamen', meaning: 'Please give me the Hangang ramen foil bowl and chopsticks together.' },
      ],
      faqs: [
        { q: 'When does the Banpo Bridge Rainbow Fountain operate?', a: 'From April through October, typically running 20-minute shows at 19:30, 20:00, 20:30, and 21:00 (plus 12:00 daytime show; paused during heavy rain).' },
        { q: 'How much does Hangang convenience-store ramen cost?', a: 'Around ₩3,500–₩4,500 including the special induction paper bowl, plus optional toppings like egg or cheese (₩700–₩1,000).' },
        { q: 'Are public restrooms available at Hangang Parks?', a: 'Yes, clean free public restrooms and recycling stations are spaced every 200–300 meters along every major Hangang Park.' },
      ],
    },
    'korean-head-spa-guide': {
      seoTitle: 'Korean 15-Step Head Spa Guide (2026): Real Prices & Booking Tips | FRUITS BASKET',
      seoDesc:
        'Verified 2026 Korean scalp & head spa guide in Seoul—realistic prices (₩70,000–₩180,000), what 15-step scaling includes, and foreigner-friendly booking tips.',
      crumb: 'Korean Head Spa Guide',
      kicker: 'SEOUL WELLNESS · NON-MEDICAL SCALP CARE',
      h1: 'Korean 15-Step Head Spa Guide: 2026 Prices & Booking Tips',
      lead: 'Understand what a real Korean scalp scaling session includes, avoid overpriced tourist markups, and book clean English-friendly salons in Gangnam, Myeongdong, or Hongdae.',
      readTime: '4 min read',
      tldr: [
        { lead: 'Fair 2026 Price Range:', body: 'Standard 60-min scaling ₩70,000–₩110,000; signature 90-min waterfall 15-step spa ₩130,000–₩180,000.' },
        { lead: 'What the 15 Steps Actually Are:', body: 'Microscope scalp camera check → aromatherapy brushing → steam & exfoliation → waterfall halo rinse → neck/shoulder massage → after-camera check & blow-dry.' },
        { lead: 'Book 2–4 Weeks Ahead:', body: 'Viral English-friendly head spas book out weeks ahead via Creatrip, Klook, or Instagram DM; non-medical beauty salons only (not clinics).' },
      ],
      tableTitle: '2026 Seoul Head Spa Course Tiers & Typical Pricing',
      tableHeaders: ['Tier', 'Duration', 'Typical 2026 Price', 'Included'],
      tableRows: [
        ['Express Scalp Scaling', '45–60 min', '₩70,000–₩100,000', 'Camera check, detox scaling, mist, basic dry'],
        ['Signature 15-Step Spa', '75–90 min', '₩120,000–₩160,000', 'Full detox, halo waterfall, ampoule, neck massage, styling'],
        ['Private VIP Suite', '90–120 min', '₩170,000–₩220,000', 'Private room, extra hair nutrition mask, full blowout'],
      ],
      tipsTitle: '3 Smart Booking Checks Before You Pay',
      tips: [
        { num: '01', tag: 'NO SHAMPOO', title: 'Don’t Wash Your Hair Immediately Before', body: 'Skip heavy dry shampoo or wax on the morning of your visit so the microscopic camera shows your real scalp oil and buildup accurately.' },
        { num: '02', tag: 'BLOW-DRY CHECK', title: 'Confirm If Full Styling Is Included', body: 'Some salons include only a rough towel/hand dry while charging ₩20,000–₩30,000 extra for C-curl blowout styling—check before booking if you have dinner plans right after.' },
        { num: '03', tag: 'WELLNESS ONLY', title: 'Beauty Scalp Care ≠ Medical Hair-Loss Treatment', body: 'Head spas are relaxing cosmetic wellness services that clear dead skin and boost shine; avoid places pushing high-pressure multi-session packages.' },
      ],
      phrases: [
        { key: 'headSpa', meaning: 'I booked the 15-step head spa with scalp analysis. I have a sensitive scalp.' },
      ],
      faqs: [
        { q: 'How far in advance should I book a Korean head spa in Seoul?', a: 'Book 2–4 weeks ahead for viral English-friendly salons in Myeongdong or Gangnam; smaller local salons in Hongdae/Seongsu often have 3–5 day availability.' },
        { q: 'Is a Korean head spa safe for bleached or color-treated hair?', a: 'Yes—just let the therapist know before starting so they use a gentle amino-acid cleanser instead of deep-stripping mint detox.' },
        { q: 'Can men book Korean head spas too?', a: 'Absolutely. Roughly 30–40% of local Korean scalp-scaling customers are men, and many salons offer couple rooms.' },
      ],
    },
  },
};
