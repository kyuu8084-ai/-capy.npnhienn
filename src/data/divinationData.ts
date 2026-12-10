export type PackageCategory = 'le' | 'tiet-kiem';

export interface DivinationPackage {
  id: string;
  category: PackageCategory;
  categoryLabel: string;
  name: string;
  subtitle?: string;
  price: number;
  originalPrice?: number;
  deliveryTime: string;
  pagesInfo: string;
  requiresBirthTime: boolean;
  description: string;
  outlineItems: string[];
  sampleSnippet: string;
}

export const PACKAGES: DivinationPackage[] = [
  {
    id: 'bds-ca-nhan-chu-de',
    category: 'le',
    categoryLabel: 'Gói câu lẻ · Bảng giá gốc',
    name: 'Bản đồ sao cá nhân (Natal Chart) theo chủ đề',
    subtitle: 'Năng lực · Điểm mạnh · Điểm yếu · Tình yêu · Sức hút · Sự nghiệp · Nghiệp quả',
    price: 50000,
    deliveryTime: '6–10 ngày',
    pagesInfo: 'Voice hoặc Đọc tin nhắn chi tiết',
    requiresBirthTime: true,
    description:
      'Xem sâu theo chủ đề bạn quan tâm trên Natal Chart: năng lực cốt lõi, điểm mạnh/điểm yếu, tình yêu, sức hút cá nhân, sự nghiệp và bài học nghiệp quả.',
    outlineItems: [
      'Phần 1: Tổng quan 3 trụ cột Sun · Moon · Rising & nguyên tố trội',
      'Phần 2: Năng lực bẩm sinh, điểm mạnh cần phát huy & điểm yếu cần cân bằng',
      'Phần 3: Sức hút tự nhiên (Venus/Pluto), chuyện tình yêu & mẫu người thu hút',
      'Phần 4: Định hướng sự nghiệp (Nhà 2 · 6 · 10) & bài học nghiệp quả cần gỡ',
    ],
    sampleSnippet:
      'Kim Tinh ở Nhà 5 kết hợp Cung Mọc Thiên Bình giúp bạn có sức hút dịu dàng tự nhiên, dễ được mọi người quý mến từ lần gặp đầu tiên.',
  },
  {
    id: 'bds-doi-synastry',
    category: 'le',
    categoryLabel: 'Gói câu lẻ · Bảng giá gốc',
    name: 'Bản đồ sao đôi (Synastry Chart)',
    subtitle: 'Cảm xúc hai người · Tiềm năng mối quan hệ · Lưu ý cần tránh khi yêu',
    price: 70000,
    deliveryTime: '6–10 ngày',
    pagesInfo: 'Voice hoặc Tin nhắn chuyên sâu',
    requiresBirthTime: true,
    description:
      'Đặt 2 bản đồ sao cạnh nhau để xem cảm xúc thật giữa hai người, mức độ hút nhau, tiềm năng đi đường dài và những điểm cần tránh để đỡ hiểu lầm.',
    outlineItems: [
      'Phần 1: Tương tác Mặt Trời – Mặt Trăng & cảm xúc hai người dành cho nhau',
      'Phần 2: Sức hút Kim Tinh – Hỏa Tinh & ngôn ngữ yêu thương của từng bạn',
      'Phần 3: Tiềm năng phát triển mối quan hệ trong dài hạn',
      'Phần 4: Các lưu ý cần tránh khi yêu để cả hai luôn thấy an toàn',
    ],
    sampleSnippet:
      'Mặt Trăng của bạn tạo góc tam hợp với Mặt Trời của người ấy mang lại cảm giác bình yên hiếm có; chỉ cần tránh im lặng quá lâu khi bất đồng.',
  },
  {
    id: 'bds-doi-composite',
    category: 'le',
    categoryLabel: 'Gói câu lẻ · Bảng giá gốc',
    name: 'Bản đồ sao đôi (Composite Chart)',
    subtitle: 'Một loại khác của bản đồ sao đôi · Năng lượng chung của mối quan hệ',
    price: 70000,
    deliveryTime: '6–10 ngày',
    pagesInfo: 'Voice hoặc Tin nhắn chuyên sâu',
    requiresBirthTime: true,
    description:
      'Nếu Synastry xem cách hai bạn tác động lên nhau, thì Composite là bản đồ sao riêng của chính mối quan hệ: hai bạn khi ở cạnh nhau sẽ trở thành một cặp đôi như thế nào.',
    outlineItems: [
      'Phần 1: Mặt Trời & Cung Mọc Composite — màu sắc chung của hai bạn trong mắt mọi người',
      'Phần 2: Mặt Trăng & Kim Tinh Composite — cách mối quan hệ nuôi dưỡng cảm xúc',
      'Phần 3: Mục đích chung, thử thách lớn nhất & bài học trưởng thành cùng nhau',
      'Phần 4: Lời khuyên giữ lửa và đồng hành bền vững',
    ],
    sampleSnippet:
      'Với Mặt Trời Composite nằm ở Nhà 7, hai bạn có xu hướng coi trọng sự gắn kết công khai và cùng nhau xây dựng mục tiêu dài lâu.',
  },
  {
    id: 'chi-tiet-than-so-hoc',
    category: 'le',
    categoryLabel: 'Gói câu lẻ · Bảng giá gốc',
    name: 'Chi tiết thần số học',
    subtitle: 'Không cần giờ sinh · Phân tích đầy đủ bộ chỉ số & chu kỳ',
    price: 50000,
    deliveryTime: '5–8 ngày',
    pagesInfo: 'Voice hoặc Tin nhắn trọn bộ',
    requiresBirthTime: false,
    description:
      'Luận giải trọn bộ chỉ số Đường Đời, Sứ Mệnh, Linh Hồn, Nhân Cách, Biểu đồ Ngày Sinh 3×3, các mũi tên tính cách và 4 Đỉnh cao cuộc đời.',
    outlineItems: [
      'Phần 1: Tổng hợp 6 chỉ số cốt lõi & thông điệp Con số Đường Đời',
      'Phần 2: Biểu đồ Ngày Sinh Pythagore, mũi tên mạnh & cách bù số thiếu',
      'Phần 3: Giải mã tên gọi (Sứ Mệnh · Linh Hồn · Nhân Cách)',
      'Phần 4: 4 Đỉnh cao cuộc đời theo mốc tuổi & Năm Cá Nhân 2026',
    ],
    sampleSnippet:
      'Trục 1–5–9 đầy đủ giúp bạn rất bền bỉ khi đã quyết tâm, chỉ cần nhớ dành thời gian nghỉ ngơi để không tự tạo áp lực.',
  },
  {
    id: 'tong-quan-than-so-hoc',
    category: 'le',
    categoryLabel: 'Gói câu lẻ · Bảng giá gốc',
    name: 'Tổng quan thần số học',
    subtitle: 'Gọn nhẹ · Nhanh chóng · Không cần giờ sinh',
    price: 20000,
    deliveryTime: '2–4 ngày',
    pagesInfo: 'Voice / Tin nhắn tóm tắt gọn',
    requiresBirthTime: false,
    description:
      'Phiên bản cô đọng dễ đọc nhất để nắm nhanh Con số chủ đạo, tính cách nổi bật, điểm mạnh nghề nghiệp và xu hướng năm 2026.',
    outlineItems: [
      'Phần 1: Con số Đường Đời & từ khóa tính cách nổi bật',
      'Phần 2: Xu hướng tình cảm & công việc hợp năng lượng nhất',
      'Phần 3: Dự báo nhanh Năm Cá Nhân 2026 & lời khuyên ngắn',
    ],
    sampleSnippet:
      'Số Đường Đời 6 mang năng lượng ấm áp, chu đáo và có gu thẩm mỹ tinh tế — rất hợp các công việc chăm sóc hoặc sáng tạo.',
  },
  {
    id: 'combo-tiet-kiem',
    category: 'tiet-kiem',
    categoryLabel: 'Gói tiết kiệm · Best seller',
    name: 'Combo 1 BĐS Cá nhân + 1 Chi tiết Thần số học',
    subtitle: 'Tiết kiệm ngay 10.000đ so với đặt lẻ (100k → 90k)',
    price: 90000,
    originalPrice: 100000,
    deliveryTime: '6–10 ngày',
    pagesInfo: 'Voice hoặc Tin nhắn 2 bộ môn',
    requiresBirthTime: true,
    description:
      'Gói tiết kiệm được đặt nhiều nhất: kết hợp trọn vẹn Bản đồ sao cá nhân theo chủ đề (50k) và Chi tiết Thần số học (50k) để đối chiếu đa góc nhìn.',
    outlineItems: [
      'Phần 1: Toàn bộ Bản đồ sao cá nhân (Natal Chart) theo chủ đề bạn chọn',
      'Phần 2: Toàn bộ Chi tiết Thần số học + Biểu đồ ngày sinh + 4 Đỉnh cao',
      'Phần 3: Tổng kết giao điểm giữa Chiêm tinh & Thần số học của riêng bạn',
    ],
    sampleSnippet:
      'Khi Mặt Trăng Cự Giải đi cùng Đường Đời 2, cả hai hệ thống đều nhấn mạnh trực giác cực nhạy và trái tim giàu thấu cảm của bạn.',
  },
];

