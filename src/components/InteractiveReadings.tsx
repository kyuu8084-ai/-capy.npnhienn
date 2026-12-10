import React, { useMemo, useState } from 'react';
import {
  Check,
  Compass,
  Copy,
  Pause,
  Play,
  PlusCircle,
  RefreshCw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CAPYBARA_FORTUNES,
  PACKAGES,
  QUESTION_BANK,
  SERVICE_IDEAS,
  SOCIAL_SCRIPTS,
  type CapybaraFortune,
} from '../data/divinationData';
import { formatVND } from '../utils/divinationMath';
import { playShakeFortuneSound } from '../utils/fortuneSound';
import { PinkCapybara3D } from './PinkCapybara3D';

interface InteractiveReadingsProps {
  onSelectPackageById: (id: string) => void;
  onAppendQuestionToNotes: (question: string) => void;
  capyPaused: boolean;
  onToggleCapyPause: () => void;
}

type FeatureTab = 'capybara' | 'package-finder' | 'ideas';
type GoalOption = 'self' | 'love' | 'future' | 'budget';

const NATAL_TOPICS = [
  'Năng lực',
  'Điểm mạnh',
  'Điểm yếu',
  'Tình yêu',
  'Sức hút',
  'Sự nghiệp',
  'Nghiệp quả',
];

