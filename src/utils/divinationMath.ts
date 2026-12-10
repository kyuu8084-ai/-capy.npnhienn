import {
  NUMEROLOGY_MEANINGS,
  PERSONAL_YEAR_FORECAST,
  type NumerologyDetail,
} from '../data/divinationData';

export function formatVND(amount: number): string {
  return `${new Intl.NumberFormat('vi-VN').format(amount)}đ`;
}

export function parseVietnameseDate(input: string): {
  day: number;
  month: number;
  year: number;
} | null {
  const cleaned = input.trim().replace(/[-.]/g, '/');
  const match = cleaned.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!match) return null;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31 || year < 1920 || year > 2026) {
    return null;
  }

  const d = new Date(year, month - 1, day);
  if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) {
    return null;
  }

  return { day, month, year };
}

function sumDigits(n: number): number {
  return String(Math.abs(n))
    .split('')
    .reduce((acc, ch) => acc + Number(ch), 0);
}

export function reduceWithMasters(n: number): number {
  let current = n;
  while (current > 9 && current !== 11 && current !== 22 && current !== 33) {
    current = sumDigits(current);
  }
  return current;
}

export function reduceSingleDigit(n: number): number {
  let current = n;
  while (current > 9) {
    current = sumDigits(current);
  }
  return current;
}

export interface NumerologyReading {
  lifePath: number;
  personalYear: number;
  birthDayReduced: number;
  detail: NumerologyDetail;
  personalYearText: string;
  digitCounts: Record<number, number>;
  arrows: { title: string; type: 'strength' | 'growth'; note: string }[];
}

export function calculateNumerology(day: number, month: number, year: number): NumerologyReading {
  const daySum = reduceWithMasters(day);
  const monthSum = reduceWithMasters(month);
  const yearSum = reduceWithMasters(sumDigits(year));
  const lifePath = reduceWithMasters(daySum + monthSum + yearSum);

  // Personal Year for 2026
  const currentYearSum = sumDigits(2026); // 10 -> 1
  const personalYear = reduceSingleDigit(sumDigits(day) + sumDigits(month) + currentYearSum);
  const birthDayReduced = reduceWithMasters(day);

  const rawDigits = `${String(day).padStart(2, '0')}${String(month).padStart(2, '0')}${year}`;
  const digitCounts: Record<number, number> = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0,
    8: 0,
    9: 0,
  };

  for (const ch of rawDigits) {
    const num = Number(ch);
    if (num >= 1 && num <= 9) {
      digitCounts[num] += 1;
    }
  }

  const arrowChecks: {
    nums: [number, number, number];
    strengthTitle: string;
    strengthNote: string;
    emptyTitle: string;
    emptyNote: string;
  }[] = [
    {
      nums: [1, 5, 9],
      strengthTitle: 'Mũi tên Quyết tâm (1–5–9)',
      strengthNote: 'Có sự bền bỉ tự nhiên khi đã xác định được mục tiêu mình muốn theo đuổi.',
      emptyTitle: 'Trống trục 1–5–9 (Chậm nhịp)',
      emptyNote: 'Dễ trì hoãn khi thiếu cảm hứng; nên chia mục tiêu lớn thành việc nhỏ theo tuần.',
    },
    {
      nums: [3, 6, 9],
      strengthTitle: 'Mũi tên Trí tuệ (3–6–9)',
      strengthNote: 'Tư duy nhanh nhạy, trí nhớ tốt và giàu khả năng sáng tạo ngôn từ.',
      emptyTitle: 'Trống trục 3–6–9',
      emptyNote: 'Cần ghi chú ý tưởng kịp thời để tránh quên cảm hứng bất chợt.',
    },
    {
      nums: [2, 5, 8],
      strengthTitle: 'Mũi tên Cân bằng Cảm xúc (2–5–8)',
      strengthNote: 'Hiểu cảm xúc bản thân, tinh tế và dễ tạo sự dễ chịu cho người đối diện.',
      emptyTitle: 'Trống trục 2–5–8 (Nhạy cảm)',
      emptyNote: 'Dễ bị ảnh hưởng bởi không khí xung quanh; học cách bảo vệ năng lượng riêng.',
    },
    {
      nums: [1, 4, 7],
      strengthTitle: 'Mũi tên Thực tế (1–4–7)',
      strengthNote: 'Làm việc gọn gàng, thực tế và đáng tin cậy trong cam kết.',
      emptyTitle: 'Trống trục 1–4–7',
      emptyNote: 'Thích bay bổng hơn là quy trình cứng; nên có người đồng hành hoặc checklist.',
    },
    {
      nums: [3, 5, 7],
      strengthTitle: 'Mũi tên Tâm linh & Trực giác (3–5–7)',
      strengthNote: 'Có duyên tự nhiên với chiêm tinh, tarot và lắng nghe trực giác.',
      emptyTitle: 'Trống trục 3–5–7',
      emptyNote: 'Thích sự kiểm chứng rõ ràng trước khi tin vào những tín hiệu vô hình.',
    },
  ];

  const arrows: { title: string; type: 'strength' | 'growth'; note: string }[] = [];
  for (const check of arrowChecks) {
    const [a, b, c] = check.nums;
    if (digitCounts[a] > 0 && digitCounts[b] > 0 && digitCounts[c] > 0) {
      arrows.push({ title: check.strengthTitle, type: 'strength', note: check.strengthNote });
    } else if (digitCounts[a] === 0 && digitCounts[b] === 0 && digitCounts[c] === 0) {
      arrows.push({ title: check.emptyTitle, type: 'growth', note: check.emptyNote });
    }
  }

  return {
    lifePath,
    personalYear,
    birthDayReduced,
    detail: NUMEROLOGY_MEANINGS[lifePath] || NUMEROLOGY_MEANINGS[reduceSingleDigit(lifePath)],
    personalYearText: PERSONAL_YEAR_FORECAST[personalYear],
    digitCounts,
    arrows,
  };
}

