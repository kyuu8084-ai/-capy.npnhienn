import React, { useState } from 'react';
import { BookOpen, Check, ImageIcon, Minus, Plus, X, Zap } from 'lucide-react';
import { PACKAGES, type DivinationPackage, type PackageCategory } from '../data/divinationData';
import { formatVND } from '../utils/divinationMath';

interface PackageCatalogProps {
  selectedIds: string[];
  onTogglePackage: (id: string) => void;
  predictionCount: number;
  onChangePredictionCount: (next: number) => void;
  isRush: boolean;
  onToggleRush: () => void;
  onJumpToBooking: () => void;
}

type FilterOption = 'all' | PackageCategory;

export const PackageCatalog: React.FC<PackageCatalogProps> = ({
  selectedIds,
  onTogglePackage,
  predictionCount,
  onChangePredictionCount,
  isRush,
  onToggleRush,
  onJumpToBooking,
}) => {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [previewPkg, setPreviewPkg] = useState<DivinationPackage | null>(null);
  const [showPosterModal, setShowPosterModal] = useState(false);
  const [posterError, setPosterError] = useState(false);

  const visiblePackages =
    filter === 'all' ? PACKAGES : PACKAGES.filter((pkg) => pkg.category === filter);

  const needsMoreQuestions = predictionCount > 0 && predictionCount < 3 && selectedIds.length === 0;

  return (
    <section className="mx-auto max-w-[1160px] px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#c94f83]">
            Mục 02 · Bảng giá Bản đồ sao &amp; Thần số học
          </p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#4d363d] sm:text-4xl">
            Chọn gói câu lẻ &amp; Gói tiết kiệm
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#6b4f58]">
            Đồng bộ chuẩn theo bảng giá chính thức của <span className="font-bold text-[#c94f83]">@_capy.npnhien_</span>:
            từ 15k/câu dự đoán, 20k Thần số học tổng quan đến Combo tiết kiệm 90k.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Lọc theo nhóm gói dịch vụ"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#f2cfd9] bg-[#fff5f9] p-1 self-start"
        >
          {(
            [
              { id: 'all', label: 'Tất cả (6)' },
              { id: 'le', label: 'Gói câu lẻ (5)' },
              { id: 'tiet-kiem', label: 'Gói tiết kiệm (1)' },
            ] as { id: FilterOption; label: string }[]
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#c94f83] shadow-xs'
                    : 'text-[#6e525b] hover:text-[#4d363d]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Layout: Official Price Poster Card + Quick Summary */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#f4d4df] bg-white p-5 lg:col-span-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-[#c94f83]">Ảnh Bảng giá chính thức</p>
            <button
              type="button"
              onClick={() => setShowPosterModal(true)}
              className="text-xs font-semibold text-[#4d8a99] hover:underline cursor-pointer"
            >
              Phóng to ảnh ↗
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowPosterModal(true)}
            className="mt-3 block w-full overflow-hidden rounded-xl border border-[#f2dce3] bg-[#fff9f2] cursor-pointer"
          >
            {!posterError ? (
              <img
                src="/assets/aistudio/image_cecd1210.png"
                alt="Bảng giá Bản đồ sao và Thần số học của @_capy.npnhien_"
                referrerPolicy="no-referrer"
                onError={() => setPosterError(true)}
                className="aspect-[3/4] w-full object-cover transition-transform duration-200 hover:scale-[1.02]"
              />
            ) : (
              <div className="flex aspect-[3/4] flex-col items-center justify-center gap-2 p-6 text-center text-[#8a6f77]">
                <ImageIcon className="h-8 w-8 text-[#d987a8]" aria-hidden="true" />
                <p className="text-xs font-semibold">Bảng giá @_capy.npnhien_ (50k · 70k · 15k · 20k · 90k)</p>
              </div>
            )}
          </button>

          <p className="mt-3 text-xs leading-relaxed text-[#7c5f68]">
            Nhấn vào ảnh để xem rõ toàn bộ bảng giá hoa hồng pastel của tiệm nhé ♡
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {visiblePackages.map((pkg) => {
            const isSelected = selectedIds.includes(pkg.id);
            return (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                  isSelected
                    ? 'border-[#d66c98] bg-[#fff5f9] shadow-sm'
                    : 'border-[#f4d4df] bg-white hover:border-[#e6a8bf]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#7c5f68]">
                    <span className="font-semibold text-[#4d8a99]">{pkg.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{pkg.pagesInfo}</span>
                  </div>

                  <h2 className="mt-2 text-lg font-bold leading-snug text-[#4d363d]">
                    {pkg.name}
                  </h2>

                  {pkg.subtitle && (
                    <p className="mt-1 text-xs font-medium text-[#b54c77]">{pkg.subtitle}</p>
                  )}

                  <p className="mt-2 text-sm leading-relaxed text-[#6b4f58]">
                    {pkg.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#836670]">
                    <span>Trả kết quả: {pkg.deliveryTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {pkg.requiresBirthTime ? 'Cần giờ & nơi sinh' : 'Không cần giờ sinh'}
                    </span>
                  </div>
                </div>

                <div className="mt-5 border-t border-[#f6e3ea] pt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono-num text-xl font-bold text-[#c94f83]">
                        {formatVND(pkg.price)}
                      </span>
                      {pkg.originalPrice && (
                        <span className="font-mono-num text-xs text-[#9c848c] line-through">
                          {formatVND(pkg.originalPrice)}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setPreviewPkg(pkg)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#4d8a99] hover:text-[#356c7a] hover:underline underline-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Xem mục lục</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onTogglePackage(pkg.id)}
                    aria-pressed={isSelected}
                    className={`mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-[#c94f83] text-white hover:bg-[#b53e71]'
                        : 'border border-[#ebc5d3] bg-[#fff8fb] text-[#4d363d] hover:border-[#d66c98] hover:text-[#c94f83]'
                    }`}
                  >
                    {isSelected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    <span>{isSelected ? 'Đã chọn gói này' : 'Chọn gói này'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add-ons: Dự đoán tương lai (Solar Return Chart) 15k/câu + Xem gấp 24h */}
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <div className="flex flex-col justify-between rounded-2xl border border-[#f4d4df] bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-[#4d8a99]">
                Gói câu lẻ · 15.000đ / 1 câu
              </p>
              <h2 className="mt-1 text-lg font-bold text-[#4d363d]">
                Dự đoán tương lai (Solar Return Chart)
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6b4f58]">
                Xem dự báo sự kiện tương lai theo câu hỏi riêng. Đặt lẻ tối thiểu 3 câu (45k) hoặc
                đặt kèm gói khác từ 1 câu (15k).
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-full border border-[#edc9d6] bg-[#fff8fb] px-2.5 py-1.5">
              <button
                type="button"
                aria-label="Giảm số câu dự đoán"
                onClick={() => onChangePredictionCount(Math.max(0, predictionCount - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ffe1ed] text-[#c94f83] transition-colors hover:bg-[#fbd1e1] cursor-pointer"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <output
                aria-live="polite"
                className="font-mono-num min-w-[2.2rem] text-center text-base font-bold text-[#4d363d]"
              >
                {predictionCount}
              </output>
              <button
                type="button"
                aria-label="Tăng số câu dự đoán"
                onClick={() => onChangePredictionCount(predictionCount + 1)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ffe1ed] text-[#c94f83] transition-colors hover:bg-[#fbd1e1] cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {needsMoreQuestions && (
            <p className="mt-4 rounded-xl border border-[#ecd399] bg-[#fffbec] px-4 py-2.5 text-xs font-medium text-[#7b5d19]">
              Lưu ý: Khi đặt riêng Dự đoán tương lai (chưa chọn gói khác), bạn vui lòng chọn tối
              thiểu 3 câu (45.000đ) nhé ♡
            </p>
          )}
        </div>

        {/* Rush 24h Option */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#ebd79e] bg-[#fffdf5] p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-[#987625]">
                Tùy chọn ưu tiên · Nhân đôi tổng đơn (×2)
              </p>
              <h2 className="mt-1 flex items-center gap-2 text-lg font-bold text-[#4d363d]">
                <Zap className="h-4 w-4 text-[#c28b1a]" aria-hidden="true" />
                <span>Ưu tiên trả kết quả gấp trong 24 giờ</span>
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6b4f58]">
                Nếu cần gấp trong 24h thay vì chờ 6–10 ngày theo lịch thường, bạn bật nút này để
                shop ưu tiên làm ngay nha.
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={isRush}
              aria-label="Bật ưu tiên trả kết quả gấp trong 24 giờ"
              onClick={onToggleRush}
              className={`relative mt-1 h-8 w-14 shrink-0 rounded-full transition-colors cursor-pointer ${
                isRush ? 'bg-[#c94f83]' : 'bg-[#e3d7db]'
              }`}
            >
              <span
                className={`block h-6 w-6 rounded-full bg-white shadow-xs transition-transform ${
                  isRush ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-[#7d6c53]">
            <span>Trạng thái: {isRush ? 'Đang bật ưu tiên 24h (×2)' : 'Lịch trả kết quả tiêu chuẩn'}</span>
            <button
              type="button"
              onClick={onJumpToBooking}
              className="font-bold text-[#c94f83] hover:underline underline-offset-2 cursor-pointer"
            >
              Điền thông tin đặt lịch →
            </button>
          </div>
        </div>
      </div>

      {/* Package Outline Preview Modal */}
      {previewPkg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-outline-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2e2328]/45 p-4 backdrop-blur-xs"
          onClick={() => setPreviewPkg(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#f2d6e0] bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#f5e4ea] pb-4">
              <div>
                <p className="text-xs font-semibold text-[#4d8a99]">
                  {previewPkg.categoryLabel} · {previewPkg.pagesInfo} · {formatVND(previewPkg.price)}
                </p>
                <h3 id="modal-outline-title" className="mt-1 text-xl font-bold text-[#4d363d]">
                  Mục lục mẫu: {previewPkg.name}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Đóng mục lục gói"
                onClick={() => setPreviewPkg(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ead6dd] text-[#6f6066] hover:bg-[#fff4f8] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-2.5">
              <h4 className="text-sm font-bold text-[#4d363d]">
                Nội dung được luận giải (qua Voice hoặc Đọc tin nhắn):
              </h4>
              <ul className="space-y-2 text-sm leading-relaxed text-[#5e4850]">
                {previewPkg.outlineItems.map((line, index) => (
                  <li key={index} className="rounded-xl border border-[#f5e1e8] bg-[#fff9fb] px-4 py-2.5">
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-xl border border-[#d8edf2] bg-[#f4fbfd] p-4">
              <p className="text-xs font-bold text-[#3c7382]">Trích đoạn mẫu từ @_capy.npnhien_</p>
              <p className="mt-1.5 text-sm italic leading-relaxed text-[#465a61]">
                “{previewPkg.sampleSnippet}”
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setPreviewPkg(null)}
                className="rounded-xl border border-[#e7d0d8] px-4 py-2 text-sm font-semibold text-[#5e5056] hover:bg-[#fff7fa] cursor-pointer"
              >
                Đóng
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!selectedIds.includes(previewPkg.id)) {
                    onTogglePackage(previewPkg.id);
                  }
                  setPreviewPkg(null);
                }}
                className="rounded-xl bg-[#c94f83] px-5 py-2 text-sm font-bold text-white hover:bg-[#b53e71] cursor-pointer"
              >
                {selectedIds.includes(previewPkg.id) ? 'Đã có trong đơn' : 'Chọn gói này'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Poster Zoom Modal */}
      {showPosterModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Phóng to bảng giá @_capy.npnhien_"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2e2328]/60 p-4 backdrop-blur-xs"
          onClick={() => setShowPosterModal(false)}
        >
          <div
            className="relative max-h-[92vh] max-w-md overflow-hidden rounded-2xl bg-white p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Đóng ảnh bảng giá"
              onClick={() => setShowPosterModal(false)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#4d363d] shadow-md hover:bg-[#fff0f6] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <img
              src="/assets/aistudio/image_cecd1210.png"
              alt="Bảng giá Bản đồ sao và Thần số học của @_capy.npnhien_"
              referrerPolicy="no-referrer"
              className="max-h-[86vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};