export interface TarotCard {
  id: number;
  roman: string;
  name: string;
  viName: string;
  keyword: string;
  motif: 'sun' | 'moon' | 'star' | 'heart' | 'compass' | 'lantern';
  upright: {
    love: string;
    career: string;
    healing: string;
  };
  reversed: {
    love: string;
    career: string;
    healing: string;
  };
  suggestedQuestion: string;
}

export const TAROT_DECK: TarotCard[] = [
  {
    id: 0,
    roman: '0',
    name: 'The Fool',
    viName: 'Chàng Khờ — Khởi Đầu Mới',
    keyword: 'Vô tư · Bước ngoặt · Dám thử',
    motif: 'compass',
    upright: {
      love: 'Một rung động nhẹ nhàng hoặc cơ hội làm mới tình cảm đang gõ cửa. Hãy cởi mở đón nhận mà không mang quá nhiều định kiến cũ.',
      career: 'Thời điểm tuyệt vời để thử hướng đi mới, nhận dự án lạ hoặc học thêm kỹ năng chưa từng chạm tới.',
      healing: 'Cho phép bản thân được sai và bắt đầu lại với tâm thế nhẹ nhõm như trang giấy trắng.',
    },
    reversed: {
      love: 'Bạn hoặc đối phương đang hơi vội vàng hoặc sợ ràng buộc nên chưa dám bước tới thật lòng.',
      career: 'Cần kiểm tra kỹ chi tiết hợp đồng và kế hoạch trước khi quyết định nhảy việc hoặc đầu tư.',
      healing: 'Đừng quá khắt khe với những bước đi chệch hướng trước đây, mọi trải nghiệm đều có lý do.',
    },
    suggestedQuestion: 'Lựa chọn mới sắp tới của mình có mang lại kết quả tốt trong 3 tháng nữa không?',
  },
  {
    id: 1,
    roman: 'I',
    name: 'The Magician',
    viName: 'Nhà Ảo Thuật — Chủ Động Kiến Tạo',
    keyword: 'Tự tin · Tài năng · Hành động',
    motif: 'star',
    upright: {
      love: 'Sức hút cá nhân của bạn đang rất cao. Một tin nhắn chủ động hoặc buổi hẹn nhỏ có thể xoay chuyển cục diện.',
      career: 'Bạn đã có đủ công cụ và năng lực trong tay; điều duy nhất cần làm là bắt tay thực hiện ngay.',
      healing: 'Tin vào khả năng tự chữa lành và quyền tự quyết cuộc sống của chính mình.',
    },
    reversed: {
      love: 'Cẩn thận sự thiếu rõ ràng hoặc lời nói ngọt ngào nhưng chưa đi kèm hành động thực tế.',
      career: 'Năng lượng đang bị phân tán vào quá nhiều việc cùng lúc; hãy gom lại 1 mục tiêu chính.',
      healing: 'Đừng tự nghi ngờ bản thân chỉ vì một vài lời nhận xét thiếu xây dựng từ bên ngoài.',
    },
    suggestedQuestion: 'Mình nên chủ động làm gì trong tuần này để xoay chuyển tình thế hiện tại?',
  },
  {
    id: 2,
    roman: 'II',
    name: 'The High Priestess',
    viName: 'Nữ Tu Tối Cao — Trực Giác Sâu',
    keyword: 'Trực giác · Lắng nghe · Bí mật',
    motif: 'moon',
    upright: {
      love: 'Đừng vội hỏi hoặc ép đối phương trả lời ngay. Quan sát hành động âm thầm sẽ cho bạn đáp án chính xác nhất.',
      career: 'Giữ kín kế hoạch của bạn thêm một thời gian trước khi công bố rộng rãi.',
      healing: 'Dành 15 phút yên tĩnh mỗi tối không điện thoại để nghe lại tiếng nói thật bên trong.',
    },
    reversed: {
      love: 'Bạn đang phớt lờ linh cảm của chính mình hoặc giữ quá nhiều tâm sự khiến khoảng cách lớn dần.',
      career: 'Có thông tin quan trọng chưa được tiết lộ hết; hãy tìm hiểu thêm trước khi đồng ý.',
      healing: 'Đừng kìm nén cảm xúc quá lâu; viết nhật ký hoặc tâm sự với người tin cậy sẽ nhẹ lòng hơn.',
    },
    suggestedQuestion: 'Người ấy đang thực sự nghĩ gì về mình nhưng chưa nói ra?',
  },
  {
    id: 3,
    roman: 'III',
    name: 'The Empress',
    viName: 'Nữ Hoàng — Trù Phú & Nuôi Dưỡng',
    keyword: 'Ấm áp · Yêu thương · Sinh sôi',
    motif: 'heart',
    upright: {
      love: 'Năng lượng ngọt ngào, được quan tâm và chăm sóc. Mối quan hệ có xu hướng phát triển ấm áp, bền vững.',
      career: 'Ý tưởng sáng tạo đơm hoa kết trái, tài chính có dấu hiệu rủng rỉnh từ công việc yêu thích.',
      healing: 'Chăm sóc cơ thể, ngủ đủ giấc, ăn món ngon và chiều chuộng bản thân nhiều hơn.',
    },
    reversed: {
      love: 'Bạn đang cho đi và lo lắng cho người khác quá nhiều mà quên chăm sóc cảm xúc của chính mình.',
      career: 'Cảm hứng sáng tạo hơi chững lại do mệt mỏi; hãy tạm nghỉ một nhịp để nạp lại năng lượng.',
      healing: 'Học cách nói "không" nhẹ nhàng với những yêu cầu làm bạn cạn sức.',
    },
    suggestedQuestion: 'Từ giờ đến cuối năm, vận trình tình cảm và tài lộc của mình khởi sắc ở điểm nào?',
  },
  {
    id: 6,
    roman: 'VI',
    name: 'The Lovers',
    viName: 'Tình Nhân — Sự Lựa Chọn Từ Trái Tim',
    keyword: 'Kết nối · Đồng điệu · Lựa chọn',
    motif: 'heart',
    upright: {
      love: 'Sự thu hút hai chiều rõ rệt và cảm giác thấu hiểu sâu sắc. Nếu đang tìm hiểu, khả năng tiến xa rất sáng.',
      career: 'Cơ hội hợp tác ăn ý hoặc chọn công việc thực sự đúng với giá trị bạn theo đuổi.',
      healing: 'Hòa giải với chính những phần mâu thuẫn bên trong mình.',
    },
    reversed: {
      love: 'Đang có sự do dự giữa hai lựa chọn hoặc lệch nhịp giá trị sống cần ngồi lại trao đổi thẳng thắn.',
      career: 'Thiếu đồng thuận với đồng đội hoặc đang làm công việc trái với sở thích thật.',
      healing: 'Đừng chọn sự an toàn tạm thời nếu điều đó làm trái tim bạn thấy chật chội.',
    },
    suggestedQuestion: 'Mối quan hệ giữa mình và người ấy có cơ hội phát triển nghiêm túc trong 6 tháng tới không?',
  },
  {
    id: 7,
    roman: 'VII',
    name: 'The Chariot',
    viName: 'Cỗ Xe — Tiến Bước Mạnh Mẽ',
    keyword: 'Bứt phá · Ý chí · Chinh phục',
    motif: 'compass',
    upright: {
      love: 'Một bước tiến rõ ràng sau thời gian chờ đợi; có thể là chuyến đi chung hoặc lời xác định mối quan hệ.',
      career: 'Tiến độ tăng tốc vượt bậc, thi cử hoặc phỏng vấn rất có lợi thế nếu bạn giữ vững kỷ luật.',
      healing: 'Biến những trăn trở cũ thành động lực để bước sang chương mới.',
    },
    reversed: {
      love: 'Cả hai đang kéo về hai hướng khác nhau vì cái tôi cao; cần chậm lại một nhịp.',
      career: 'Chạy quá nhanh dễ mất lái; rà soát lại ưu tiên thay vì ôm đồm.',
      healing: 'Nghỉ ngơi giữa chặng đường không phải là bỏ cuộc.',
    },
    suggestedQuestion: 'Dự định công việc hoặc thi cử sắp tới của mình có thuận lợi không?',
  },
  {
    id: 9,
    roman: 'IX',
    name: 'The Hermit',
    viName: 'Ẩn Sĩ — Ánh Đèn Nội Tâm',
    keyword: 'Tĩnh lặng · Chiêm nghiệm · Khôn ngoan',
    motif: 'lantern',
    upright: {
      love: 'Giai đoạn cần không gian riêng để hiểu rõ mình thực sự muốn một người như thế nào.',
      career: 'Làm việc độc lập, nghiên cứu sâu hoặc chuẩn bị nền tảng kỹ càng sẽ mang lại kết quả xuất sắc.',
      healing: 'Sự cô đơn lúc này là khoảng lặng quý giá giúp bạn hồi phục và sáng suốt hơn.',
    },
    reversed: {
      love: 'Thu mình quá lâu khiến bạn bỏ lỡ người đang thật lòng muốn bước vào cuộc sống của bạn.',
      career: 'Đừng tự gánh hết mọi thứ một mình; hãy hỏi ý kiến người có kinh nghiệm.',
      healing: 'Mở cửa đón ánh nắng và trò chuyện với một người bạn thân nhé.',
    },
    suggestedQuestion: 'Khoảng lặng hiện tại của hai đứa là tạm thời hay dấu hiệu cần buông nhẹ?',
  },
  {
    id: 10,
    roman: 'X',
    name: 'Wheel of Fortune',
    viName: 'Bánh Xe Số Phận — Vòng Xoay May Mắn',
    keyword: 'Bước ngoặt · Thời cơ · Thay đổi',
    motif: 'compass',
    upright: {
      love: 'Một cuộc gặp gỡ tình cờ hoặc sự xoay chuyển bất ngờ đưa tình cảm sang trang mới tích cực.',
      career: 'Vận may bất ngờ ghé thăm, thời cơ đổi chiều thuận lợi hơn dự kiến.',
      healing: 'Tin rằng giai đoạn khó khăn nhất đang xoay qua và chu kỳ nhẹ nhàng hơn đang tới.',
    },
    reversed: {
      love: 'Một vòng lặp quen thuộc đang tái diễn; hãy đổi cách phản ứng để không đi lại vết xe cũ.',
      career: 'Có chút trì hoãn ngoài kế hoạch; giữ tâm thế linh hoạt sẽ giúp bạn không bị động.',
      healing: 'Chấp nhận những điều ngoài tầm kiểm soát để giữ bình yên cho tâm trí.',
    },
    suggestedQuestion: 'Tháng nào sắp tới sẽ là bước ngoặt may mắn nhất của mình?',
  },
  {
    id: 17,
    roman: 'XVII',
    name: 'The Star',
    viName: 'Ngôi Sao — Hy Vọng & Chữa Lành',
    keyword: 'Hy vọng · Trong trẻo · Bình yên',
    motif: 'star',
    upright: {
      love: 'Cảm giác nhẹ nhõm, chân thành và được trân trọng. Người phù hợp mang lại sự bình yên như bầu trời đêm sáng.',
      career: 'Con đường dài hạn dần sáng rõ; những nỗ lực thầm lặng bắt đầu được ghi nhận.',
      healing: 'Vết thương cũ đang lành dần. Bạn đang ở đúng nhịp điệu của riêng mình.',
    },
    reversed: {
      love: 'Đang hơi mất niềm tin vào chuyện tình cảm vì mệt mỏi kéo dài.',
      career: 'Cần đặt mục tiêu thực tế và chia nhỏ từng bước để không nản lòng.',
      healing: 'Hãy tử tế với chính mình như cách bạn luôn tử tế với người khác.',
    },
    suggestedQuestion: 'Bao lâu nữa mình sẽ gặp được người mang lại cảm giác bình yên đúng nghĩa?',
  },
  {
    id: 18,
    roman: 'XVIII',
    name: 'The Moon',
    viName: 'Mặt Trăng — Giấc Mơ & Ẩn Ý',
    keyword: 'Mơ hồ · Cảm xúc · Khám phá',
    motif: 'moon',
    upright: {
      love: 'Cảm xúc dâng cao nhưng vẫn còn vài điểm chưa nói rõ hết; tránh tự suy diễn theo hướng tiêu cực.',
      career: 'Rất hợp với lĩnh vực nghệ thuật, viết lách, tâm lý, nhưng các con số tài chính cần kiểm tra kỹ.',
      healing: 'Chú ý đến giấc mơ và những cảm xúc bất chợt — chúng đang nhắc bạn điều cần buông bỏ.',
    },
    reversed: {
      love: 'Màn sương hiểu lầm dần tan biến, sự thật hoặc tâm ý thật của đối phương sắp lộ rõ.',
      career: 'Những vướng mắc mập mờ trong công việc sắp được giải quyết dứt điểm.',
      healing: 'Nỗi lo âu vô hình bắt đầu dịu xuống khi bạn đối diện thẳng với nó.',
    },
    suggestedQuestion: 'Điều gì đang bị che khuất trong tình huống hiện tại mà mình cần biết?',
  },
  {
    id: 19,
    roman: 'XIX',
    name: 'The Sun',
    viName: 'Mặt Trời — Rực Rỡ & Viên Mãn',
    keyword: 'Niềm vui · Minh bạch · Thành công',
    motif: 'sun',
    upright: {
      love: 'Tình cảm ấm áp, rõ ràng, công khai và đầy tiếng cười. Rất đẹp cho các mối quan hệ lâu dài.',
      career: 'Thành tựu rực rỡ, tin vui tài chính hoặc được mọi người công nhận năng lực.',
      healing: 'Nguồn năng lượng tươi sáng tràn đầy; hãy chia sẻ niềm vui này ra xung quanh.',
    },
    reversed: {
      love: 'Vẫn có tình cảm nhưng đôi bên hơi bận rộn nên thiếu thời gian vui vẻ cùng nhau.',
      career: 'Thành công đến chậm hơn một chút so với kỳ vọng nhưng vẫn đang đi đúng hướng.',
      healing: 'Đừng quên ăn mừng cả những tiến bộ nhỏ bé hàng ngày.',
    },
    suggestedQuestion: 'Tin vui lớn nhất sắp đến với mình trong 2 tháng tới là gì?',
  },
];