export const InteractiveReadings: React.FC<InteractiveReadingsProps> = ({
  onSelectPackageById,
  onAppendQuestionToNotes,
  capyPaused,
  onToggleCapyPause,
}) => {
  const [activeTab, setActiveTab] = useState<FeatureTab>('capybara');

  // 1. Capybara Paid-Package Shaker state
  const [fortune, setFortune] = useState<CapybaraFortune>(CAPYBARA_FORTUNES[0]);
  const [isShakingCapy, setIsShakingCapy] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // 2. Paid Package Finder & Topic Selector state
  const [goal, setGoal] = useState<GoalOption>('self');
  const [knowsBirthTime, setKnowsBirthTime] = useState<boolean>(true);
  const [selectedTopics, setSelectedTopics] = useState<string[]>(['Tình yêu', 'Sự nghiệp']);

  // 3. Paid 15k Question Bank & Copy state
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [addedQuestions, setAddedQuestions] = useState<string[]>([]);

  const handleDrawCapyFortune = () => {
    if (isShakingCapy) return;
    setIsShakingCapy(true);
    if (soundEnabled) {
      playShakeFortuneSound();
    }
    const durationMs = capyPaused ? 380 : 1050;
    window.setTimeout(() => {
      const others = CAPYBARA_FORTUNES.filter((f) => f.id !== fortune.id);
      const picked = others[Math.floor(Math.random() * others.length)] || CAPYBARA_FORTUNES[0];
      setFortune(picked);
      setIsShakingCapy(false);
    }, durationMs);
  };

  const recommendedPackage = useMemo(() => {
    if (!knowsBirthTime) {
      if (goal === 'budget') {
        return PACKAGES.find((p) => p.id === 'tong-quan-than-so-hoc') || PACKAGES[0];
      }
      return PACKAGES.find((p) => p.id === 'chi-tiet-than-so-hoc') || PACKAGES[0];
    }

    if (goal === 'self') {
      return PACKAGES.find((p) => p.id === 'combo-tiet-kiem') || PACKAGES[0];
    }
    if (goal === 'love') {
      return PACKAGES.find((p) => p.id === 'bds-doi-synastry') || PACKAGES[0];
    }
    if (goal === 'future') {
      return PACKAGES.find((p) => p.id === 'bds-ca-nhan-chu-de') || PACKAGES[0];
    }
    return PACKAGES.find((p) => p.id === 'tong-quan-than-so-hoc') || PACKAGES[0];
  }, [goal, knowsBirthTime]);

  const handleToggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic]
    );
  };

  const handleApplyFinderAndBook = () => {
    if (selectedTopics.length > 0) {
      onAppendQuestionToNotes(`Chủ đề muốn xem: ${selectedTopics.join(', ')}`);
    }
    onSelectPackageById(recommendedPackage.id);
  };

  const handleCopy = (id: string, text: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const handleAddQuestion = (q: string) => {
    onAppendQuestionToNotes(q);
    setAddedQuestions((prev) => (prev.includes(q) ? prev : [...prev, q]));
  };

  return (
    <section className="mx-auto max-w-[1160px] px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#c94f83]">
            Mục 03 · Tư vấn chọn gói có phí &amp; Soạn câu hỏi đặt lịch
          </p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#4d363d] sm:text-4xl">
            Lắc Capy chọn gói &amp; Ngân hàng câu hỏi 15k
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#6b4f58]">
            Web không có xem bói miễn phí — toàn bộ phần luận giải được{' '}
            <span className="font-bold text-[#c94f83]">@_capy.npnhien_</span> thực hiện riêng (trả qua
            Voice hoặc Đọc tin nhắn tùy bạn chọn) sau khi đặt gói (15k–90k).
          </p>
        </div>
      </div>

      {/* 3 Paid Storefront Helper Tabs */}
      <div
        role="tablist"
        aria-label="Chọn công cụ hỗ trợ đặt gói có phí"
        className="mt-7 inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#f2cfd9] bg-[#fff5f9] p-1.5"
      >
        {(
          [
            { id: 'capybara', label: '1. Lắc Capy chọn gói xem' },
            { id: 'package-finder', label: '2. Chọn gói theo nhu cầu (Có phí)' },
            { id: 'ideas', label: '3. Kho câu hỏi 15k/câu & Ý tưởng' },
          ] as { id: FeatureTab; label: string }[]
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#c94f83] text-white shadow-xs'
                  : 'text-[#664a53] hover:bg-white hover:text-[#c94f83]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* FEATURE 1: LẮC CAPYBARA CHỌN GÓI CÓ PHÍ + ÂM THANH + TẠM DỪNG */}
      {activeTab === 'capybara' && (
        <div className="mt-7 grid items-center gap-6 rounded-3xl border border-[#f4d4df] bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="flex flex-col items-center rounded-2xl border border-[#f6dde6] bg-[#fff7fa] p-6 text-center lg:col-span-5">
            <div className="relative w-full max-w-[300px]">
              {isShakingCapy && !capyPaused && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-1 top-1/2 z-10 flex -translate-y-1/2 items-center justify-between text-xl font-extrabold text-[#e26c9a]"
                >
                  <span className="animate-stick-rattle">((</span>
                  <span className="animate-stick-rattle">))</span>
                </div>
              )}

              <PinkCapybara3D
                mode="fortune"
                isShaking={isShakingCapy}
                isPaused={capyPaused}
                onClick={handleDrawCapyFortune}
                className="h-56 w-full"
              />
            </div>

            <p className="mt-1 text-sm font-bold text-[#c94f83]">
              {isShakingCapy
                ? capyPaused
                  ? 'Đang lắc chọn gói (chế độ tạm dừng chuyển động)...'
                  : 'Capy 3D đang lắc ống quẻ lạch cạch... chờ xíu nha!'
                : capyPaused
                  ? 'Capy 3D đang tạm dừng chuyển động · Chạm để lắc chọn gói'
                  : fortune.capyMood}
            </p>
            <p className="mt-1 text-xs text-[#836670]">
              Chạm vào bé Capy 3D để lắc quẻ hoặc kéo xoay 360° ngắm bé nha
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleDrawCapyFortune}
                disabled={isShakingCapy}
                className="inline-flex items-center gap-2 rounded-full bg-[#c94f83] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#b53e71] disabled:opacity-75 cursor-pointer"
              >
                <RefreshCw
                  className={`h-4 w-4 ${isShakingCapy ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>{isShakingCapy ? 'Đang lắc quẻ...' : 'Lắc Capy chọn gói'}</span>
              </button>

              <button
                type="button"
                onClick={() => setSoundEnabled((prev) => !prev)}
                aria-pressed={soundEnabled}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e7c5d2] bg-white px-4 py-3 text-xs font-bold text-[#664a53] hover:border-[#c94f83] hover:text-[#c94f83] cursor-pointer"
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="h-4 w-4 text-[#c94f83]" aria-hidden="true" />
                    <span>Âm thanh: Bật</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-4 w-4 text-[#9a818a]" aria-hidden="true" />
                    <span>Âm thanh: Tắt</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onToggleCapyPause}
                aria-pressed={capyPaused}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-3 text-xs font-bold transition-colors cursor-pointer ${
                  capyPaused
                    ? 'border-[#c94f83] bg-[#fff2f7] text-[#c94f83]'
                    : 'border-[#e7c5d2] bg-white text-[#664a53] hover:border-[#c94f83] hover:text-[#c94f83]'
                }`}
              >
                {capyPaused ? (
                  <>
                    <Play className="h-4 w-4 text-[#c94f83]" aria-hidden="true" />
                    <span>Tiếp tục chuyển động Capy</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-4 w-4 text-[#c94f83]" aria-hidden="true" />
                    <span>Tạm dừng chuyển động Capy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-bold text-[#4d8a99]">
              Gợi ý gói có phí · {fortune.signal}
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#c94f83] sm:text-3xl">
              {fortune.title}
            </h2>

            <div className="mt-5 rounded-2xl border border-[#f0bed0] bg-[#fff7fa] p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-[#4d363d]">
                  {fortune.recommendedPackageName}
                </h3>
                <span className="font-mono-num text-lg font-extrabold text-[#c94f83]">
                  {fortune.recommendedPrice}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#5e4850]">
                {fortune.whyThisPackage}
              </p>
              <p className="mt-2.5 text-xs font-medium text-[#4d8a99]">
                Quyền lợi trong đơn trả phí: {fortune.paidDeliverable}
              </p>
            </div>

            <div className="mt-4 rounded-2xl border border-[#f2e2b6] bg-[#fffdf4] px-5 py-3.5 text-xs leading-relaxed text-[#785e1e]">
              Lưu ý: Lắc Capy chỉ dùng để gợi ý gói phù hợp. Shop{' '}
              <span className="font-bold text-[#c94f83]">@_capy.npnhien_</span> chỉ thực hiện luận giải
              chi tiết sau khi khách đặt lịch &amp; thanh toán 100%.
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#f5e4ea] pt-4">
              <p className="text-xs text-[#7c5f68]">
                Chọn gói này ngay để điền thông tin &amp; thanh toán qua IG @_capy.npnhien_
              </p>
              <button
                type="button"
                onClick={() => onSelectPackageById(fortune.recommendedPackageId)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#c94f83] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#b53e71] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Đặt gói này ngay ({fortune.recommendedPrice})</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FEATURE 2: TRÌNH CHỌN GÓI CÓ PHÍ & CHỦ ĐỀ BẢN ĐỒ SAO */}
      {activeTab === 'package-finder' && (
        <div className="mt-7 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#f4d4df] bg-white p-6 lg:col-span-6">
            <h2 className="text-lg font-bold text-[#4d363d]">
              Chọn nhu cầu để tìm đúng gói trả phí
            </h2>
            <p className="mt-1 text-sm text-[#765b64]">
              Trả lời nhanh 2 câu để hệ thống gợi ý đúng gói Bản đồ sao hoặc Thần số học của shop.
            </p>

            <div className="mt-5 space-y-5">
              <div>
                <p className="text-xs font-bold text-[#4d363d]">
                  1. Bạn muốn xem sâu về chuyện gì nhất?
                </p>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {(
                    [
                      { id: 'self', label: 'Hiểu bản thân & Sự nghiệp' },
                      { id: 'love', label: 'Tình yêu · Crush · Cặp đôi' },
                      { id: 'future', label: 'Hỏi vận hạn & Câu hỏi tương lai' },
                      { id: 'budget', label: 'Xem gọn nhẹ giá học sinh (20k)' },
                    ] as { id: GoalOption; label: string }[]
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setGoal(item.id)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition-colors cursor-pointer ${
                        goal === item.id
                          ? 'border-[#c94f83] bg-[#fff2f7] text-[#c94f83]'
                          : 'border-[#e7cdd6] text-[#5e4850] hover:border-[#d3a7b7]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-[#4d363d]">
                  2. Bạn có nhớ chính xác giờ sinh không?
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setKnowsBirthTime(true)}
                    className={`rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                      knowsBirthTime
                        ? 'border-[#c94f83] bg-[#fff2f7] text-[#c94f83]'
                        : 'border-[#e7cdd6] text-[#5e4850]'
                    }`}
                  >
                    Có giờ sinh chính xác
                  </button>
                  <button
                    type="button"
                    onClick={() => setKnowsBirthTime(false)}
                    className={`rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                      !knowsBirthTime
                        ? 'border-[#c94f83] bg-[#fff2f7] text-[#c94f83]'
                        : 'border-[#e7cdd6] text-[#5e4850]'
                    }`}
                  >
                    Chưa nhớ giờ sinh
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-[#4d363d]">
                  3. Chọn chủ đề muốn @_capy.npnhien_ phân tích cho bạn:
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {NATAL_TOPICS.map((topic) => {
                    const active = selectedTopics.includes(topic);
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => handleToggleTopic(topic)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-[#c94f83] bg-[#c94f83] text-white'
                            : 'border-[#e7cdd6] bg-[#fff9fb] text-[#5e4850] hover:border-[#d3a7b7]'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#f4d4df] bg-white p-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-xs font-bold text-[#4d8a99]">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>GÓI ĐỀ XUẤT CHO BẠN</span>
                </p>
                <span className="font-mono-num text-2xl font-extrabold text-[#c94f83]">
                  {formatVND(recommendedPackage.price)}
                </span>
              </div>

              <h3 className="mt-2 text-2xl font-bold text-[#4d363d]">{recommendedPackage.name}</h3>
              {recommendedPackage.subtitle && (
                <p className="mt-1 text-xs font-semibold text-[#c94f83]">
                  {recommendedPackage.subtitle}
                </p>
              )}

              <p className="mt-3 text-sm leading-relaxed text-[#5e4850]">
                {recommendedPackage.description}
              </p>

              <div className="mt-4 rounded-xl border border-[#f5e1e8] bg-[#fffafb] p-4">
                <p className="text-xs font-bold text-[#4d363d]">
                  Nội dung được luận giải (Voice hoặc Đọc tin nhắn):
                </p>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#644a52]">
                  {recommendedPackage.outlineItems.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#f5e4ea] pt-4">
              <span className="text-xs text-[#7c5f68]">
                Trả kết quả: {recommendedPackage.deliveryTime} · {recommendedPackage.pagesInfo}
              </span>
              <button
                type="button"
                onClick={handleApplyFinderAndBook}
                className="rounded-xl bg-[#c94f83] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#b53e71] cursor-pointer"
              >
                Chọn gói &amp; Đặt lịch ({formatVND(recommendedPackage.price)})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FEATURE 3: KHO CÂU HỎI 15K/CÂU & Ý TƯỞNG SHOP */}
      {activeTab === 'ideas' && (
        <div className="mt-7 space-y-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-[#4d363d]">
                Gợi ý câu hỏi cho gói Dự đoán tương lai (15k/câu)
              </h2>
              <span className="text-xs font-semibold text-[#c94f83]">
                Bấm “Chọn hỏi” để thêm vào đơn đặt lịch có phí
              </span>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {QUESTION_BANK.map((group) => (
                <div key={group.id} className="rounded-2xl border border-[#f4d4df] bg-white p-5">
                  <h3 className="text-base font-bold text-[#c94f83]">{group.label}</h3>
                  <ul className="mt-3 space-y-2">
                    {group.questions.map((q) => {
                      const isAdded = addedQuestions.includes(q);
                      return (
                        <li
                          key={q}
                          className="flex items-start justify-between gap-3 rounded-xl border border-[#f5e4ea] bg-[#fffbfd] p-3"
                        >
                          <span className="text-sm leading-relaxed text-[#4d363d]">{q}</span>
                          <button
                            type="button"
                            onClick={() => handleAddQuestion(q)}
                            className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                              isAdded
                                ? 'bg-[#eaf7f1] text-[#267351]'
                                : 'bg-[#fff0f6] text-[#c94f83] hover:bg-[#ffe1ed]'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Đã thêm</span>
                              </>
                            ) : (
                              <>
                                <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Chọn hỏi</span>
                              </>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#4d363d]">Ý tưởng gói dịch vụ mới cho shop</h2>
              {SERVICE_IDEAS.map((idea) => {
                const payload = `${idea.title} (${idea.suggestedPrice})\n${idea.hook}\nĐịnh dạng: ${idea.format}`;
                const copied = copiedId === idea.id;
                return (
                  <article
                    key={idea.id}
                    className="rounded-2xl border border-[#f4d4df] bg-white p-5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[#7c5f68]">
                      <span className="font-bold text-[#4d8a99]">{idea.suggestedPrice}</span>
                      <span>{idea.target}</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-[#4d363d]">{idea.title}</h3>
                    <p className="mt-1.5 text-sm text-[#644a52]">{idea.hook}</p>
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#f5e4ea] pt-3">
                      <span className="text-xs text-[#836670]">{idea.format}</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(idea.id, payload)}
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#c94f83] cursor-pointer"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copied ? 'Đã chép' : 'Sao chép'}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#4d363d]">Kịch bản Reels / IG kéo khách</h2>
              {SOCIAL_SCRIPTS.map((script) => {
                const payload = `[${script.platform}]\n${script.hook}\n${script.body}\n${script.cta}`;
                const copied = copiedId === script.id;
                return (
                  <article
                    key={script.id}
                    className="rounded-2xl border border-[#f4d4df] bg-white p-5"
                  >
                    <p className="text-xs font-bold text-[#4d8a99]">{script.platform}</p>
                    <h3 className="mt-1.5 text-base font-bold text-[#c94f83]">{script.hook}</h3>
                    <p className="mt-1.5 text-sm text-[#644a52]">{script.body}</p>
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#f5e4ea] pt-3">
                      <span className="text-xs font-medium text-[#7c5f68]">{script.cta}</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(script.id, payload)}
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#4d8a99] cursor-pointer"
                      >
                        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copied ? 'Đã chép' : 'Sao chép'}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