export interface CoupleCompatibilityResult {
  lifePathA: number;
  lifePathB: number;
  harmonyScore: number;
  archetype: string;
  strengths: string;
  watchOut: string;
  suggestion: string;
}

export function calculateCoupleCompatibility(
  dateA: { day: number; month: number; year: number },
  dateB: { day: number; month: number; year: number }
): CoupleCompatibilityResult {
  const numA = calculateNumerology(dateA.day, dateA.month, dateA.year).lifePath;
  const numB = calculateNumerology(dateB.day, dateB.month, dateB.year).lifePath;

  const sA = reduceSingleDigit(numA);
  const sB = reduceSingleDigit(numB);

  const naturalPairs = [
    [1, 3],
    [1, 5],
    [2, 6],
    [2, 9],
    [3, 5],
    [3, 9],
    [4, 8],
    [6, 9],
    [7, 9],
  ];

  const isExactSame = sA === sB;
  const isNaturalPair = naturalPairs.some(
    ([x, y]) => (x === sA && y === sB) || (x === sB && y === sA)
  );
  const diff = Math.abs(sA - sB);

  let harmonyScore = 76;
  let archetype = 'Cặp đôi Bổ Trợ & Học Hỏi';
  let strengths =
    'Hai bạn có những góc nhìn khác nhau giúp mở rộng thế giới của nhau; người này bù vào phần người kia còn thiếu.';
  let watchOut =
    'Đôi khi khác nhịp xử lý vấn đề khiến một người thấy hơi vội còn người kia muốn suy nghĩ thêm.';

  if (isNaturalPair) {
    harmonyScore = 91;
    archetype = 'Cặp đôi Cộng Hưởng Tự Nhiên';
    strengths =
      'Tần số giao tiếp và cảm xúc bắt nhịp khá nhanh, dễ tạo cảm giác an tâm và vui vẻ khi ở cạnh nhau.';
    watchOut =
      'Vì hợp nhau nên đôi lúc dễ kỳ vọng đối phương tự hiểu ý mình mà quên nói rõ thành lời.';
  } else if (isExactSame) {
    harmonyScore = 84;
    archetype = 'Cặp đôi Tấm Gương Đồng Điệu';
    strengths =
      'Rất dễ thấu hiểu tâm lý của nhau vì cùng chia sẻ tần số Đường Đời tương đồng.';
    watchOut =
      'Cả hai dễ cùng có chung một điểm cố chấp nhỏ — cần một người chủ động nhường một bước khi tranh luận.';
  } else if (diff === 1 || diff === 2) {
    harmonyScore = 82;
    archetype = 'Cặp đôi Nhẹ Nhàng & Gần Gũi';
    strengths =
      'Có nhiều điểm chung trong nhịp sống hàng ngày, dễ trở thành vừa là người yêu vừa là bạn đồng hành.';
    watchOut =
      'Nên tạo thêm những buổi hẹn mới mẻ để giữ cảm xúc tươi mới thay vì lặp lại thói quen cũ.';
  }

  return {
    lifePathA: numA,
    lifePathB: numB,
    harmonyScore,
    archetype,
    strengths,
    watchOut,
    suggestion:
      'Để xem chi tiết cảm xúc từng người (Synastry 70k) hay năng lượng chung của cặp đôi (Composite 70k), bạn có thể chọn gói Bản đồ sao đôi bên mục Bảng giá nhé.',
  };
}