export interface NumerologyDetail {
  number: number;
  title: string;
  keywords: string;
  corePersonality: string;
  loveStyle: string;
  careerPath: string;
  advice2026: string;
}

export const NUMEROLOGY_MEANINGS: Record<number, NumerologyDetail> = {
  1: {
    number: 1,
    title: 'Người Tiên Phong Độc Lập',
    keywords: 'Bản lĩnh · Sáng tạo · Dẫn đầu',
    corePersonality:
      'Bạn mang khí chất tự chủ, thích tự mình mở lối đi riêng và có tinh thần trách nhiệm cao. Bên ngoài trông mạnh mẽ nhưng bên trong lại rất trân trọng sự công nhận tinh tế.',
    loveStyle:
      'Yêu chân thành, bảo vệ người thương nhưng cần một người tôn trọng không gian độc lập của bạn.',
    careerPath: 'Hợp vai trò quản lý, khởi nghiệp, thiết kế sáng tạo, chuyên gia độc lập.',
    advice2026: 'Dám đưa ý tưởng ấp ủ ra ánh sáng, nhưng nhớ lắng nghe góp ý từ người đồng hành.',
  },
  2: {
    number: 2,
    title: 'Sứ Giả Dịu Dàng & Trực Giác',
    keywords: 'Thấu cảm · Hòa hợp · Tinh tế',
    corePersonality:
      'Bạn là người lắng nghe tuyệt vời, nhạy bén với cảm xúc người khác và luôn muốn giữ bầu không khí êm ấm. Trực giác của bạn thường đúng đến bất ngờ.',
    loveStyle:
      'Ngọt ngào, chu đáo và chung thủy; cần học cách nói ra mong muốn thay vì im lặng chịu đựng.',
    careerPath: 'Hợp tư vấn, tâm lý, nhân sự, chăm sóc khách hàng, nghệ thuật, chiêm tinh.',
    advice2026: 'Đặt ranh giới dịu dàng cho bản thân để không bị kiệt sức vì chiều lòng người khác.',
  },
  3: {
    number: 3,
    title: 'Ngôi Sao Sáng Tạo & Giao Tiếp',
    keywords: 'Hài hước · Ngôn từ · Truyền cảm hứng',
    corePersonality:
      'Bạn mang lại tiếng cười và năng lượng tươi mới cho mọi cuộc trò chuyện. Đầu óc nhanh nhạy, giàu trí tưởng tượng và có duyên với truyền thông.',
    loveStyle:
      'Thích một tình yêu vừa là người yêu vừa là bạn thân, nhiều chia sẻ và những buổi hẹn thú vị.',
    careerPath: 'Hợp sáng tạo nội dung, marketing, giảng dạy, diễn xuất, kinh doanh online.',
    advice2026: 'Chọn 1–2 dự án tâm đắc nhất để đi tới đích thay vì ôm đồm nhiều ý tưởng cùng lúc.',
  },
  4: {
    number: 4,
    title: 'Kiến Trúc Sư Vững Chãi',
    keywords: 'Kỷ luật · Đáng tin · Thực tế',
    corePersonality:
      'Bạn là chỗ dựa vững vàng cho gia đình và đồng nghiệp. Làm việc có quy trình, giữ chữ tín và thích xây dựng giá trị bền lâu từng viên gạch một.',
    loveStyle:
      'Không giỏi nói lời hoa mỹ nhưng chứng minh tình yêu bằng hành động nhất quán và sự an toàn.',
    careerPath: 'Hợp tài chính, vận hành, kỹ thuật, quản trị dự án, bất động sản.',
    advice2026: 'Thưởng cho bản thân những chuyến nghỉ ngắn và cởi mở hơn với cơ hội mới bất ngờ.',
  },
  5: {
    number: 5,
    title: 'Lữ Khách Tự Do & Linh Hoạt',
    keywords: 'Trải nghiệm · Thích nghi · Cuốn hút',
    corePersonality:
      'Bạn yêu sự mới mẻ, ghét gò bó và học rất nhanh qua trải nghiệm thực tế. Sự linh hoạt giúp bạn xoay xở tốt ngay cả khi hoàn cảnh thay đổi đột ngột.',
    loveStyle:
      'Thu hút tự nhiên, thích cùng người thương khám phá những điều mới thay vì lặp lại nhàm chán.',
    careerPath: 'Hợp du lịch, truyền thông, bán hàng, sự kiện, freelance đa lĩnh vực.',
    advice2026: 'Giữ một thói quen neo tâm trí mỗi ngày để tự do không biến thành xao nhãng.',
  },
  6: {
    number: 6,
    title: 'Trái Tim Ấm Áp & Trách Nhiệm',
    keywords: 'Chăm sóc · Thẩm mỹ · Gia đình',
    corePersonality:
      'Bạn có gu thẩm mỹ tinh tế, giàu lòng trắc ẩn và bản năng chăm lo cho những người xung quanh. Nơi nào có bạn, nơi đó trở nên ấm cúng hơn.',
    loveStyle:
      'Sâu sắc, hướng về sự gắn kết lâu dài; dễ thu hút những người cần được vỗ về.',
    careerPath: 'Hợp giáo dục, thiết kế, làm đẹp, ẩm thực, trị liệu, dịch vụ cộng đồng.',
    advice2026: 'Yêu thương bản thân ngang bằng với cách bạn chăm sóc người thân.',
  },
  7: {
    number: 7,
    title: 'Nhà Thông Thái Nội Tâm',
    keywords: 'Chiêm nghiệm · Phân tích · Tâm linh',
    corePersonality:
      'Bạn thích tìm hiểu bản chất sâu xa của sự việc, có thế giới nội tâm phong phú và khả năng tự học đáng nể. Bạn thường thu hút các chủ đề huyền học và tâm lý.',
    loveStyle:
      'Kỹ tính khi chọn người đồng hành, nhưng một khi đã tin tưởng thì cực kỳ sâu sắc.',
    careerPath: 'Hợp nghiên cứu, dữ liệu, viết lách, tâm linh, giảng dạy chuyên sâu.',
    advice2026: 'Tin vào trực giác kết hợp dữ kiện thực tế; đừng ngại chia sẻ tri thức của bạn ra ngoài.',
  },
  8: {
    number: 8,
    title: 'Bậc Thầy Thực Thi & Thịnh Vượng',
    keywords: 'Tham vọng · Tài chính · Điều phối',
    corePersonality:
      'Bạn có tầm nhìn lớn, khả năng nhìn ra giá trị kinh tế và sức bền vượt khó. Khi cân bằng tốt giữa vật chất và trái tim, bạn tạo ra ảnh hưởng rất lớn.',
    loveStyle:
      'Mạnh mẽ, hào phóng, cần sự tôn trọng lẫn nhau và cùng chí hướng phát triển.',
    careerPath: 'Hợp kinh doanh, đầu tư, quản lý cấp cao, thương hiệu cá nhân.',
    advice2026: 'Quản trị dòng tiền minh bạch và dành thời gian nghỉ ngơi cho sức khỏe thể chất.',
  },
  9: {
    number: 9,
    title: 'Linh Hồn Nhân Ái & Bao Dung',
    keywords: 'Lý tưởng · Cho đi · Chữa lành',
    corePersonality:
      'Bạn mang góc nhìn rộng mở, dễ đồng cảm với nhiều kiểu người và luôn mong muốn đóng góp điều tốt đẹp cho cộng đồng.',
    loveStyle:
      'Bao dung và lãng mạn; học cách buông nhẹ những chuyện cũ để đón bình yên mới.',
    careerPath: 'Hợp nghệ thuật, giáo dục, cộng đồng, tư vấn, chữa lành.',
    advice2026: 'Khép lại những điều không còn phù hợp một cách nhẹ nhàng để chuẩn bị chu kỳ mới.',
  },
  11: {
    number: 11,
    title: 'Số Chủ 11 — Kênh Dẫn Trực Giác',
    keywords: 'Nhạy cảm · Khai sáng · Truyền cảm hứng',
    corePersonality:
      'Bạn sở hữu trực giác bậc thầy và khả năng cảm nhận tinh tế gấp đôi số 2. Sự hiện diện của bạn thường giúp người khác thấy bình tĩnh và sáng lòng hơn.',
    loveStyle:
      'Tìm kiếm sự đồng điệu tâm hồn sâu sắc hơn là những điều hào nhoáng bên ngoài.',
    careerPath: 'Hợp chữa lành, tarot/chiêm tinh, nghệ thuật, huấn luyện tinh thần.',
    advice2026: 'Giữ nhịp sống cân bằng thực tế để năng lượng nhạy cảm trở thành sức mạnh.',
  },
  22: {
    number: 22,
    title: 'Số Chủ 22 — Kiến Tạo Vĩ Đại',
    keywords: 'Tầm nhìn · Thực tế · Xây dựng',
    corePersonality:
      'Bạn vừa có trực giác cao vừa có năng lực biến ước mơ lớn thành hệ thống cụ thể ngoài đời thực.',
    loveStyle:
      'Trân trọng người bạn đời chín chắn, cùng nhau xây dựng tương lai vững bền.',
    careerPath: 'Hợp sáng lập doanh nghiệp, kiến trúc, tổ chức hệ thống quy mô lớn.',
    advice2026: 'Đi từng bước chắc chắn, tránh tự tạo áp lực phải hoàn hảo ngay lập tức.',
  },
  33: {
    number: 33,
    title: 'Số Chủ 33 — Tình Yêu Vô Điều Kiện',
    keywords: 'Phụng sự · Chữa lành · Dẫn dắt dịu dàng',
    corePersonality:
      'Bạn mang năng lượng của người thầy ấm áp, lan tỏa sự tử tế và nâng đỡ tinh thần cho rất nhiều người quanh mình.',
    loveStyle:
      'Chân thành, sâu lắng và luôn muốn nuôi dưỡng hạnh phúc chung.',
    careerPath: 'Hợp giáo dục, nghệ thuật chữa lành, tư vấn tâm lý, cộng đồng.',
    advice2026: 'Nhớ giữ một khoảng trời nhỏ cho niềm vui riêng của chính bạn.',
  },
};

