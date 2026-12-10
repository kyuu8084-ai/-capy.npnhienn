import React, { useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, Instagram, Sparkles } from 'lucide-react';
import type { CustomerInfoState } from '../App';
import { BrandNatalWheel } from './CelestialArtwork';
import type { MainSection } from './Header';
import { PinkCapybara3D } from './PinkCapybara3D';

interface HomeSectionProps {
  onNavigate: (section: MainSection) => void;
  customerInfo: CustomerInfoState;
  onChangeCustomerInfo: React.Dispatch<React.SetStateAction<CustomerInfoState>>;
  capyPaused: boolean;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  onNavigate,
  customerInfo,
  onChangeCustomerInfo,
  capyPaused,
}) => {
  const [copiedIg, setCopiedIg] = useState(false);

  const handleCopyIg = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('@_capy.npnhien_').catch(() => {});
    }
    setCopiedIg(true);
    window.setTimeout(() => setCopiedIg(false), 1800);
  };

  return (
    <div className="mx-auto max-w-[1160px] px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      {/* HERO SPLIT */}
      <section className="grid items-center gap-8 rounded-3xl border border-[#f5d5e0] bg-white p-6 sm:p-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <p className="text-sm font-semibold text-[#c94f83]">
            Mục 01 · Trang chủ &amp; Giới thiệu tiệm bói Capybara hồng
          </p>

          <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-[#4d363d] sm:text-5xl text-balance">
            Góc nhỏ dịu dàng của <span className="text-[#c94f83]">@_capy.npnhien_</span> — Bản đồ sao,
            Thần số học &amp; Tarot
          </h1>

          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#6b4f58]">
            Chào mừng khách iu đến với tiệm bói có phí mang năng lượng Capybara hồng siêu bình yên.
            Ở đây mình luận giải kỹ lưỡng theo từng chủ đề bạn thắc mắc, bạn tự chọn 1 trong 2 cách
            trả lời là <span className="font-semibold text-[#c94f83]">Voice</span> hoặc{' '}
            <span className="font-semibold text-[#c94f83]">Đọc tin nhắn</span> — giá học sinh sinh
            viên chỉ từ 15k–90k (không xem miễn phí).
          </p>

          {/* INSTAGRAM BANNER */}
          <div className="mt-6 rounded-2xl border-2 border-[#f2a8c2] bg-linear-to-r from-[#fff0f6] via-[#fff7fa] to-[#fff9ea] p-5">
            <div className="flex flex-col gap-4">
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-xs font-bold text-[#9c4c6b]">
                  <Instagram className="h-4 w-4 shrink-0 text-[#c94f83]" aria-hidden="true" />
                  <span>INSTAGRAM CHÍNH THỨC ĐỂ NHẬN TRẢ LỜI &amp; NHẮN SHOP</span>
                </p>
                <p className="font-display mt-1.5 break-all text-2xl font-extrabold tracking-tight text-[#c94f83] sm:text-3xl">
                  @_capy.npnhien_
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="https://www.instagram.com/_capy.npnhien_?dmpr=N2Y0OXVnZXQ5Mzho&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#c94f83] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#b53e71] whitespace-nowrap"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Mở Instagram</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyIg}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#e7b7ca] bg-white px-4 py-2.5 text-sm font-bold text-[#c94f83] transition-colors hover:bg-[#fff2f7] whitespace-nowrap cursor-pointer"
                >
                  {copiedIg ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Đã chép @_capy.npnhien_</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Sao chép tên IG</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('pricing')}
              className="inline-flex items-center gap-2 rounded-full bg-[#c94f83] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#b53e71] whitespace-nowrap cursor-pointer"
            >
              <span>Xem Bảng giá 15k–90k</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('features')}
              className="inline-flex items-center gap-2 rounded-full border border-[#ebb8ca] bg-[#fff7fa] px-6 py-3 text-sm font-bold text-[#c94f83] transition-colors hover:bg-[#ffeaf2] whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Lắc Capy chọn gói phù hợp</span>
            </button>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <div className="mx-auto max-w-[360px] rounded-3xl border border-[#f5d5e0] bg-[#fff9fb] p-5 text-center">
            <div className="relative mx-auto max-w-[260px]">
              <BrandNatalWheel />
              <div className="-mt-8">
                <PinkCapybara3D
                  mode="showcase"
                  isTrotting={!capyPaused}
                  isPaused={capyPaused}
                  className="h-44 w-full"
                />
              </div>
            </div>
            <p className="mt-1 text-sm font-bold text-[#c94f83]">
              Bé Capybara hồng 3D mũm mĩm chạy lon ton quanh tiệm
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#7c5f68]">
              Kéo để xoay Capy 3D 360° · Bản đồ sao · Synastry · Composite · Thần số học
            </p>
          </div>
        </div>
      </section>

      {/* EXPANDED INTRO SECTION: GIỚI THIỆU NHIỀU HƠN */}
      <section className="mt-12">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#c94f83]">Giới thiệu chi tiết hơn</p>
          <h2 className="mt-1.5 text-3xl font-bold text-[#4d363d]">
            Tại @_capy.npnhien_ có những bộ môn nào &amp; khác nhau ra sao?
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#6b4f58]">
            Để khách không bị rối giữa các tên gọi chiêm tinh, shop giải thích rõ từng loại để bạn
            chọn đúng gói hợp với câu hỏi của mình nhất nha.
          </p>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-[#f5d5e0] bg-white p-6">
            <p className="text-xs font-bold text-[#4d8a99]">50.000đ · Cần ngày, giờ &amp; nơi sinh</p>
            <h3 className="mt-1.5 text-xl font-bold text-[#4d363d]">
              1. Bản đồ sao cá nhân (Natal Chart) theo chủ đề
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#644a52]">
              Đây là bức ảnh chụp bầu trời đúng khoảnh khắc bạn chào đời. Bạn có thể chọn xem sâu
              theo các chủ đề: <span className="font-semibold">năng lực, điểm mạnh, điểm yếu, tình yêu, sức hút, sự nghiệp, nghiệp quả</span>. Gói này giúp bạn hiểu rất sâu về bản thân
              và cách mình tỏa sáng tự nhiên.
            </p>
          </article>

          <article className="rounded-2xl border border-[#f5d5e0] bg-white p-6">
            <p className="text-xs font-bold text-[#4d8a99]">70.000đ / gói · Dành cho cặp đôi &amp; crush</p>
            <h3 className="mt-1.5 text-xl font-bold text-[#4d363d]">
              2. Synastry Chart vs Composite Chart khác gì nhau?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#644a52]">
              <span className="font-semibold text-[#c94f83]">Synastry (70k)</span> đặt 2 bản đồ sao
              cạnh nhau để xem cảm xúc hai người dành cho nhau, tiềm năng và các lưu ý cần tránh khi
              yêu. Còn <span className="font-semibold text-[#c94f83]">Composite (70k)</span> gộp thành
              1 bản đồ chung đại diện cho chính mối quan hệ khi hai bạn đồng hành cùng nhau.
            </p>
          </article>

          <article className="rounded-2xl border border-[#f5d5e0] bg-white p-6">
            <p className="text-xs font-bold text-[#4d8a99]">15.000đ / câu · Xem vận hạn &amp; câu hỏi tương lai</p>
            <h3 className="mt-1.5 text-xl font-bold text-[#4d363d]">
              3. Dự đoán tương lai (Solar Return Chart)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#644a52]">
              Natal Chart chỉ xem tính cách và tiềm năng bẩm sinh. Khi bạn muốn hỏi về mốc thời gian,
              cơ hội chuyển việc, chuyện tình cảm trong 1 năm tới thì chọn{' '}
              <span className="font-semibold">Dự đoán tương lai (Solar Return)</span> chỉ{' '}
              <span className="font-semibold text-[#c94f83]">15k/1 câu</span>.
            </p>
          </article>

          <article className="rounded-2xl border border-[#f5d5e0] bg-white p-6">
            <p className="text-xs font-bold text-[#4d8a99]">20.000đ – 50.000đ · Không cần giờ sinh</p>
            <h3 className="mt-1.5 text-xl font-bold text-[#4d363d]">
              4. Thần số học Tổng quan (20k) &amp; Chi tiết (50k)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#644a52]">
              Nếu bạn không nhớ chính xác giờ sinh, Thần số học là lựa chọn siêu hợp lý! Gói{' '}
              <span className="font-semibold">Tổng quan 20k</span> cho biết nhanh Con số chủ đạo &amp;
              nét chính; gói <span className="font-semibold">Chi tiết 50k</span> phân tích đầy đủ tên
              gọi, biểu đồ 3×3 và 4 đỉnh cao cuộc đời (hoặc ghép Combo 90k cùng BĐS cá nhân).
            </p>
          </article>
        </div>
      </section>

      {/* QUICK CUSTOMER INFO FORM RIGHT ON HOME PAGE (NO EMAIL) */}
      <section className="mt-12 rounded-3xl border border-[#f5d5e0] bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#c94f83]">Điền nhanh thông tin khách</p>
            <h2 className="mt-1 text-2xl font-bold text-[#4d363d]">
              Nhập sẵn thông tin sinh &amp; @ID nhận kết quả
            </h2>
            <p className="mt-1 text-sm text-[#6b4f58]">
              Chỉ cần @ID tài khoản (Instagram / Facebook / TikTok), ngày giờ nơi sinh và tick chọn
              trả lời bằng Voice hoặc Đọc tin nhắn — thông tin sẽ tự đồng bộ sang mục Đặt lịch luôn
              nha ♡
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="rounded-full bg-[#c94f83] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#b53e71] self-start cursor-pointer"
          >
            Chọn gói ở Bảng giá →
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="home-account" className="block text-xs font-bold text-[#4d363d]">
              @ID Instagram / FB của bạn
            </label>
            <input
              id="home-account"
              type="text"
              value={customerInfo.account}
              onChange={(e) =>
                onChangeCustomerInfo((prev) => ({ ...prev, account: e.target.value }))
              }
              placeholder="vd: @capybara_hong"
              className="mt-1.5 w-full rounded-xl border border-[#e7c5d2] px-3.5 py-2.5 text-sm outline-none focus:border-[#c94f83] focus:ring-2 focus:ring-[#ffe6f0]"
            />
          </div>

          <div>
            <label htmlFor="home-birth" className="block text-xs font-bold text-[#4d363d]">
              Ngày / Tháng / Năm sinh
            </label>
            <input
              id="home-birth"
              type="text"
              value={customerInfo.birth}
              onChange={(e) =>
                onChangeCustomerInfo((prev) => ({ ...prev, birth: e.target.value }))
              }
              placeholder="DD/MM/YYYY"
              className="mt-1.5 w-full rounded-xl border border-[#e7c5d2] px-3.5 py-2.5 text-sm outline-none focus:border-[#c94f83] focus:ring-2 focus:ring-[#ffe6f0]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="home-time" className="block text-xs font-bold text-[#4d363d]">
                Giờ sinh
              </label>
              <button
                type="button"
                onClick={() =>
                  onChangeCustomerInfo((prev) => {
                    const nextUnknown = !prev.unknownTime;
                    return {
                      ...prev,
                      unknownTime: nextUnknown,
                      time: nextUnknown ? 'Chưa rõ giờ sinh (cần tư vấn thêm)' : '',
                    };
                  })
                }
                className="text-[11px] font-semibold text-[#4d8a99] hover:underline cursor-pointer"
              >
                {customerInfo.unknownTime ? 'Nhập lại' : 'Chưa rõ giờ?'}
              </button>
            </div>
            <input
              id="home-time"
              type="text"
              value={customerInfo.time}
              disabled={customerInfo.unknownTime}
              onChange={(e) =>
                onChangeCustomerInfo((prev) => ({ ...prev, time: e.target.value }))
              }
              placeholder="VD: 14:30"
              className="mt-1.5 w-full rounded-xl border border-[#e7c5d2] px-3.5 py-2.5 text-sm outline-none focus:border-[#c94f83] focus:ring-2 focus:ring-[#ffe6f0] disabled:bg-[#f9f4f6]"
            />
          </div>

          <div>
            <label htmlFor="home-place" className="block text-xs font-bold text-[#4d363d]">
              Nơi sinh (Tỉnh / TP)
            </label>
            <input
              id="home-place"
              type="text"
              value={customerInfo.place}
              onChange={(e) =>
                onChangeCustomerInfo((prev) => ({ ...prev, place: e.target.value }))
              }
              placeholder="VD: Đà Nẵng, TP.HCM..."
              className="mt-1.5 w-full rounded-xl border border-[#e7c5d2] px-3.5 py-2.5 text-sm outline-none focus:border-[#c94f83] focus:ring-2 focus:ring-[#ffe6f0]"
            />
          </div>
        </div>

        {/* 1 of 2 Reply Format Tick Boxes */}
        <div className="mt-4">
          <span className="block text-xs font-bold text-[#4d363d]">
            Chọn 1 trong 2 cách trả lời *
          </span>
          <div role="radiogroup" aria-label="Chọn cách trả lời" className="mt-2 grid gap-3 sm:grid-cols-2">
            {(
              [
                {
                  id: 'voice',
                  title: 'Voice (Gửi ghi âm)',
                  desc: 'Nghe giọng đọc luận giải chi tiết từ @_capy.npnhien_',
                },
                {
                  id: 'text',
                  title: 'Đọc tin nhắn',
                  desc: 'Shop nhắn tin giải mã chi tiết từng ý để bạn đọc lại',
                },
              ] as const
            ).map((opt) => {
              const checked = customerInfo.replyFormat === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  onClick={() =>
                    onChangeCustomerInfo((prev) => ({ ...prev, replyFormat: opt.id }))
                  }
                  className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors cursor-pointer ${
                    checked
                      ? 'border-[#c94f83] bg-[#fff2f7]'
                      : 'border-[#e7cdd6] bg-[#fffbfd] hover:border-[#d3a7b7]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                      checked
                        ? 'border-[#c94f83] bg-[#c94f83] text-white'
                        : 'border-[#d8b4c2] bg-white'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" />}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-[#4d363d]">{opt.title}</span>
                    <span className="mt-0.5 block text-xs text-[#7c5f68]">{opt.desc}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* QUY TRÌNH & CAM KẾT DỊU DÀNG */}
      <section className="mt-12 rounded-3xl border border-[#f5d5e0] bg-[#fff9fb] p-6 sm:p-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#c94f83]">Tâm sự nhỏ từ @_capy.npnhien_</p>
            <h2 className="mt-1 text-2xl font-bold text-[#4d363d]">
              Quy trình đặt xem &amp; những lưu ý nho nhỏ
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('booking')}
            className="text-sm font-bold text-[#c94f83] hover:underline underline-offset-4 cursor-pointer self-start"
          >
            Đi tới mục Đặt lịch ngay →
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#f3d8e2] bg-white p-4">
            <p className="font-mono-num text-xs font-bold text-[#c94f83]">Bước 01</p>
            <h3 className="mt-1 text-base font-bold text-[#4d363d]">Chọn gói phù hợp</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6c525b]">
              Chọn 1 hoặc nhiều gói bên mục Bảng giá. Tự động cộng tiền &amp; gợi ý Combo 90k tiết
              kiệm.
            </p>
          </div>

          <div className="rounded-2xl border border-[#f3d8e2] bg-white p-4">
            <p className="font-mono-num text-xs font-bold text-[#c94f83]">Bước 02</p>
            <h3 className="mt-1 text-base font-bold text-[#4d363d]">Điền thông tin &amp; IG</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6c525b]">
              Chỉ cần @ID tài khoản mạng xã hội của bạn cùng ngày, giờ và nơi sinh.
            </p>
          </div>

          <div className="rounded-2xl border border-[#f3d8e2] bg-white p-4">
            <p className="font-mono-num text-xs font-bold text-[#c94f83]">Bước 03</p>
            <h3 className="mt-1 text-base font-bold text-[#4d363d]">Tải ảnh &amp; Qua IG gửi chủ</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6c525b]">
              Web tự tạo bảng ảnh yêu cầu khách hàng — bạn tải ảnh về rồi chuyển qua Instagram{' '}
              <span className="font-bold text-[#c94f83]">@_capy.npnhien_</span> nhắn gửi cho chủ &amp;
              thanh toán.
            </p>
          </div>

          <div className="rounded-2xl border border-[#f3d8e2] bg-white p-4">
            <p className="font-mono-num text-xs font-bold text-[#c94f83]">Bước 04</p>
            <h3 className="mt-1 text-base font-bold text-[#4d363d]">Nhận Voice / Tin nhắn &amp; hỏi lại</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6c525b]">
              Trả kết quả 6–10 ngày (hoặc 24h nếu chọn gấp) theo đúng cách Voice hoặc Đọc tin nhắn
              bạn đã tick. Nếu nghe voice có đoạn chưa rõ cứ nhắn lại cho shop giải thích thêm nha.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

