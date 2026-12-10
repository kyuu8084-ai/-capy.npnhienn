import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  History,
  Instagram,
  Trash2,
  X,
} from 'lucide-react';
import type { CustomerInfoState } from '../App';
import { PACKAGES } from '../data/divinationData';
import { formatVND, parseVietnameseDate } from '../utils/divinationMath';
import { generateOrderCardDataUrl } from '../utils/orderCardImage';

export interface SavedOrder {
  id: string;
  createdAt: string;
  packages: string[];
  predictionCount: number;
  isRush: boolean;
  platform: string;
  account: string;
  replyFormat?: 'voice' | 'text';
  birth: string;
  time: string;
  place: string;
  notes: string;
  total: number;
}

interface BookingSectionProps {
  selectedIds: string[];
  predictionCount: number;
  isRush: boolean;
  totalAmount: number;
  notes: string;
  onChangeNotes: (val: string) => void;
  customerInfo: CustomerInfoState;
  onChangeCustomerInfo: React.Dispatch<React.SetStateAction<CustomerInfoState>>;
  orders: SavedOrder[];
  onSaveOrder: (order: SavedOrder) => void;
  onClearHistory: () => void;
  onJumpToPackages: () => void;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedIds,
  predictionCount,
  isRush,
  totalAmount,
  notes,
  onChangeNotes,
  customerInfo,
  onChangeCustomerInfo,
  orders,
  onSaveOrder,
  onClearHistory,
  onJumpToPackages,
}) => {
  const { platform, account, replyFormat, birth, time, unknownTime, place } = customerInfo;
  const [formError, setFormError] = useState('');
  const [activeReceipt, setActiveReceipt] = useState<SavedOrder | null>(null);
  const [receiptImageUrl, setReceiptImageUrl] = useState<string>('');
  const [downloadedImage, setDownloadedImage] = useState(false);
  const [copiedMemo, setCopiedMemo] = useState(false);
  const [copiedShopIg, setCopiedShopIg] = useState(false);

  useEffect(() => {
    if (!activeReceipt) {
      setReceiptImageUrl('');
      setDownloadedImage(false);
      return;
    }
    setReceiptImageUrl(generateOrderCardDataUrl(activeReceipt));
    setDownloadedImage(false);
  }, [activeReceipt]);

  const selectedPackages = PACKAGES.filter((p) => selectedIds.includes(p.id));
  const needsBirthTime = selectedPackages.some((p) => p.requiresBirthTime);

  const handleCopyShopIg = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('@_capy.npnhien_').catch(() => {});
    }
    setCopiedShopIg(true);
    window.setTimeout(() => setCopiedShopIg(false), 1800);
  };

  const handleToggleUnknownTime = () => {
    onChangeCustomerInfo((prev) => {
      const next = !prev.unknownTime;
      return {
        ...prev,
        unknownTime: next,
        time: next ? 'Chưa rõ giờ sinh (cần tư vấn thêm)' : '',
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (selectedPackages.length === 0 && predictionCount === 0) {
      setFormError('Bạn hãy chọn ít nhất một gói dịch vụ hoặc số câu Dự đoán bên Mục Bảng giá nhé ♡');
      return;
    }

    if (predictionCount > 0 && predictionCount < 3 && selectedPackages.length === 0) {
      setFormError('Gói Dự đoán tương lai (15k/câu) khi đặt lẻ cần tối thiểu 3 câu ạ.');
      return;
    }

    if (!account.trim()) {
      setFormError('Vui lòng nhập @ID tài khoản của bạn để shop gửi phần trả lời qua nhé.');
      return;
    }

    if (!parseVietnameseDate(birth)) {
      setFormError('Ngày sinh cần đúng định dạng DD/MM/YYYY (ví dụ: 07/01/2003).');
      return;
    }

    if (!time.trim()) {
      setFormError('Vui lòng nhập giờ sinh (hoặc bấm "Chưa rõ giờ sinh?" nếu bạn xem Thần số học/Tarot).');
      return;
    }

    if (!place.trim()) {
      setFormError('Vui lòng nhập nơi sinh (Tỉnh / Thành phố).');
      return;
    }

    const order: SavedOrder = {
      id: `CN-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toLocaleString('vi-VN'),
      packages: selectedPackages.map((p) => p.name),
      predictionCount,
      isRush,
      platform,
      account: account.trim().replace(/^@/, ''),
      replyFormat,
      birth: birth.trim(),
      time: time.trim(),
      place: place.trim(),
      notes: notes.trim(),
      total: totalAmount,
    };

    onSaveOrder(order);
    setActiveReceipt(order);
  };

  const copyTransferContent = (order: SavedOrder) => {
    const memo = `CAPYNPNHIEN ${order.account} ${order.id}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(memo).catch(() => {});
    }
    setCopiedMemo(true);
    window.setTimeout(() => setCopiedMemo(false), 1800);
  };

  const handleDownloadOrderImage = () => {
    if (!activeReceipt || !receiptImageUrl) return;
    const link = document.createElement('a');
    link.href = receiptImageUrl;
    link.download = `phieu-yeu-cau-${activeReceipt.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloadedImage(true);
  };

  return (
    <section className="mx-auto max-w-[1160px] px-4 pb-24 pt-8 sm:px-6 sm:pt-12">
      {/* HUGE INSTAGRAM SHOP HANDLE CARD ("tên ig bự chà bá") */}
      <div className="mb-8 rounded-3xl border-2 border-[#f2a8c2] bg-linear-to-r from-[#ffeef4] via-[#fff7fa] to-[#fff9ea] p-6 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-xs font-bold text-[#a34568]">
              <Instagram className="h-4 w-4 shrink-0 text-[#c94f83]" aria-hidden="true" />
              <span>NHẮN TIN &amp; NHẬN TRẢ LỜI QUA VOICE HOẶC TIN NHẮN TỪ INSTAGRAM SHOP</span>
            </p>
            <p className="font-display mt-1 break-all text-3xl font-extrabold tracking-tight text-[#c94f83] sm:text-4xl">
              @_capy.npnhien_
            </p>
            <p className="mt-2 text-sm text-[#6b4f58]">
              Chỉ cần nhập @ID tài khoản bên dưới rồi tải ảnh phiếu gửi qua IG{' '}
              <span className="font-bold text-[#c94f83]">@_capy.npnhien_</span> nhé ♡
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.instagram.com/_capy.npnhien_?dmpr=N2Y0OXVnZXQ5Mzho&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl bg-[#c94f83] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#b53e71] whitespace-nowrap"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Mở Instagram @_capy.npnhien_</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyShopIg}
              className="inline-flex items-center gap-2 rounded-2xl border border-[#e7b7ca] bg-white px-4 py-3.5 text-sm font-bold text-[#c94f83] transition-colors hover:bg-[#fff2f7] whitespace-nowrap cursor-pointer"
            >
              {copiedShopIg ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Đã chép @_capy.npnhien_</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Chép tên IG</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Form WITHOUT EMAIL */}
        <div className="min-w-0 rounded-3xl border border-[#f4d4df] bg-white p-6 sm:p-8 lg:col-span-7">
          <p className="text-sm font-semibold text-[#c94f83]">
            Mục 04 · Điền thông tin sinh &amp; Đặt lịch
          </p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#4d363d]">
            Thông tin khách đặt gói
          </h1>
          <p className="mt-1.5 text-sm text-[#765b64]">
            Các mục có dấu * là bắt buộc. Shop sẽ liên hệ &amp; trả lời trực tiếp bằng Voice hoặc
            Đọc tin nhắn qua tài khoản mạng xã hội của bạn.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <span className="block text-sm font-semibold text-[#4d363d]">
                Nền tảng bạn dùng để nhận kết quả *
              </span>
              <div className="mt-2 grid grid-cols-3 gap-2.5">
                {(['Instagram', 'Facebook', 'TikTok'] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => onChangeCustomerInfo((prev) => ({ ...prev, platform: item }))}
                    className={`rounded-xl border px-3 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                      platform === item
                        ? 'border-[#c94f83] bg-[#fff2f7] text-[#c94f83]'
                        : 'border-[#e7cdd6] bg-white text-[#5d4850] hover:border-[#d3a7b7]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#4d363d]">
                Chọn 1 trong 2 cách trả lời *
              </span>
              <div
                role="radiogroup"
                aria-label="Chọn 1 trong 2 cách trả lời"
                className="mt-2 grid gap-3 sm:grid-cols-2"
              >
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
                      desc: 'Shop nhắn tin giải mã từng phần để bạn đọc lại',
                    },
                  ] as const
                ).map((opt) => {
                  const checked = replyFormat === opt.id;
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

            <div>
              <label
                htmlFor="booking-account"
                className="block text-sm font-semibold text-[#4d363d]"
              >
                Tên tài khoản / @ID {platform} của bạn *
              </label>
              <input
                id="booking-account"
                type="text"
                value={account}
                onChange={(e) =>
                  onChangeCustomerInfo((prev) => ({ ...prev, account: e.target.value }))
                }
                placeholder="vd: @capybara_hong (nhập đúng ID để shop tìm thấy bạn nha)"
                className="mt-1.5 w-full rounded-xl border border-[#e7c5d2] px-4 py-3 text-sm outline-none focus:border-[#c94f83] focus:ring-2 focus:ring-[#ffe6f0]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-birth"
                  className="block text-sm font-semibold text-[#4d363d]"
                >
                  Ngày / Tháng / Năm sinh *
                </label>
                <input
                  id="booking-birth"
                  type="text"
                  value={birth}
                  onChange={(e) =>
                    onChangeCustomerInfo((prev) => ({ ...prev, birth: e.target.value }))
                  }
                  placeholder="DD/MM/YYYY (vd: 07/01/2003)"
                  className="mt-1.5 w-full rounded-xl border border-[#e7c5d2] px-4 py-2.5 text-sm outline-none focus:border-[#c94f83] focus:ring-2 focus:ring-[#ffe6f0]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="booking-time"
                    className="block text-sm font-semibold text-[#4d363d]"
                  >
                    Giờ sinh *
                  </label>
                  <button
                    type="button"
                    onClick={handleToggleUnknownTime}
                    className="text-xs font-semibold text-[#4d8a99] hover:underline underline-offset-2 cursor-pointer"
                  >
                    {unknownTime ? 'Nhập lại giờ sinh' : 'Chưa rõ giờ sinh?'}
                  </button>
                </div>
                <input
                  id="booking-time"
                  type="text"
                  value={time}
                  disabled={unknownTime}
                  onChange={(e) =>
                    onChangeCustomerInfo((prev) => ({ ...prev, time: e.target.value }))
                  }
                  placeholder="VD: 14:30 hoặc khoảng 14h–15h"
                  className="mt-1.5 w-full rounded-xl border border-[#e7c5d2] px-4 py-2.5 text-sm outline-none focus:border-[#c94f83] focus:ring-2 focus:ring-[#ffe6f0] disabled:bg-[#f9f4f6] disabled:text-[#7c6d73]"
                />
              </div>
            </div>

            {unknownTime && needsBirthTime && (
              <p className="rounded-xl border border-[#ebd79e] bg-[#fffdf3] px-4 py-2.5 text-xs leading-relaxed text-[#785c1b]">
                Gói Bản đồ sao cần giờ sinh để xác định Cung Mọc &amp; 12 nhà. Nếu không có giờ sinh,
                bạn có thể chọn Thần số học Tổng quan (20k) hoặc Chi tiết (50k) nhé ♡
              </p>
            )}

            <div>
              <label
                htmlFor="booking-place"
                className="block text-sm font-semibold text-[#4d363d]"
              >
                Nơi sinh (Tỉnh / Thành phố) *
              </label>
              <input
                id="booking-place"
                type="text"
                value={place}
                onChange={(e) =>
                  onChangeCustomerInfo((prev) => ({ ...prev, place: e.target.value }))
                }
                placeholder="VD: Đà Nẵng, TP. Hồ Chí Minh, Hà Nội..."
                className="mt-1.5 w-full rounded-xl border border-[#e7c5d2] px-4 py-2.5 text-sm outline-none focus:border-[#c94f83] focus:ring-2 focus:ring-[#ffe6f0]"
              />
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-sm font-semibold text-[#4d363d]"
              >
                Ghi chú / Chủ đề muốn xem / Ngày giờ sinh người ấy (nếu xem đôi)
              </label>
              <textarea
                id="booking-notes"
                rows={4}
                value={notes}
                onChange={(e) => onChangeNotes(e.target.value)}
                placeholder="VD: Xem chủ đề tình yêu & sự nghiệp, hoặc ghi câu hỏi Dự đoán 15k/câu..."
                className="mt-1.5 w-full rounded-xl border border-[#e7c5d2] px-4 py-2.5 text-sm outline-none focus:border-[#c94f83] focus:ring-2 focus:ring-[#ffe6f0]"
              />
            </div>

            {formError && (
              <p
                role="alert"
                className="rounded-xl border border-[#f2c2ce] bg-[#fff1f4] px-4 py-3 text-sm font-medium text-[#b53253]"
              >
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#c94f83] px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-[#b53e71] cursor-pointer"
            >
              <CreditCard className="h-5 w-5" aria-hidden="true" />
              <span>Xuất ảnh phiếu yêu cầu &amp; Thanh toán IG ({formatVND(totalAmount)})</span>
            </button>
          </form>
        </div>

        {/* Right: Order Summary + Notes + History */}
        <div className="min-w-0 space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-[#f4d4df] bg-white p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#4d363d]">Đơn xem của bạn</h2>
              <button
                type="button"
                onClick={onJumpToPackages}
                className="text-xs font-bold text-[#c94f83] hover:underline cursor-pointer"
              >
                + Chọn thêm gói
              </button>
            </div>

            {selectedPackages.length === 0 && predictionCount === 0 ? (
              <p className="mt-3 text-sm text-[#7d636c]">
                Bạn chưa chọn gói xem nào. Bấm “+ Chọn thêm gói” để chọn từ bảng giá 15k–90k nhé ♡
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[#f5e4ea] text-sm">
                {selectedPackages.map((pkg) => (
                  <li key={pkg.id} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="font-medium text-[#4d363d]">{pkg.name}</span>
                    <span className="font-mono-num shrink-0 font-bold text-[#c94f83]">
                      {formatVND(pkg.price)}
                    </span>
                  </li>
                ))}
                {predictionCount > 0 && (
                  <li className="flex items-center justify-between gap-3 py-2.5">
                    <span className="font-medium text-[#4d363d]">
                      Dự đoán tương lai × {predictionCount} câu
                    </span>
                    <span className="font-mono-num shrink-0 font-bold text-[#c94f83]">
                      {formatVND(predictionCount * 15000)}
                    </span>
                  </li>
                )}
                {isRush && (
                  <li className="flex items-center justify-between py-2.5 text-[#98721c]">
                    <span className="font-medium">Ưu tiên trả kết quả gấp 24h</span>
                    <span className="font-mono-num font-bold">×2 tổng đơn</span>
                  </li>
                )}
              </ul>
            )}

            <div className="mt-4 flex items-baseline justify-between border-t border-[#f2d6e0] pt-4">
              <span className="text-sm font-semibold text-[#6f5760]">Tổng thanh toán</span>
              <span className="font-mono-num text-2xl font-bold text-[#c94f83]">
                {formatVND(totalAmount)}
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-[#f4d4df] bg-white p-6">
            <h2 className="text-lg font-bold text-[#4d363d]">Quy trình thanh toán qua Instagram</h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#5e4850]">
              <li>
                <span className="font-bold text-[#c94f83]">Bước 1 · Xuất &amp; Tải ảnh phiếu:</span>{' '}
                bấm nút tạo đơn để web xuất bảng ảnh tóm tắt đầy đủ yêu cầu của bạn rồi tải về máy.
              </li>
              <li>
                <span className="font-bold text-[#c94f83]">Bước 2 · Gửi ảnh qua IG @_capy.npnhien_:</span>{' '}
                chuyển sang Instagram chủ shop, gửi ảnh phiếu vừa tải + chuyển khoản 100% để chốt lịch.
              </li>
              <li>
                <span className="font-bold text-[#c94f83]">Trả kết quả (Voice / Đọc tin nhắn):</span>{' '}
                6–10 ngày (hoặc gấp 24h) theo đúng cách bạn đã tick chọn. Nếu nghe voice chưa rõ
                đoạn nào cứ nhắn shop giải thích lại nha ✿
              </li>
            </ul>
          </div>

          {orders.length > 0 && (
            <div className="rounded-3xl border border-[#f4d4df] bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 text-base font-bold text-[#4d363d]">
                  <History className="h-4 w-4 text-[#4d8a99]" aria-hidden="true" />
                  <span>Đơn đã tạo trên máy ({orders.length})</span>
                </h2>
                <button
                  type="button"
                  onClick={onClearHistory}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#8c7b82] hover:text-[#b53253] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Xóa lịch sử</span>
                </button>
              </div>

              <ul className="mt-3 space-y-2.5">
                {orders.slice(0, 3).map((ord) => (
                  <li
                    key={ord.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#f5e4ea] bg-[#fffbfd] px-3.5 py-2.5 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-[#4d363d] truncate">
                        {ord.id} · @{ord.account}
                      </p>
                      <p className="text-[#7c5f68] truncate">{ord.createdAt}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveReceipt(ord)}
                      className="font-mono-num shrink-0 font-bold text-[#c94f83] hover:underline cursor-pointer"
                    >
                      {formatVND(ord.total)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Generated Image Receipt & Instagram Redirect Modal */}
      {activeReceipt && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="receipt-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2e2328]/55 p-4 backdrop-blur-xs"
          onClick={() => setActiveReceipt(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#f2d6e0] bg-white p-5 shadow-xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#f5e4ea] pb-4">
              <div>
                <p className="text-xs font-semibold text-[#4d8a99]">
                  Mã đơn {activeReceipt.id} · {activeReceipt.createdAt}
                </p>
                <h3 id="receipt-modal-title" className="mt-1 text-xl font-bold text-[#c94f83]">
                  Ảnh bảng thông tin yêu cầu của bạn
                </h3>
                <p className="mt-0.5 text-xs text-[#6b4f58]">
                  Tải ảnh bên dưới về máy rồi mở Instagram{' '}
                  <span className="font-bold text-[#c94f83]">@_capy.npnhien_</span> để gửi cho chủ shop
                  &amp; thanh toán nhé ♡
                </p>
              </div>
              <button
                type="button"
                aria-label="Đóng phiếu đơn hàng"
                onClick={() => setActiveReceipt(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#ead6dd] text-[#6f6066] hover:bg-[#fff4f8] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Action Buttons: 1. Download Image -> 2. Open Instagram @_capy.npnhien_ */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleDownloadOrderImage}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-[#c94f83] bg-[#fff4f8] px-4 py-3 text-sm font-bold text-[#c94f83] transition-colors hover:bg-[#ffe4ee] cursor-pointer"
              >
                {downloadedImage ? (
                  <>
                    <Check className="h-4 w-4 text-[#267351]" aria-hidden="true" />
                    <span className="text-[#267351]">Đã tải ảnh phiếu về máy!</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>1. Tải ảnh phiếu về (.PNG)</span>
                  </>
                )}
              </button>

              <a
                href="https://www.instagram.com/_capy.npnhien_?dmpr=N2Y0OXVnZXQ5Mzho&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#c94f83] px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#b53e71]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>2. Qua IG @_capy.npnhien_ gửi chủ</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Generated PNG Card Preview */}
            {receiptImageUrl && (
              <div className="mt-4 overflow-hidden rounded-2xl border border-[#f2d0dd] bg-[#fff8fa] p-2">
                <img
                  src={receiptImageUrl}
                  alt={`Bảng thông tin đơn hàng ${activeReceipt.id} gửi @_capy.npnhien_`}
                  className="mx-auto max-h-[420px] w-auto rounded-xl object-contain shadow-xs"
                />
              </div>
            )}

            {/* Quick transfer memo copy box */}
            <div className="mt-4 rounded-xl border border-[#ebd79e] bg-[#fffdf4] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#876a22]">Số tiền thanh toán</span>
                <span className="font-mono-num text-lg font-bold text-[#c94f83]">
                  {formatVND(activeReceipt.total)}
                </span>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-3 rounded-lg border border-[#efe2bd] bg-white px-3 py-2">
                <div className="min-w-0">
                  <span className="block text-[11px] text-[#87787e]">Nội dung chuyển khoản</span>
                  <span className="font-mono-num text-xs font-bold text-[#4d363d]">
                    CAPYNPNHIEN {activeReceipt.account} {activeReceipt.id}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => copyTransferContent(activeReceipt)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#fff2f7] px-3 py-1.5 text-xs font-bold text-[#c94f83] hover:bg-[#ffe1ed] whitespace-nowrap cursor-pointer"
                >
                  {copiedMemo ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2d8a61]" aria-hidden="true" />
                      <span className="text-[#2d8a61]">Đã chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Sao chép</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveReceipt(null)}
                className="rounded-xl border border-[#e7d0d8] px-5 py-2 text-xs font-bold text-[#634851] hover:bg-[#fff4f8] cursor-pointer"
              >
                Đóng cửa sổ
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