export const PERSONAL_YEAR_FORECAST: Record<number, string> = {
  1: 'Năm Khởi Đầu Mới: Phù hợp bắt đầu công việc, dự án cá nhân hoặc làm mới hình ảnh bản thân.',
  2: 'Năm Kết Nối & Kiên Nhẫn: Ưu tiên hợp tác, tình cảm và lắng nghe trực giác thay vì vội vã.',
  3: 'Năm Tỏa Sáng & Sáng Tạo: Thuận lợi học hỏi, giao lưu bạn bè, làm nội dung và mở rộng quan hệ.',
  4: 'Năm Xây Nền Tảng: Tập trung kỷ luật, sắp xếp tài chính, sức khỏe và kỹ năng chuyên môn.',
  5: 'Năm Chuyển Dịch Tự Do: Nhiều cơ hội di chuyển, đổi mới môi trường và trải nghiệm thú vị.',
  6: 'Năm Gia Đình & Trách Nhiệm: Tình cảm, nhà cửa và các mối quan hệ thân thiết được đặt lên hàng đầu.',
  7: 'Năm Chiêm Nghiệm Sâu: Rất hợp học chuyên sâu, chữa lành nội tâm và tìm hướng đi bền vững.',
  8: 'Năm Gặt Hái & Tài Chính: Năng lượng mạnh về tiền bạc, thăng tiến và khẳng định giá trị bản thân.',
  9: 'Năm Hoàn Tất & Buông Nhẹ: Thu dọn việc dang dở, khép lại điều cũ để sẵn sàng chu kỳ mới.',
};