export interface ZodiacSignResult {
  name: string;
  dateRange: string;
  element: 'Lửa' | 'Đất' | 'Khí' | 'Nước';
  quality: 'Tiên phong' | 'Cố định' | 'Linh hoạt';
  strength: string;
  loveNote: string;
  recommendedTopic: string;
}

export function getZodiacSign(day: number, month: number): ZodiacSignResult {
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
    return {
      name: 'Bạch Dương (Aries)',
      dateRange: '21/03 – 19/04',
      element: 'Lửa',
      quality: 'Tiên phong',
      strength: 'Nhiệt huyết, thẳng thắn, dám bắt đầu những điều mới mẻ.',
      loveNote: 'Yêu hết mình và thích cảm giác chinh phục chân thành.',
      recommendedTopic: 'Chủ đề Sự nghiệp & Năng lực tiên phong trên Natal Chart (50k)',
    };
  }
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
    return {
      name: 'Kim Ngưu (Taurus)',
      dateRange: '20/04 – 20/05',
      element: 'Đất',
      quality: 'Cố định',
      strength: 'Kiên nhẫn, gu thẩm mỹ tinh tế và cực kỳ đáng tin cậy.',
      loveNote: 'Thể hiện tình yêu qua sự chăm sóc thực tế và cảm giác an toàn.',
      recommendedTopic: 'Chủ đề Sức hút & Tài chính bền vững trên Natal Chart (50k)',
    };
  }
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
    return {
      name: 'Song Tử (Gemini)',
      dateRange: '21/05 – 20/06',
      element: 'Khí',
      quality: 'Linh hoạt',
      strength: 'Nhanh trí, hoạt ngôn và kết nối thông tin cực kỳ linh hoạt.',
      loveNote: 'Bị thu hút bởi người nói chuyện thú vị và cùng tần số trí tuệ.',
      recommendedTopic: 'Chủ đề Điểm mạnh giao tiếp & Tình yêu trên Natal Chart (50k)',
    };
  }
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
    return {
      name: 'Cự Giải (Cancer)',
      dateRange: '21/06 – 22/07',
      element: 'Nước',
      quality: 'Tiên phong',
      strength: 'Giàu thấu cảm, trực giác nhạy bén và biết quan tâm sâu sắc.',
      loveNote: 'Yêu dịu dàng, luôn muốn tạo cảm giác ấm áp như mái nhà.',
      recommendedTopic: 'Chủ đề Cảm xúc & Bài học Nghiệp quả trên Natal Chart (50k)',
    };
  }
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
    return {
      name: 'Sư Tử (Leo)',
      dateRange: '23/07 – 22/08',
      element: 'Lửa',
      quality: 'Cố định',
      strength: 'Tỏa sáng tự nhiên, hào phóng và truyền cảm hứng cho người quanh mình.',
      loveNote: 'Cần được trân trọng và sẵn sàng bảo vệ người thương hết lòng.',
      recommendedTopic: 'Chủ đề Sức hút cá nhân & Sáng tạo trên Natal Chart (50k)',
    };
  }
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
    return {
      name: 'Xử Nữ (Virgo)',
      dateRange: '23/08 – 22/09',
      element: 'Đất',
      quality: 'Linh hoạt',
      strength: 'Tinh tế trong từng chi tiết, chu đáo và giải quyết vấn đề gọn gàng.',
      loveNote: 'Âm thầm lo lắng cho đối phương qua những hành động nhỏ hàng ngày.',
      recommendedTopic: 'Chủ đề Năng lực chuyên môn & Điểm yếu cần thả lỏng (50k)',
    };
  }
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
    return {
      name: 'Thiên Bình (Libra)',
      dateRange: '23/09 – 22/10',
      element: 'Khí',
      quality: 'Tiên phong',
      strength: 'Duyên dáng, công bằng và có khả năng xoa dịu bầu không khí.',
      loveNote: 'Tìm kiếm sự hài hòa, lãng mạn và lắng nghe hai chiều.',
      recommendedTopic: 'Chủ đề Tình yêu & Sức hút tự nhiên trên Natal Chart (50k)',
    };
  }
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
    return {
      name: 'Bọ Cạp (Scorpio)',
      dateRange: '23/10 – 21/11',
      element: 'Nước',
      quality: 'Cố định',
      strength: 'Chiều sâu nội tâm, ý chí mạnh mẽ và nhìn thấu bản chất sự việc.',
      loveNote: 'Yêu sâu sắc, chung thủy và đề cao sự chân thật tuyệt đối.',
      recommendedTopic: 'Chủ đề Sức hút bí ẩn & Nghiệp quả chuyển hóa (50k)',
    };
  }
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
    return {
      name: 'Nhân Mã (Sagittarius)',
      dateRange: '22/11 – 21/12',
      element: 'Lửa',
      quality: 'Linh hoạt',
      strength: 'Lạc quan, ham học hỏi và luôn mang đến năng lượng tự do tích cực.',
      loveNote: 'Thích đồng hành như những người bạn lớn cùng khám phá thế giới.',
      recommendedTopic: 'Chủ đề Định hướng tương lai & Sự nghiệp mở rộng (50k)',
    };
  }
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
    return {
      name: 'Ma Kết (Capricorn)',
      dateRange: '22/12 – 19/01',
      element: 'Đất',
      quality: 'Tiên phong',
      strength: 'Bền bỉ, trưởng thành sớm và biết cách biến mục tiêu thành hiện thực.',
      loveNote: 'Nghiêm túc, bền vững và luôn giữ lời hứa với người mình thương.',
      recommendedTopic: 'Chủ đề Sự nghiệp đỉnh cao & Tài chính trên Natal Chart (50k)',
    };
  }
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
    return {
      name: 'Bảo Bình (Aquarius)',
      dateRange: '20/01 – 18/02',
      element: 'Khí',
      quality: 'Cố định',
      strength: 'Sáng tạo độc đáo, tư duy mở và luôn tôn trọng sự khác biệt.',
      loveNote: 'Cần sự tin tưởng và không gian tự do để cảm xúc phát triển tự nhiên.',
      recommendedTopic: 'Chủ đề Điểm mạnh khác biệt & Cộng đồng trên Natal Chart (50k)',
    };
  }
  return {
    name: 'Song Ngư (Pisces)',
    dateRange: '19/02 – 20/03',
    element: 'Nước',
    quality: 'Linh hoạt',
    strength: 'Mơ mộng, giàu lòng nhân ái và có năng khiếu nghệ thuật, tâm linh.',
    loveNote: 'Ngọt ngào, lãng mạn và cảm nhận tinh tế từng thay đổi nhỏ của người ấy.',
    recommendedTopic: 'Chủ đề Trực giác & Chữa lành nội tâm trên Natal Chart (50k)',
  };
}

