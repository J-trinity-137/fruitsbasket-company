import {
  AIRPORT_ROWS,
  CLIMATE_ROWS,
  INTERCITY_ROWS,
  SIZE_CLOTH_ROWS,
  SIZE_SHOE_ROWS,
} from './shared-facts.mjs';

export default {
  hub: {
    seoTitle: 'Công Cụ Tính Chi Phí & Cẩm Nang Du Lịch Hàn Quốc 2026 | FRUITS BASKET',
    seoDesc:
      'Công cụ tính du lịch Hàn Quốc 2026 (Climate Card, Sân bay Incheon, KTX/SRT/Xe buýt, Đổi size Hàn) cùng cẩm nang Olive Young, Pop-up Seongsu, Picnic sông Hàn và Head Spa.',
    kicker: 'CẨM NANG HÀN QUỐC 2026 · 4 CÔNG CỤ TÍNH + 6 BÀI HƯỚNG DẪN',
    h1: 'Công Cụ Tính Chi Phí & Cẩm Nang Du Lịch Seoul 2026',
    lead: 'Tra cứu giá vé giao thông Hàn Quốc 2026 chuẩn xác, quy đổi size quần áo/giày Hàn, tính hoàn thuế Olive Young tại quầy và khám phá lịch trình Seoul đúng chất bản địa.',
    cards: {
      'seoul-climate-card-calculator': {
        tag: 'TÍNH VÉ TÀU',
        title: 'So sánh thẻ Climate Card vs T-money Seoul',
        desc: 'Tính điểm hòa vốn gói 1/2/3/5/7 ngày, miễn phí chiều xuống Sân bay Incheon (+₩4,750).',
      },
      'incheon-airport-to-seoul-calculator': {
        tag: 'SÂN BAY INCHEON',
        title: 'Tính chi phí Sân bay Incheon (T1/T2) → Seoul',
        desc: 'So sánh AREX thường, tốc hành, xe buýt ₩17,000 và taxi theo số người & chuyến bay đêm.',
      },
      'korea-ktx-srt-bus-calculator': {
        tag: 'LIÊN TỈNH',
        title: 'So sánh giá vé KTX · SRT · Xe buýt cao tốc (6 thành phố)',
        desc: 'Cập nhật giá vé giảm 9/2026 đi Busan, Gangneung, Gyeongju, Jeonju, Daegu, Yeosu.',
      },
      'korean-clothing-size-converter': {
        tag: 'QUY ĐỔI SIZE',
        title: 'Quy đổi Size Quần áo (44–88), Giày (mm) & Nhẫn KS Hàn',
        desc: 'Đổi nhanh size nữ 55/66/Free Size, giày 220–290mm và nhẫn KS sang US/UK/EU.',
      },
      'oliveyoung-shopping-guide': {
        tag: 'MỸ PHẨM HÀN',
        title: 'Kinh nghiệm mua Olive Young 2026: Set 1+1 & Hoàn thuế ngay',
        desc: 'Top 6 set 1+1 người Hàn mua lại nhiều nhất kèm công cụ ước tính hoàn thuế tại quầy.',
      },
      'seoul-popup-stores': {
        tag: 'POP-UP SEOUL',
        title: 'Săn Pop-up Store Seongsu, The Hyundai Seoul & Hannam',
        desc: 'Mẹo xếp hàng không cần số điện thoại Hàn, khung giờ vắng khách và nhận quà tặng miễn phí.',
      },
      'where-korean-20s-hang-out': {
        tag: 'ĐIỂM HOT 20S',
        title: 'Top 3 khu vực giới trẻ Hàn 20s thực sự đi chơi tại Seoul (2026)',
        desc: 'Lịch trình bản địa tại Seongsu, Yeonnam/Mangwon và Euljiro tránh bẫy du lịch.',
      },
      'korean-couple-date-courses': {
        tag: 'LỊCH TRÌNH ĐÔI',
        title: '4 Lịch trình hẹn hò kiểu Hàn tại Seoul (14:00–21:00)',
        desc: 'Lịch trình chi tiết Seochon, Seongsu, Yeonnam, Hannam kèm công cụ chia chi phí.',
      },
      'hangang-picnic-guide': {
        tag: 'PICNIC SÔNG HÀN',
        title: 'Cẩm nang Picnic sông Hàn: Thuê thảm, Mì gói & So sánh 4 công viên',
        desc: 'So sánh Yeouido, Banpo, Ttukseom, Mangwon và cách mua gà rán không cần app Hàn.',
      },
      'korean-head-spa-guide': {
        tag: 'HEAD SPA HÀN',
        title: 'Cẩm nang Gội đầu dưỡng sinh 15 bước Hàn Quốc: Giá 2026 & Đặt lịch',
        desc: 'Giá chuẩn ₩70,000–₩180,000, quy trình 15 bước và lưu ý đặt salon thân thiện khách ngoại.',
      },
    },
  },
  pages: {
    'seoul-climate-card-calculator': {
      seoTitle: 'Tính Thẻ Climate Card vs T-money Seoul (Giá Vé 2026) | FRUITS BASKET',
      seoDesc:
        'Tính ngay thẻ Climate Card 1/2/3/5/7 ngày hay T-money tiết kiệm hơn tại Seoul năm 2026. Gồm ưu đãi xuống Sân bay Incheon miễn phí và cập nhật gói 30 ngày.',
      crumb: 'Climate Card',
      kicker: 'CÔNG CỤ GIAO THÔNG SEOUL · 2026',
      h1: 'Tính điểm hòa vốn Climate Card vs T-money Seoul (2026)',
      lead: 'Nhập số ngày du lịch và số lượt tàu điện/xe buýt mỗi ngày để biết ngay gói Climate Card hay T-money tiết kiệm tiền Việt hơn.',
      readTime: '3 phút đọc',
      tldr: [
        { lead: 'Gói ngắn ngày 1–7 ngày cho du khách:', body: '1 ngày ₩5,000 · 2 ngày ₩8,000 · 3 ngày ₩10,000 · 5 ngày ₩15,000 · 7 ngày ₩20,000 (+₩3,000 phôi thẻ cứng).' },
        { lead: 'Miễn phí chiều về Seoul → xuống Sân bay Incheon:', body: 'Đi tàu AREX All-Stop ra T1/T2 quẹt ra miễn phí (tiết kiệm ₩4,750–₩5,350), nhưng không được quẹt lên tàu TỪ sân bay Incheon.' },
        { lead: 'Gói 30 ngày đã dừng từ 30/9/2026:', body: 'Cư dân chuyển sang K-Pass; khách du lịch chỉ cần chọn gói 1–7 ngày hoặc T-money.' },
      ],
      tableTitle: 'Bảng điểm hòa vốn Climate Card 2026 (Tàu điện cơ bản ₩1,550)',
      tableHeaders: ['Gói thẻ', 'Tiền nạp', 'Gồm thẻ mới', 'Số lượt đi để hòa vốn'],
      tableRows: CLIMATE_ROWS,
      tipsTitle: '3 lưu ý quan trọng trước khi mua',
      tips: [
        { num: '01', tag: 'NƠI MUA THẺ', title: 'Mua tại quầy thông tin ga tàu Seoul hoặc CU / GS25', body: 'Tìm phôi thẻ (₩3,000) tại ga Seoul, Myeongdong, Hongdae rồi nạp gói ngắn ngày tại máy tự động trong ga.' },
        { num: '02', tag: 'TUYẾN NGOẠI LỆ', title: 'Không áp dụng tuyến Shinbundang, xe buýt đỏ & GTX', body: 'Đi không giới hạn tàu điện Seoul line 1–9 và xe buýt nội đô, nhưng tuyến Shinbundang (DX) và AREX Express không áp dụng.' },
        { num: '03', tag: 'MẸO TỐI ƯU', title: 'Chiều vào dùng T-money, chiều về dùng Climate Card ra sân bay', body: 'Ngày hạ cánh đi T-money vào trung tâm, hôm sau kích hoạt gói 3–5 ngày để tận dụng miễn phí chiều về sân bay Incheon.' },
      ],
      phrases: [
        { key: 'climateBuy', meaning: 'Cửa hàng có bán thẻ cứng Climate Card không? Tôi muốn nạp gói 3 ngày.' },
        { key: 'climateReload', meaning: 'Nạp gói ngắn ngày Climate Card trả bằng thẻ được không hay chỉ tiền mặt?' },
      ],
      faqs: [
        { q: 'Có dùng Climate Card đi từ Sân bay Incheon vào Seoul được không?', a: 'Không. Bạn không thể quẹt vào cổng tại ga Sân bay Incheon T1/T2; thẻ chỉ miễn phí khi bạn quẹt RA tại sân bay ở chiều về.' },
        { q: 'Thẻ có đi được tàu tốc hành AREX Express không?', a: 'Không, chiều ra sân bay miễn phí chỉ áp dụng cho tàu thường AREX All-Stop.' },
        { q: 'Gói 3 ngày đi mấy lượt là có lời?', a: 'Gồm tiền phôi thẻ tổng ₩13,000: đi nội đô cần 9 lượt (3 lượt/ngày), còn nếu kèm chiều xuống sân bay Incheon thì chỉ cần 5–6 lượt nội đô đã lời.' },
      ],
    },
    'incheon-airport-to-seoul-calculator': {
      seoTitle: 'Tính Chi Phí Sân Bay Incheon (T1/T2) → Seoul (Giá 2026) | FRUITS BASKET',
      seoDesc:
        'So sánh chi phí và thời gian năm 2026 từ Sân bay Incheon T1/T2 về Hongdae, Ga Seoul, Myeongdong, Gangnam bằng AREX, xe buýt Limousine và Taxi.',
      crumb: 'Sân bay Incheon → Seoul',
      kicker: 'DI CHUYỂN SÂN BAY INCHEON · GIÁ 2026',
      h1: 'Tính chi phí & thời gian Sân bay Incheon (T1/T2) → Seoul',
      lead: 'Chọn nhà ga, khu vực khách sạn, số người và giờ hạ cánh để so sánh ngay AREX, xe buýt ₩17,000 và taxi quy đổi ra VNĐ.',
      readTime: '3 phút đọc',
      tldr: [
        { lead: 'Ở Hongdae chỉ đi AREX All-Stop:', body: 'T1→Hongdae ₩4,650 (52 phút), T2 ₩5,250 (59 phút). Tàu tốc hành AREX Express không dừng ở Hongdae!' },
        { lead: 'Nhóm 3–4 người hoặc nhiều hành lý:', body: 'Taxi (₩58,000–₩84,000 gồm phí cầu Yeongjong ₩3,200) chia ra ngang vé 4 người đi buýt (₩68,000) mà chở thẳng tận cửa khách sạn.' },
        { lead: 'Hạ cánh chuyến đêm (23:30–05:20):', body: 'AREX dừng chạy khoảng 23:30; hãy đi xe buýt đêm N6000–N6002 (₩17,000) hoặc taxi.' },
      ],
      tableTitle: 'So sánh 4 phương tiện từ Sân bay Incheon về Seoul (2026)',
      tableHeaders: ['Phương tiện', 'Giá vé 2026', 'Thời gian', 'Phù hợp nhất'],
      tableRows: AIRPORT_ROWS,
      tipsTitle: '3 kinh nghiệm nhập cảnh không bỡ ngỡ',
      tips: [
        { num: '01', tag: 'NHÀ GA T2', title: 'Đáp T2 (Korean Air) cộng thêm +7 phút & +₩600', body: 'T2 là ga đầu tuyến AREX nên đi tàu thường gần như chắc chắn có chỗ ngồi suốt chặng.' },
        { num: '02', tag: 'KHU GANGNAM', title: 'Đi 1–2 người ở Gangnam nên đi xe buýt Limousine', body: 'Đi tàu điện về Gangnam phải đổi tuyến vác hành lý nặng; xe buýt 6009/6020 (₩17,000) có khoang hành lý chạy thẳng trục chính.' },
        { num: '03', tag: 'ĐI TAXI AN TOÀN', title: 'Luôn xếp hàng tại bến taxi chính thức hoặc đặt Uber/Kakao T', body: 'Từ chối mọi lời mời đi taxi tự phát bên trong sảnh đến để tránh bị hét giá.' },
      ],
      phrases: [
        { key: 'airportTrain', meaning: 'Cho hỏi lối lên tàu sân bay AREX thường (All-Stop) ở đâu ạ?' },
        { key: 'airportTaxi', meaning: 'Làm ơn chở tôi đến địa chỉ này, vui lòng bật đồng hồ tính cước nhé.' },
      ],
      faqs: [
        { q: 'Tàu nhanh AREX Express có dừng ở ga Hongdae không?', a: 'Không. AREX Express chạy thẳng không dừng từ sân bay đến Ga Seoul. Về Hongdae hãy lên tàu AREX All-Stop màu xanh dương.' },
        { q: 'Phí cầu Yeongjong khi đi taxi năm 2026 là bao nhiêu?', a: 'Đã giảm xuống còn ₩3,200 (cầu Incheon ₩2,000) và được cộng vào tiền đồng hồ taxi.' },
        { q: 'Xe buýt sân bay có thanh toán bằng thẻ Visa/Mastercard Việt Nam không?', a: 'Có, máy bán vé tự động và quầy vé trong sảnh đến đều chấp nhận Visa/Mastercard quốc tế.' },
      ],
    },
    'korea-ktx-srt-bus-calculator': {
      seoTitle: 'So Sánh Vé KTX · SRT · Xe Buýt Cao Tốc Hàn Quốc (6 Thành Phố 2026) | FRUITS BASKET',
      seoDesc:
        'So sánh giá vé và thời gian 2026 từ Seoul đi Busan, Gangneung, Gyeongju, Jeonju, Daegu và Yeosu với mức giá giảm tích hợp KTX–SRT tháng 9/2026.',
      crumb: 'KTX · SRT · Xe buýt',
      kicker: 'TÀU CAO TỐC & XE BUÝT HÀN QUỐC · 9/2026',
      h1: 'So sánh giá vé KTX · SRT · Xe buýt cao tốc Hàn Quốc (6 thành phố)',
      lead: 'Cập nhật biểu giá giảm tích hợp KTX–SRT tháng 9/2026 giúp bạn tính nhanh tổng vé 1 chiều hoặc khứ hồi theo số khách.',
      readTime: '3 phút đọc',
      tldr: [
        { lead: 'Giá vé KTX giảm từ tháng 9/2026:', body: 'Seoul↔Busan KTX phổ thông giảm còn ₩54,400 (2g 30p); tàu SRT xuất phát ga Suseo (Gangnam) chỉ ₩52,600 (2g 25p).' },
        { lead: 'Ở Gangnam hãy chọn SRT:', body: 'Xuất phát từ ga Suseo giúp tiết kiệm 30–40 phút di chuyển xuyên Seoul tới Ga Seoul.' },
        { lead: 'Lưu ý ga Gyeongju & Jeonju:', body: 'Ga KTX Gyeongju cách trung tâm 25 phút xe buýt, trong khi xe buýt cao tốc dừng thẳng trung tâm cổ đô.' },
      ],
      tableTitle: 'Giá vé 1 chiều người lớn từ Seoul (Hạng phổ thông 2026)',
      tableHeaders: ['Thành phố', 'KTX (Seoul/Yongsan)', 'SRT (Suseo)', 'Xe buýt cao tốc'],
      tableRows: INTERCITY_ROWS,
      tipsTitle: 'Mẹo đặt vé và chọn đúng nhà ga',
      tips: [
        { num: '01', tag: 'ĐẶT VÉ SỚM', title: 'Đặt KTX trước tối đa 30 ngày trên LetsKorail hoặc Trip.com', body: 'Chuyến cuối tuần đi Busan và Gangneung hết chỗ rất nhanh. LetsKorail không tính phụ phí; Trip.com dễ thanh toán bằng thẻ Việt Nam.' },
        { num: '02', tag: 'ĐÚNG NHÀ GA', title: 'Jeonju/Yeosu đi từ Ga Yongsan; Busan/Gyeongju từ Ga Seoul', body: 'Luôn kiểm tra kỹ tên ga khởi hành trên vé điện tử trước khi ra ga.' },
        { num: '03', tag: 'BUÝT PREMIUM', title: 'Xe buýt Premium Hàn Quốc êm như hạng thương gia', body: 'Tuyến 3–4 tiếng như Busan hay Yeosu có ghế ngả sâu, rèm riêng tư và cổng sạc USB với giá rẻ hơn KTX hạng nhất.' },
      ],
      phrases: [
        { key: 'ktxSeat', meaning: 'Cho tôi mua 2 vé tàu KTX hạng phổ thông đi Busan.' },
        { key: 'ktxPlatform', meaning: 'Chuyến tàu này lên ở sân ga số mấy ạ?' },
      ],
      faqs: [
        { q: 'Chỉ đi khứ hồi Seoul–Busan mua Korail Pass có lời không?', a: 'Không lời. Mua lẻ khứ hồi giá 2026 chỉ ₩108,800, rẻ hơn Korail Pass 2 ngày (~₩131,000). Chỉ mua Pass khi đi 3 chặng dài trở lên.' },
        { q: 'Đi tàu KTX có cần quẹt vé qua cổng soát vé không?', a: 'Không, ga KTX/SRT mở hoàn toàn không có cổng chắn. Bạn chỉ cần xem số sân ga, lên đúng toa và ghế là được.' },
        { q: 'Vali cỡ lớn 28 inch để ở đâu trên KTX?', a: 'Mỗi toa đều có kệ hành lý lớn ở khu vực cửa nối giữa các toa; nên lên tàu sớm 10 phút để có chỗ đẹp.' },
      ],
    },
    'korean-clothing-size-converter': {
      seoTitle: 'Quy Đổi Size Quần Áo (44–88), Giày (mm) & Nhẫn KS Hàn Quốc | FRUITS BASKET',
      seoDesc:
        'Đổi nhanh size quần áo nữ Hàn Quốc 44/55/66/77/Free Size, size giày 220–290mm và size nhẫn KS sang US/UK/EU khi mua sắm tại Seoul.',
      crumb: 'Đổi size Hàn Quốc',
      kicker: 'MUA SẮM HÀN QUỐC · QUẦN ÁO, GIÀY & NHẪN',
      h1: 'Quy đổi Size Quần áo (44–88), Giày (mm) & Nhẫn KS Hàn Quốc',
      lead: 'Mua sắm tại Seongsu, Hongdae hay Musinsa cực chuẩn với bảng quy đổi tự động size nữ 44–88, giày đo theo mm và cỡ nhẫn KS mới.',
      readTime: '3 phút đọc',
      tldr: [
        { lead: 'KR 55 = Size S (US 4), KR 66 = Size M (US 6–8):', body: 'Form quần áo nữ Hàn Quốc thường nhỏ hơn hàng Âu Mỹ khoảng 1 size.' },
        { lead: 'Size giày Hàn chính là chiều dài bàn chân (mm):', body: '240mm = chân 24.0cm = EU 38 / US Nữ 7. Chân bè nên tăng thêm +5mm.' },
        { lead: 'Free Size Hàn ≈ S đến M nhỏ:', body: 'Áo ôm hợp dáng XS–S/M; riêng áo nỉ/len oversize có thể mặc tới L.' },
      ],
      tableTitle: 'Bảng quy đổi size quần áo nữ Hàn Quốc (KR 44–88)',
      tableHeaders: ['Hàn Quốc', 'Quốc tế', 'US', 'UK', 'EU', 'Ngực / Eo'],
      tableRows: SIZE_CLOTH_ROWS,
      secondaryTableTitle: 'Bảng quy đổi size giày Hàn Quốc (mm ↔ US / EU / UK)',
      secondaryTableHeaders: ['Hàn (mm)', 'US Nữ', 'US Nam', 'EU', 'UK'],
      secondaryTableRows: SIZE_SHOE_ROWS,
      tipsTitle: '3 quy tắc thử đồ khi mua sắm tại Seoul',
      tips: [
        { num: '01', tag: 'ĐỒ NAM', title: 'KR 95=S · 100=M · 105=L · 110=XL', body: 'Size nam Hàn tính theo vòng ngực (cm). Các local brand Seongsu thường cắt form rộng vai.' },
        { num: '02', tag: 'THỬ ĐỒ', title: 'Hỏi nhân viên trước khi thử áo trắng hoặc đồ len', body: 'Nhiều shop nhỏ ở Hongdae/Seongsu hạn chế thử áo sáng màu sợ dính phấn trang điểm; hãy dùng túi trùm mặt trong phòng thử.' },
        { num: '03', tag: 'CỠ NHẪN KS', title: 'Kiểm tra cửa hàng dùng chuẩn KS mới hay cũ', body: 'Hàn Quốc đã chuẩn hóa cỡ nhẫn KS (KS 11 = chu vi trong 54mm = US 6.75).' },
      ],
      phrases: [
        { key: 'sizeTry', meaning: 'Mẫu này có size 55 (hoặc 66) không? Tôi có thể mặc thử không?' },
        { key: 'sizeShoe', meaning: 'Tôi có thể đi thử đôi giày này size 240 không?' },
      ],
      faqs: [
        { q: 'Size 55 và 66 Hàn Quốc tương đương size nào ở Việt Nam?', a: 'KR 55 tương đương size S chuẩn và KR 66 tương đương size M chuẩn tại Việt Nam.' },
        { q: 'Chân đi size 38 Việt Nam/EU sang Hàn mua size mấy?', a: 'Là size 240mm; nếu giày mũi nhọn hoặc chân bè hãy thử 245mm.' },
        { q: 'Free Size Hàn Quốc mặc có bị chật không?', a: 'Với áo kiểu ôm thì khá nhỏ (vừa 45–53kg), còn áo khoác/hoodie dáng rộng mặc rất thoải mái.' },
      ],
    },
    'oliveyoung-shopping-guide': {
      seoTitle: 'Kinh Nghiệm Mua Olive Young 2026: Top 6 Set 1+1 & Hoàn Thuế Ngay | FRUITS BASKET',
      seoDesc:
        'Hướng dẫn mua sắm Olive Young Hàn Quốc 2026: 6 set 1+1 đáng mua nhất kèm máy tính hoàn thuế VAT trực tiếp tại quầy và cửa hàng flagship Seongsu.',
      crumb: 'Olive Young',
      kicker: 'MỸ PHẨM HÀN QUỐC · GỢI Ý BẢN ĐỊA 2026',
      h1: 'Kinh nghiệm mua Olive Young 2026: Set 1+1 & Hoàn thuế tại quầy',
      lead: 'Đừng mua lẻ chai đơn! Hãy săn các hộp set "기획" (1+1 hoặc tặng lõi refill) độc quyền tại Hàn và dùng hộ chiếu gốc giảm thuế trực tiếp ngay khi thanh toán.',
      readTime: '4 phút đọc',
      tldr: [
        { lead: 'Luôn săn hộp dán nhãn "기획" (Special Set):', body: 'Set 1+1 và hộp kèm refill rẻ hơn 30–40% so với mua lẻ hoặc mua ở nước ngoài.' },
        { lead: 'Hoàn thuế ngay từ ₩15,000:', body: 'Đưa hộ chiếu gốc tại quầy để trừ ngay ~6–7% VAT (tối đa ₩1,000,000/hóa đơn).' },
        { lead: '2 cửa hàng lớn đủ hàng nhất:', body: 'Olive Young N Seongsu (flagship 5 tầng) và Myeongdong Town.' },
      ],
      oliveYoungSectionTitle: 'Top 6 Set Olive Young người Hàn mua lại nhiều nhất (Nhấn để tính hoàn thuế)',
      oyPicksOverride: {
        'mediheal-madecassoside-pad': {
          setBonus: 'Hũ 100 miếng + Túi Refill 100 miếng',
          why: 'Toner pad làm dịu da số 1 nhiều năm liền. Hộp set tặng nguyên túi refill 100 miếng với giá gần bằng 1 hũ đơn.',
          savings: 'Tiết kiệm ~35%/miếng',
        },
        'roundlab-birch-sunscreen': {
          setBonus: '2 tuýp full-size 50ml (1+1)',
          why: 'Kem chống nắng mỏng nhẹ không nâng tông giả, cực mượt dưới lớp makeup. Mua set 1+1 chỉ tầm 225k VNĐ/tuýp.',
          savings: '~₩12,500/tuýp',
        },
        'torriden-dive-in-serum': {
          setBonus: 'Chai 50ml + Túi refill / Mini',
          why: 'Serum HA cấp ẩm thấm nhanh không bết dính, lành tính cho da nhạy cảm; hộp set tặng thêm dung tích rất đáng mua làm quà.',
          savings: 'Tặng thêm 30–40% dung tích',
        },
        'manyo-pure-cleansing-oil': {
          setBonus: '200ml + Mini 55ml (hoặc 300ml)',
          why: 'Dầu tẩy trang quốc dân làm sạch kem chống nắng & mụn đầu đen, luôn chọn hộp kèm chai du lịch 55ml.',
          savings: 'Thêm 25%+ dung tích',
        },
        'biodance-collagen-mask': {
          setBonus: 'Hộp 4 miếng hoặc 7+1 miếng',
          why: 'Mặt nạ collagen hydrogel ngủ qua đêm tự trong suốt sau 3–4 giờ. Mua hộp 4–7 miếng rẻ hơn mua lẻ từng gói nhiều.',
          savings: 'Rẻ hơn mua lẻ ~30%',
        },
        'romand-juicy-lasting-tint': {
          setBonus: 'Full-size + Mini tint / Móc khóa',
          why: 'Son tint bóng MLBB quốc dân. Thử lên cổ tay đợi 60 giây xem lớp stain rồi tìm hộp set tặng son mini.',
          savings: 'Rẻ hơn giá ngoài Hàn 30–40%',
        },
      },
      tipsTitle: '3 mẹo mua Olive Young siêu hời',
      tips: [
        { num: '01', tag: 'MÙA SALE LỚN', title: 'Big Sale tháng 3, 6, 9, 12 và ngày 25–27 hàng tháng', body: 'Các đợt Ol-Young Sale và Ol-Young Day giảm sâu chồng thêm lên cả hộp set 1+1.' },
        { num: '02', tag: 'HỘ CHIẾU GỐC', title: 'Bắt buộc hộ chiếu bản gốc — ảnh chụp không được chấp nhận', body: 'Thu ngân cần quét hộ chiếu gốc để khấu trừ ngay; đơn dưới ₩1 triệu đã giảm tại quầy không cần xếp hàng ở sân bay.' },
        { num: '03', tag: 'TRÁNH CHÁY HÀNG', title: 'Myeongdong hết hàng tối? Sáng 10h qua Seongsu N hoặc Hongdae', body: 'Các chi nhánh lớn ở Seongsu và Hongdae châm hàng buổi sáng rất đầy đủ.' },
      ],
      phrases: [
        { key: 'taxFree', meaning: 'Tôi có mang hộ chiếu. Ở đây có hoàn thuế ngay tại quầy không?' },
        { key: 'oySet', meaning: 'Sản phẩm này có hộp set 1+1 hay set kèm túi refill không?' },
      ],
      faqs: [
        { q: 'Mua Olive Young tối thiểu bao nhiêu để được hoàn thuế ngay?', a: 'Tối thiểu ₩15,000/hóa đơn, tối đa ₩1,000,000/hóa đơn và ₩5,000,000 cho cả chuyến đi.' },
        { q: 'Thanh toán bằng thẻ Visa/Mastercard Việt Nam được không?', a: 'Được ở mọi chi nhánh Olive Young và hỗ trợ tốt Apple Pay / thẻ quốc tế.' },
        { q: 'Hàng đã hoàn thuế tại quầy có cần giữ nguyên seal không?', a: 'Theo quy định hàng miễn thuế mang về nước dùng, tuy nhiên hóa đơn dưới ₩1 triệu hoàn trực tiếp tại quầy hiếm khi bị kiểm tra tại sân bay.' },
      ],
    },
    'seoul-popup-stores': {
      seoTitle: 'Săn Pop-up Store Seoul 2026: Seongsu, The Hyundai Seoul & Hannam | FRUITS BASKET',
      seoDesc:
        'Kinh nghiệm đi Pop-up Store tại Seongsu, The Hyundai Seoul B2 và Hannam-dong năm 2026 không cần số điện thoại Hàn, tránh xếp hàng 2 tiếng.',
      crumb: 'Pop-up Seoul',
      kicker: 'XU HƯỚNG SEOUL · SEONGSU & YEOUIDO',
      h1: 'Săn Pop-up Store Seongsu, The Hyundai Seoul & Hannam (2026)',
      lead: 'Seoul thay mới hơn 50 pop-up mỹ phẩm, thời trang và K-pop mỗi tuần. Nắm khung giờ ngày thường và cách đăng ký hàng chờ cho khách nước ngoài.',
      readTime: '4 phút đọc',
      tldr: [
        { lead: '3 tọa độ Pop-up lớn nhất:', body: 'Seongsu (phố flagship Yeonmujang-gil), The Hyundai Seoul B2 (trong nhà tránh mưa), Hannam-dong (nước hoa & local brand cao cấp).' },
        { lead: 'Giờ vàng Thứ 3 – Thứ 5 (11:00–13:00):', body: 'Cuối tuần Seongsu thường đóng sổ xếp hàng trước 14:00; sáng ngày thường chỉ chờ 5–15 phút.' },
        { lead: 'Không có số điện thoại Hàn:', body: 'Nhờ nhân viên cửa ra vào nhập email hoặc phát phiếu giấy xếp hàng, hoặc đặt trước qua CatchTable Global.' },
      ],
      tableTitle: 'So sánh 3 khu Pop-up Store nổi bật nhất Seoul',
      tableHeaders: ['Khu vực', 'Cửa ra tàu điện', 'Giờ mở cửa', 'Phong cách nổi bật'],
      tableRows: [
        ['Seongsu Yeonmujang-gil', 'Ga Seongsu Cửa 3 & 4', '11:00–20:00', 'Mỹ phẩm Hàn, sneaker, flagship check-in hot'],
        ['The Hyundai Seoul B2', 'Yeouinaru 1 / Yeouido 3', '10:30–20:00', 'K-POP, nhân vật, thời trang indie (trong nhà)'],
        ['Hannam-dong', 'Ga Hangangjin Cửa 3', '11:30–20:00', 'Nước hoa niche, đồ thiết kế, cafe tinh tế'],
      ],
      tipsTitle: '3 bước đi Pop-up không mất thời gian',
      tips: [
        { num: '01', tag: 'LỘ TRÌNH SEONGSU', title: 'Cửa 3 Ga Seongsu → Yeonmujang-gil → Phố cafe Seoul Forest', body: 'Đi từ Olive Young N, Tamburins dọc xuống phía nam rồi tản bộ 15 phút sang khu Seoul Forest nghỉ chân.' },
        { num: '02', tag: 'THE HYUNDAI', title: 'Có mặt tầng B2 đúng 10:30 mở cửa để bấm máy lấy số', body: 'Đăng ký hàng chờ ở B2 Iconic Zone trước rồi lên tầng trên uống cà phê chờ thông báo.' },
        { num: '03', tag: 'QUÀ TẶNG', title: 'Đăng nhập sẵn Instagram & Naver Map', body: 'Hơn 70% pop-up mỹ phẩm tặng mini sample hoặc móc khóa khi bạn follow IG hoặc đăng Story.' },
      ],
      phrases: [
        { key: 'popupWalkin', meaning: 'Đăng ký xếp hàng tại chỗ ở đâu ạ? Không đặt trước có vào được không?' },
        { key: 'taxFree', meaning: 'Tôi có mang hộ chiếu. Ở đây có hoàn thuế ngay tại quầy không?' },
      ],
      faqs: [
        { q: 'Khách Việt không có sim số Hàn có vào pop-up Seongsu được không?', a: 'Được nhé! Hãy nhờ nhân viên đứng cạnh máy tính bảng nhập email hoặc cấp vé chờ giấy, và kiểm tra trước trên CatchTable Global.' },
        { q: 'Thứ Hai các shop ở Seongsu có mở cửa không?', a: 'Nhiều tiệm độc lập đóng cửa Thứ Hai; đẹp nhất nên đi từ Thứ Ba đến Thứ Sáu.' },
        { q: 'Mua đồ ở pop-up có hoàn thuế không?', a: 'Các flagship cố định tại Seongsu và The Hyundai Seoul có hoàn thuế từ ₩15,000; pop-up ngắn hạn 1 tuần thường không áp dụng.' },
      ],
    },
    'where-korean-20s-hang-out': {
      seoTitle: 'Top 3 Khu Vực Giới Trẻ Hàn 20s Thật Sự Đi Chơi Ở Seoul (2026) | FRUITS BASKET',
      seoDesc:
        'Bỏ qua lối mòn du lịch: 3 khu vực giới trẻ Seoul 20s thực sự tụ tập cuối tuần năm 2026 gồm Seongsu, Yeonnam/Mangwon và Euljiro.',
      crumb: 'Điểm hot Seoul 20s',
      kicker: 'BẢN ĐỊA SEOUL · LỊCH TRÌNH 2026',
      h1: 'Top 3 khu vực giới trẻ Hàn 20s thực sự đi chơi ở Seoul (2026)',
      lead: 'Ngoài Myeongdong mua sắm, đây là 3 khu phố giới trẻ Seoul thực sự hẹn bạn bè đi cafe, ăn tối và dạo phố mỗi dịp cuối tuần.',
      readTime: '4 phút đọc',
      tldr: [
        { lead: '01 Seongsu-dong:', body: 'Khu nhà xưởng gạch đỏ biến thành thủ phủ mỹ phẩm flagship, select shop và cafe đặc sản.' },
        { lead: '02 Yeonnam & Mangwon:', body: 'Sát cạnh Hongdae nhưng yên bình hơn hẳn với tiệm bánh ngon, quán bar đĩa than và chợ Mangwon giá rẻ.' },
        { lead: '03 Sông Hàn & Euljiro:', body: 'Chiều ăn mì ngắm hoàng hôn sông Hàn, tối ghé các quán pub ẩn mình tại Euljiro 3-ga (Hipjiro).' },
      ],
      tipsTitle: 'Khung giờ đẹp nhất tại 3 khu vực',
      tips: [
        { num: '01', tag: 'SEONGSU', title: 'Seongsu & Seoul Forest (13:00–18:00)', body: 'Khám phá flagship quanh cửa 3 ga Seongsu rồi đi bộ 15 phút sang phố cafe Seoul Forest ít đông hơn.' },
        { num: '02', tag: 'YEONNAM · MANGWON', title: 'Công viên Yeonnam & Chợ Mangwon (15:00–21:00)', body: 'Ra cửa 3 ga Hongik Univ. dạo dọc công viên, sau đó đi 1 trạm sang chợ Mangwon ăn gà sốt và bánh croquette.' },
        { num: '03', tag: 'EULJIRO', title: 'Euljiro 3-ga "Hipjiro" (18:30–22:30)', body: 'Ban ngày là phố in ấn cũ, sau 18:00 nhộn nhịp các quán nướng than và bia thủ công ẩn trong hẻm quanh cửa 10–12.' },
      ],
      phrases: [
        { key: 'cafeOrder', meaning: 'Cho tôi một ly Americano đá, uống tại quán (hoặc mang đi) nhé.' },
        { key: 'popupWalkin', meaning: 'Đăng ký xếp hàng tại chỗ ở đâu ạ? Không đặt trước có vào được không?' },
      ],
      faqs: [
        { q: 'Dùng Google Maps chỉ đường đi bộ ở Seoul được không?', a: 'Không! Google Maps không chỉ đường đi bộ tại Hàn Quốc. Hãy cài sẵn Naver Map hoặc KakaoMap (có tiếng Anh).' },
        { q: 'Chi phí một buổi chiều đi cafe + ăn tối ở Seoul khoảng bao nhiêu?', a: 'Khoảng ₩35,000–₩55,000/người (650k–1 triệu VNĐ) gồm cafe bánh, bữa tối và chụp photobooth.' },
        { q: 'Myeongdong có còn nên đi không?', a: 'Myeongdong rất tiện đổi tiền tỷ giá tốt và mua quà tập trung, còn muốn trải nghiệm đúng gu giới trẻ Hàn hãy đi Seongsu & Yeonnam.' },
      ],
    },
    'korean-couple-date-courses': {
      seoTitle: '4 Lịch Trình Hẹn Hò Kiểu Hàn Tại Seoul (14:00–21:00) | FRUITS BASKET',
      seoDesc:
        '4 lịch trình đi bộ hẹn hò buổi chiều đến tối cho cặp đôi tại Seochon, Seongsu, Yeonnam và Hannam kèm máy tính chia ngân sách 2 người.',
      crumb: 'Lịch trình cặp đôi',
      kicker: 'LỊCH TRÌNH SEOUL · 14:00 ĐẾN 21:00',
      h1: '4 Lịch trình hẹn hò kiểu Hàn tại Seoul (Kèm bảng chia chi phí)',
      lead: 'Áp dụng ngay 4 cung đường dạo phố – cafe – ăn tối mượt nhất của các cặp đôi Seoul cùng công cụ tính chia tiền theo đầu người.',
      readTime: '4 phút đọc',
      tldr: [
        { lead: 'Cổ điển nhà Hanok:', body: 'Phố Seochon → Cafe Hanok → Tường đá Gyeongbokgung → Ăn tối Samcheong (~₩95,000/2 người).' },
        { lead: 'Trẻ trung sành điệu:', body: 'Rừng Seoul Forest → Pop-up Seongsu & chụp ảnh 4 ô → Wine bar (~₩120,000/2 người).' },
        { lead: 'Nghệ thuật sang trọng:', body: 'Bảo tàng Leeum (đặt vé trước) → Boutique Hannam → Ngắm đêm Namsan (~₩140,000/2 người).' },
      ],
      tableTitle: 'Tổng hợp 4 lịch trình hẹn hò Seoul (Tổng 2 người)',
      tableHeaders: ['Lịch trình', 'Ga tàu điện', 'Trình tự 14:00–21:00', 'Ước tính 2 người'],
      tableRows: [
        ['Seochon Hanok', 'Gyeongbokgung Cửa 2', 'Phòng tranh → Cafe Hanok → Tường đá → Bistro', '₩90,000–110,000'],
        ['Seongsu + Rừng', 'Seoul Forest Cửa 5', 'Dạo công viên → Pop-up → Ảnh 4 ô → Quán vang', '₩110,000–135,000'],
        ['Yeonnam + Mangwon', 'Hongik Univ. Cửa 3', 'Công viên → Tiệm bánh → Hoàng hôn → Nướng BBQ', '₩85,000–105,000'],
        ['Hannam Nghệ thuật', 'Hangangjin Cửa 1', 'Bảo tàng Leeum → Tiệm nước hoa → Ăn tối view', '₩130,000–160,000'],
      ],
      tipsTitle: '3 trải nghiệm hẹn hò chuẩn phim Hàn',
      tips: [
        { num: '01', tag: 'PHOTOBOOTH', title: 'Chụp ảnh tự động 4 ô Life4Cuts / Photoism (₩4,000–₩5,000)', body: 'Có đủ phụ kiện dễ thương và mã QR tải video timelapse về điện thoại ngay.' },
        { num: '02', tag: 'ĐẶT BÀN TRƯỚC', title: 'Đặt quán ăn tối nổi tiếng qua CatchTable Global trước 3 ngày', body: 'Các quán đẹp ở Seongsu và Hannam rất nhanh hết bàn cuối tuần; CatchTable Global hỗ trợ khách nước ngoài cực tiện.' },
        { num: '03', tag: 'DẠO ĐÊM MIỄN PHÍ', title: 'Ngắm toàn cảnh Seoul từ Tường thành công viên Naksan', body: 'Gần ga Hyehwa, miễn phí vé vào cửa, ánh đèn dịu và an toàn đến tận khuya.' },
      ],
      phrases: [
        { key: 'coupleSplit', meaning: 'Chúng tôi có thể chia hóa đơn thanh toán bằng 2 thẻ không?' },
        { key: 'cafeOrder', meaning: 'Cho tôi một ly Americano đá, uống tại quán nhé.' },
      ],
      faqs: [
        { q: 'Bảo tàng nghệ thuật Leeum có miễn phí không?', a: 'Khu trưng bày thường trực miễn phí, triển lãm đặc biệt có thu phí, nhưng cả hai đều cần đặt lịch trực tuyến trước.' },
        { q: 'Đi ăn nhà hàng ở Seoul có cần tiền tip không?', a: 'Không cần! Hàn Quốc không có văn hóa tiền tip, giá thực đơn đã gồm thuế.' },
        { q: 'Quán cafe và nhà hàng Seoul thường đóng cửa lúc mấy giờ?', a: 'Đa số cafe khu phố đóng lúc 21:00–22:00, nhà hàng nhận gọi món cuối khoảng 20:30–21:30.' },
      ],
    },
    'hangang-picnic-guide': {
      seoTitle: 'Cẩm Nang Picnic Sông Hàn 2026: Thuê Thảm, Mì Gói & 4 Công Viên | FRUITS BASKET',
      seoDesc:
        'So sánh 4 công viên sông Hàn đẹp nhất (Yeouido, Banpo, Ttukseom, Mangwon), giá thuê set picnic, cách nấu mì tự động và giờ phun nước cầu Banpo.',
      crumb: 'Picnic sông Hàn',
      kicker: 'SÔNG HÀN SEOUL · HOÀNG HÔN & MÌ TỰ ĐỘNG',
      h1: 'Cẩm nang Picnic sông Hàn: Thuê thảm, Mì gói & So sánh 4 công viên',
      lead: 'Chọn đúng công viên hợp gu, thuê set picnic ₩10,000 ngay cửa ga tàu và tự tay nấu tô mì sông Hàn nóng hổi ngắm hoàng hôn.',
      readTime: '4 phút đọc',
      tldr: [
        { lead: '4 công viên đáng đi nhất:', body: 'Yeouido (sôi động, view cao ốc), Banpo (cầu phun nước cầu vồng), Ttukseom (sát Seongsu), Mangwon (yên tĩnh ngắm hoàng hôn).' },
        { lead: 'Giá thuê set picnic:', body: '₩10,000–₩15,000 cho 4 tiếng (thảm + bàn gấp + chăn mỏng) ngay ngoài cửa ra tàu điện.' },
        { lead: 'Máy nấu mì sông Hàn:', body: 'Mua mì bát giấy bạc tại CU/GS25 ven sông (₩3,500–₩4,500), đặt lên bếp từ ngoài trời bấm nút 3 phút là chín.' },
      ],
      tableTitle: 'So sánh 4 công viên ven sông Hàn Seoul',
      tableHeaders: ['Công viên', 'Ga tàu điện', 'Điểm nổi bật', 'Mức độ đông'],
      tableRows: [
        ['Yeouido Hangang', 'Yeouinaru Cửa 2 & 3', 'Khu giao đồ ăn 1–3, skyline, nhiều tiệm thuê đồ', 'Cao (sôi động)'],
        ['Banpo Hangang', 'Express Bus Tml Cửa 8-1', 'Nhạc nước cầu Banpo (Tháng 4–10)', 'Đông buổi tối'],
        ['Ttukseom Hangang', 'Jayang Cửa 2', 'Cách Seongsu 10 phút, view tháp Lotte Tower', 'Trung bình'],
        ['Mangwon Hangang', 'Mangwon Cửa 1 (đi bộ 12p)', 'Hoàng hôn chill, mua đồ ăn từ chợ Mangwon', 'Thấp–Trung bình'],
      ],
      tipsTitle: '3 mẹo đi Picnic sông Hàn cực nhàn',
      tips: [
        { num: '01', tag: 'MUA GÀ RÁN DỄ', title: 'Không có app giao đồ ăn Hàn? Mua sẵn tại chợ Mangwon hoặc cửa ga', body: 'App giao hàng Hàn thường đòi số điện thoại nội địa; mua gà rán & kimbap từ chợ Mangwon hoặc quán ngoài cửa ga Yeouinaru tiện hơn nhiều.' },
        { num: '02', tag: 'GIỜ HOÀNG HÔN', title: 'Đến trước hoàng hôn 60–90 phút và mang áo khoác mỏng', body: 'Gió sông Hàn sau khi tắt nắng rất lạnh ngay cả mùa xuân thu; nhớ thuê kèm chăn mỏng.' },
        { num: '03', tag: 'QUY ĐỊNH LỀU', title: 'Lều che nắng chỉ dựng đến 19:00 và phải mở 2 mặt', body: 'Sau 19:00 chỉ trải thảm picnic mở, bạn có thể ngồi ngắm đèn đêm thoải mái.' },
      ],
      phrases: [
        { key: 'hangangRent', meaning: 'Tôi muốn thuê bộ thảm picnic kèm chăn trong 4 tiếng.' },
        { key: 'hangangRamen', meaning: 'Cho tôi xin bát nấu mì sông Hàn và đũa kèm theo nhé.' },
      ],
      faqs: [
        { q: 'Cầu Banpo phun nước cầu vồng vào khung giờ nào?', a: 'Từ tháng 4 đến tháng 10, buổi tối thường phun 20 phút mỗi lượt lúc 19:30, 20:00, 20:30 và 21:00 (tạm ngưng nếu mưa lớn).' },
        { q: 'Một tô mì sông Hàn giá bao nhiêu?', a: 'Khoảng ₩3,500–₩4,500 gồm tô nấu chuyên dụng, thêm trứng hoặc phô mai +₩700–₩1,000.' },
        { q: 'Công viên sông Hàn có nhà vệ sinh công cộng không?', a: 'Có, nhà vệ sinh sạch sẽ miễn phí và khu phân loại rác cách nhau mỗi 200–300m.' },
      ],
    },
    'korean-head-spa-guide': {
      seoTitle: 'Cẩm Nang Head Spa 15 Bước Hàn Quốc (Giá 2026 & Cách Đặt) | FRUITS BASKET',
      seoDesc:
        'Bảng giá thực tế 2026 cho dịch vụ gội đầu dưỡng sinh & chăm sóc da đầu 15 bước tại Seoul (₩70,000–₩180,000) cùng mẹo đặt lịch trước.',
      crumb: 'Head Spa Hàn Quốc',
      kicker: 'CHĂM SÓC SỨC KHỎE SEOUL · DA ĐẦU',
      h1: 'Cẩm nang Head Spa 15 bước Hàn Quốc: Giá 2026 & Mẹo đặt lịch',
      lead: 'Tìm hiểu trọn vẹn 15 bước soi da đầu – xả thác nước, tránh bị đội giá du lịch và cách đặt salon uy tín tại Myeongdong, Gangnam hay Hongdae.',
      readTime: '4 phút đọc',
      tldr: [
        { lead: 'Mức giá hợp lý năm 2026:', body: 'Detox cơ bản 60 phút ₩70,000–₩110,000; gói 15 bước thác nước 90 phút ₩130,000–₩180,000.' },
        { lead: '15 bước gồm những gì:', body: 'Soi camera da đầu → chải tinh dầu → xông hơi & tẩy tế bào chết → xả thác nước tuần hoàn → massage cổ vai → soi lại & sấy tóc.' },
        { lead: 'Đặt trước 2–4 tuần:', body: 'Các salon hot có nhân viên nói tiếng Anh nhanh kín lịch, nên đặt qua Creatrip, Klook hoặc nhắn DM Instagram.' },
      ],
      tableTitle: 'Các gói Head Spa phổ biến tại Seoul (2026)',
      tableHeaders: ['Gói dịch vụ', 'Thời lượng', 'Giá chuẩn 2026', 'Bao gồm'],
      tableRows: [
        ['Express Scalp Scaling', '45–60 phút', '₩70,000–₩100,000', 'Soi da đầu, làm sạch sâu, xông hơi, sấy khô'],
        ['Signature 15-Step Spa', '75–90 phút', '₩120,000–₩160,000', 'Detox toàn diện, thác nước, tinh chất, massage cổ vai'],
        ['Private VIP Suite', '90–120 phút', '₩170,000–₩220,000', 'Phòng riêng, ủ dưỡng tóc chuyên sâu, tạo kiểu sấy'],
      ],
      tipsTitle: '3 kiểm tra nhanh trước khi đặt cọc',
      tips: [
        { num: '01', tag: 'KHÔNG DÙNG SÁP', title: 'Tránh bôi sáp vuốt tóc hoặc dầu gội khô sáng hôm đi làm', body: 'Giúp camera hiển vi đánh giá chính xác lượng dầu thừa và tình trạng da đầu thật.' },
        { num: '02', tag: 'HỎI SẤY TẠO KIỂU', title: 'Xác nhận gói có bao gồm sấy tạo kiểu hay chỉ sấy khô', body: 'Một số salon tính thêm ₩20,000–₩30,000 nếu bạn muốn sấy cụp/uốn nhẹ để đi ăn tối ngay sau đó.' },
        { num: '03', tag: 'THƯ GIÃN LÀM ĐẸP', title: 'Chọn salon niêm yết giá lẻ rõ ràng', body: 'Head Spa là dịch vụ chăm sóc làm đẹp thư giãn (không phải điều trị y tế); ưu tiên nơi không ép mua gói nhiều buổi.' },
      ],
      phrases: [
        { key: 'headSpa', meaning: 'Tôi đã đặt gói Head Spa 15 bước kèm soi da đầu. Da đầu tôi hơi nhạy cảm.' },
      ],
      faqs: [
        { q: 'Nên đặt lịch Head Spa ở Seoul trước bao lâu?', a: 'Salon nổi tiếng ở Myeongdong/Gangnam nên đặt trước 2–4 tuần; salon bản địa ở Hongdae/Seongsu thường đặt trước 3–5 ngày.' },
        { q: 'Tóc mới tẩy hoặc nhuộm có làm Head Spa được không?', a: 'Được, chỉ cần báo trước để chuyên viên dùng dầu gội axit amin dịu nhẹ giúp giữ màu tóc.' },
        { q: 'Nam giới hoặc cặp đôi có đi cùng nhau được không?', a: 'Hoàn toàn được! Khoảng 30–40% khách Hàn là nam và nhiều salon có phòng đôi riêng.' },
      ],
    },
  },
};