export interface CapybaraFortune {
  id: number;
  title: string;
  signal: string;
  recommendedPackageId: string;
  recommendedPackageName: string;
  recommendedPrice: string;
  whyThisPackage: string;
  paidDeliverable: string;
  capyMood: string;
}

export const CAPYBARA_FORTUNES: CapybaraFortune[] = [
  {
    id: 1,
    title: 'Quẻ Gợi Ý 01 · Hiểu Sâu Bản Thân & Sức Hút',
    signal: 'Tín hiệu hướng về Bản đồ sao cá nhân',
    recommendedPackageId: 'bds-ca-nhan-chu-de',
    recommendedPackageName: 'Bản đồ sao cá nhân (Natal Chart) theo chủ đề',
    recommendedPrice: '50.000đ',
    whyThisPackage:
      'Phù hợp khi bạn muốn biết điểm mạnh, điểm yếu, sức hút tự nhiên, tình yêu, sự nghiệp và nghiệp quả cá nhân.',
    paidDeliverable:
      'Luận giải riêng bằng Voice hoặc Đọc tin nhắn theo chủ đề bạn chọn (trả 6–10 ngày hoặc gấp 24h).',
    capyMood: 'Capy lắc ra tín hiệu Bản đồ sao cá nhân 50k nè ♡',
  },
  {
    id: 2,
    title: 'Quẻ Gợi Ý 02 · Xem Độ Hợp & Cảm Xúc Hai Người',
    signal: 'Tín hiệu kết nối Cặp đôi · Synastry',
    recommendedPackageId: 'bds-doi-synastry',
    recommendedPackageName: 'Bản đồ sao đôi (Synastry Chart)',
    recommendedPrice: '70.000đ',
    whyThisPackage:
      'Dành riêng cho bạn đang tìm hiểu crush hoặc yêu nhau và muốn soi kỹ cảm xúc thật cùng lưu ý cần tránh.',
    paidDeliverable:
      'Phân tích tương tác 2 lá số chi tiết qua Voice hoặc Đọc tin nhắn (trả 6–10 ngày hoặc gấp 24h).',
    capyMood: 'Ống quẻ gọi tên gói Bản đồ sao đôi Synastry 70k nha!',
  },
  {
    id: 3,
    title: 'Quẻ Gợi Ý 03 · Năng Lượng Chung Của Mối Quan Hệ',
    signal: 'Tín hiệu Bản đồ sao đôi · Composite',
    recommendedPackageId: 'bds-doi-composite',
    recommendedPackageName: 'Bản đồ sao đôi (Composite Chart)',
    recommendedPrice: '70.000đ',
    whyThisPackage:
      'Xem bức tranh chung khi hai bạn ở bên nhau: mục đích đồng hành, cách nuôi dưỡng cảm xúc và bài học trưởng thành cùng nhau.',
    paidDeliverable:
      'Luận giải chuyên sâu bản đồ Composite qua Voice hoặc Đọc tin nhắn (trả 6–10 ngày hoặc gấp 24h).',
    capyMood: 'Capy lắc ra gói Composite 70k siêu sâu sắc cho cặp đôi nè!',
  },
  {
    id: 4,
    title: 'Quẻ Gợi Ý 04 · Chưa Nhớ Giờ Sinh Vẫn Xem Rất Chuẩn',
    signal: 'Tín hiệu Thần số học chuyên sâu',
    recommendedPackageId: 'chi-tiet-than-so-hoc',
    recommendedPackageName: 'Chi tiết thần số học',
    recommendedPrice: '50.000đ',
    whyThisPackage:
      'Không cần giờ sinh — xem trọn bộ chỉ số Đường Đời, Tên gọi, Biểu đồ 3×3 và 4 Đỉnh cao cuộc đời.',
    paidDeliverable:
      'Phân tích đầy đủ bộ số cá nhân và chu kỳ năm bằng Voice hoặc Đọc tin nhắn.',
    capyMood: 'Quên giờ sinh cũng không sao, đã có Chi tiết Thần số học 50k!',
  },
  {
    id: 5,
    title: 'Quẻ Gợi Ý 05 · Xem Gọn Nhẹ Giá Học Sinh Sinh Viên',
    signal: 'Tín hiệu Tổng quan Thần số học',
    recommendedPackageId: 'tong-quan-than-so-hoc',
    recommendedPackageName: 'Tổng quan thần số học',
    recommendedPrice: '20.000đ',
    whyThisPackage:
      'Chi phí nhẹ nhàng nhất để nắm nhanh Con số chủ đạo, thế mạnh cốt lõi và hướng đi phù hợp.',
    paidDeliverable: 'Trả kết quả tóm tắt cô đọng qua Voice hoặc Tin nhắn nhanh trong 2–4 ngày.',
    capyMood: 'Gói 20k siêu hạt dẻ cho học sinh sinh viên đây ạ ✿',
  },
  {
    id: 6,
    title: 'Quẻ Gợi Ý 06 · Combo Tiết Kiệm Best Seller',
    signal: 'Tín hiệu Kết hợp Chiêm tinh + Thần số học',
    recommendedPackageId: 'combo-tiet-kiem',
    recommendedPackageName: 'Combo 1 BĐS Cá nhân + 1 Chi tiết Thần số học',
    recommendedPrice: '90.000đ (giá gốc 100k)',
    whyThisPackage:
      'Tiết kiệm ngay 10.000đ để đối chiếu cả Bản đồ sao cá nhân lẫn Chi tiết Thần số học trong 1 lần đặt.',
    paidDeliverable:
      'Luận giải trọn vẹn cả hai bộ môn chi tiết nhất của @_capy.npnhien_ (Voice hoặc Đọc tin nhắn).',
    capyMood: 'Combo 90k tiết kiệm nhất tiệm đang vẫy gọi bạn nè ♡',
  },
];

export interface ServiceIdea {
  id: string;
  title: string;
  target: string;
  suggestedPrice: string;
  format: string;
  hook: string;
}

export const SERVICE_IDEAS: ServiceIdea[] = [
  {
    id: 'idea-crush',
    title: 'Gói "Crush Có Tín Hiệu Gì Với Mình?"',
    target: 'Gen Z đang tìm hiểu / mập mờ',
    suggestedPrice: '45.000đ – 55.000đ',
    format: 'Tarot 3 lá + chấm điểm hợp ngày sinh (Voice/Tin nhắn + ảnh bài thật)',
    hook: 'Đánh thẳng vào nỗi băn khoăn phổ biến nhất: họ đang ngại, đang thử lòng hay chỉ xem mình là bạn?',
  },
  {
    id: 'idea-birthday',
    title: 'Quà Sinh Nhật "Solar Return Tuổi Mới"',
    target: 'Khách mua tặng bạn thân / người yêu',
    suggestedPrice: '70.000đ – 90.000đ',
    format: 'Thiệp lời chúc pastel cá nhân hóa + Voice/Tin nhắn dự đoán 12 tháng tuổi mới',
    hook: 'Bán theo hình thức Gift Voucher có lời chúc riêng — tăng mạnh đơn dịp sinh nhật & lễ.',
  },
  {
    id: 'idea-career',
    title: 'Gói Định Hướng Nghề & Nhảy Việc',
    target: 'Sinh viên năm cuối & người đi làm 22–28 tuổi',
    suggestedPrice: '50.000đ',
    format: 'Chủ đề Sự nghiệp trên Natal Chart + Số Sứ Mệnh',
    hook: 'Giải quyết câu hỏi thực tế: mình hợp làm thuê ổn định, tự do sáng tạo hay kinh doanh riêng?',
  },
  {
    id: 'idea-signature',
    title: 'Xem Tên Gọi & Nghệ Danh / Tên Shop',
    target: 'Chủ shop online, creator, người sắp đặt tên thương hiệu',
    suggestedPrice: '50.000đ',
    format: 'Quy đổi chữ cái Pythagore so với Đường Đời + gợi ý 3 tên hợp mệnh',
    hook: 'Tệp khách rất sẵn sàng chi trả vì gắn trực tiếp với việc kinh doanh và tài lộc.',
  },
];

export interface SocialScript {
  id: string;
  platform: string;
  hook: string;
  body: string;
  cta: string;
}

export const SOCIAL_SCRIPTS: SocialScript[] = [
  {
    id: 'sc-1',
    platform: 'Instagram Reels / TikTok',
    hook: '“Phân biệt nhanh Synastry (70k) và Composite (70k) để cặp đôi chọn đúng gói không bị nhầm nè!”',
    body: 'Synastry xem hai bạn cảm nhận về nhau ra sao, còn Composite là bản đồ của chính mối quan hệ khi hai bạn ở bên nhau.',
    cta: '“Muốn xem gói nào thì ghé link bio hoặc nhắn thẳng IG @_capy.npnhien_ nha ♡”',
  },
  {
    id: 'sc-2',
    platform: 'TikTok Voice Dịu Dàng',
    hook: '“Trả bài cho một bạn khách đặt gói Dự đoán Solar Return 15k/câu bằng giọng đọc dịu dàng, dễ thương…”',
    body: 'Quay góc nhẹ nhàng cùng capybara hồng, gửi lời nhắn voice hoặc tin nhắn dịu dàng cho năm mới.',
    cta: '“Đặt gói từ 15k–50k siêu học sinh sinh viên luôn, nhắn IG @_capy.npnhien_ nhé ✿”',
  },
  {
    id: 'sc-3',
    platform: 'Threads / IG Carousel',
    hook: '“Tổng quan Thần số học chỉ 20k vs Chi tiết 50k khác nhau chỗ nào?”',
    body: 'So sánh trực quan trong 4 slide hồng pastel: gói 20k đọc nhanh trong 5 phút, gói 50k có cả biểu đồ 3×3 và 4 đỉnh cao cuộc đời.',
    cta: '“Chưa rõ giờ sinh cứ chọn Thần số học là chuẩn bài nhất ạ!”',
  },
  {
    id: 'sc-4',
    platform: 'Story Tương Tác IG',
    hook: '“Chưa biết đặt gói 20k, 50k hay Combo 90k? Lắc Capy chọn gói thử nè!”',
    body: 'Chụp màn hình phần Lắc Capy chọn gói trên web làm Story để khách biết rõ từng mức giá trước khi nhắn đặt lịch.',
    cta: '“Muốn hỏi riêng chuyện tình cảm hay công việc thì nhắn @_capy.npnhien_ 15k/câu nha!”',
  },
];

export interface QuestionCategory {
  id: string;
  label: string;
  questions: string[];
}

export const QUESTION_BANK: QuestionCategory[] = [
  {
    id: 'love-crush',
    label: 'Tình duyên & Crush',
    questions: [
      'Người ấy hiện tại có ấn tượng và cảm tình gì với mình không?',
      'Trong 3 tháng tới, mối quan hệ mập mờ này có tiến triển rõ ràng hơn không?',
      'Mình nên chủ động mở lời hay cứ giữ nhịp bình tĩnh như hiện tại?',
      'Khi nào mình có cơ hội gặp được người yêu mới phù hợp tần số?',
    ],
  },
  {
    id: 'ex-relationship',
    label: 'Người yêu cũ & Kết nối',
    questions: [
      'Người cũ còn suy nghĩ hoặc có ý định liên lạc lại với mình không?',
      'Nếu quay lại thì bài học cũ có lặp lại hay cả hai đã trưởng thành hơn?',
      'Điều còn vướng mắc lớn nhất giữa tụi mình là gì?',
    ],
  },
  {
    id: 'career-money',
    label: 'Công việc & Tài chính',
    questions: [
      'Từ giờ đến cuối năm mình có nên chuyển việc / đổi môi trường không?',
      'Hướng làm thêm hoặc kinh doanh nhỏ nào hợp với năng lượng của mình nhất?',
      'Vận tài chính 3–6 tháng tới có khoản thu bất ngờ hoặc tăng lương không?',
    ],
  },
  {
    id: 'study-self',
    label: 'Học tập & Bản thân',
    questions: [
      'Kỳ thi / chứng chỉ / hồ sơ sắp tới của mình có thuận lợi như mong muốn không?',
      'Nửa cuối năm nay có cơ hội đi xa, du học hoặc chuyển chỗ ở không?',
      'Thông điệp quan trọng nhất vũ trụ muốn gửi cho mình ngay lúc này là gì?',
    ],
  },
];
