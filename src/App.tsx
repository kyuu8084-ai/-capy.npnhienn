/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { BookingSection, type SavedOrder } from './components/BookingSection';
import { Header, type MainSection } from './components/Header';
import { HomeSection } from './components/HomeSection';
import { InteractiveReadings } from './components/InteractiveReadings';
import { PackageCatalog } from './components/PackageCatalog';
import { RoamingCapybara } from './components/RoamingCapybara';
import { PACKAGES } from './data/divinationData';

const STORAGE_KEY = 'nhiensushi_orders_v2';

export interface CustomerInfoState {
  platform: 'Instagram' | 'Facebook' | 'TikTok';
  account: string;
  replyFormat: 'voice' | 'text';
  birth: string;
  time: string;
  unknownTime: boolean;
  place: string;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<MainSection>('home');
  const [capyPaused, setCapyPaused] = useState<boolean>(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [predictionCount, setPredictionCount] = useState<number>(0);
  const [isRush, setIsRush] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>('');
  const [customerInfo, setCustomerInfo] = useState<CustomerInfoState>({
    platform: 'Instagram',
    account: '',
    replyFormat: 'voice',
    birth: '',
    time: '',
    unknownTime: false,
    place: '',
  });
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [orders, setOrders] = useState<SavedOrder[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedOrder[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const showToast = (message: string) => {
    setToastMsg(message);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === message ? null : prev));
    }, 2400);
  };

  const handleSelectSection = (section: MainSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalAmount = useMemo(() => {
    const packagesSum = PACKAGES.reduce(
      (sum, pkg) => (selectedIds.includes(pkg.id) ? sum + pkg.price : sum),
      0
    );
    const subtotal = packagesSum + predictionCount * 15000;
    return isRush ? subtotal * 2 : subtotal;
  }, [selectedIds, predictionCount, isRush]);

  const selectedCount = selectedIds.length + (predictionCount > 0 ? 1 : 0);

  const handleTogglePackage = (id: string) => {
    const pkg = PACKAGES.find((p) => p.id === id);
    setSelectedIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        return prev.filter((item) => item !== id);
      }
      if (pkg) {
        showToast(`Đã thêm "${pkg.name}" vào đơn xem ♡`);
      }
      return [...prev, id];
    });
  };

  const handleSelectPackageById = (id: string) => {
    const pkg = PACKAGES.find((p) => p.id === id);
    setSelectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    if (pkg) {
      showToast(`Đã chọn "${pkg.name}". Mời bạn kiểm tra thông tin đặt lịch nhé!`);
    }
    handleSelectSection('booking');
  };

  const handleAppendQuestionToNotes = (question: string) => {
    setNotes((prev) => {
      if (prev.includes(question)) return prev;
      return prev.trim() ? `${prev.trim()}\n- ${question}` : `- ${question}`;
    });
    setPredictionCount((prev) => (prev === 0 ? 1 : prev));
    showToast('Đã thêm câu hỏi 15k vào ghi chú đặt lịch ♡');
  };

  return (
    <div className="min-h-screen flex flex-col text-[#4d363d]">
      <Header
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        totalAmount={totalAmount}
        selectedCount={selectedCount}
      />

      <main className="flex-1">
        {activeSection === 'home' && (
          <HomeSection
            onNavigate={handleSelectSection}
            customerInfo={customerInfo}
            onChangeCustomerInfo={setCustomerInfo}
            capyPaused={capyPaused}
          />
        )}

        {activeSection === 'pricing' && (
          <PackageCatalog
            selectedIds={selectedIds}
            onTogglePackage={handleTogglePackage}
            predictionCount={predictionCount}
            onChangePredictionCount={setPredictionCount}
            isRush={isRush}
            onToggleRush={() => setIsRush((prev) => !prev)}
            onJumpToBooking={() => handleSelectSection('booking')}
          />
        )}

        {activeSection === 'features' && (
          <InteractiveReadings
            onSelectPackageById={handleSelectPackageById}
            onAppendQuestionToNotes={handleAppendQuestionToNotes}
            capyPaused={capyPaused}
            onToggleCapyPause={() => setCapyPaused((prev) => !prev)}
          />
        )}

        {activeSection === 'booking' && (
          <BookingSection
            selectedIds={selectedIds}
            predictionCount={predictionCount}
            isRush={isRush}
            totalAmount={totalAmount}
            notes={notes}
            onChangeNotes={setNotes}
            customerInfo={customerInfo}
            onChangeCustomerInfo={setCustomerInfo}
            orders={orders}
            onSaveOrder={(newOrder) => {
              setOrders((prev) => [newOrder, ...prev]);
              showToast(`Đã tạo phiếu đơn ${newOrder.id} thành công!`);
            }}
            onClearHistory={() => {
              setOrders([]);
              showToast('Đã xóa lịch sử đơn trên trình duyệt.');
            }}
            onJumpToPackages={() => handleSelectSection('pricing')}
          />
        )}
      </main>

      <footer className="border-t border-[#f4d4df] bg-white py-8 pb-20">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-4 px-4 text-center text-xs text-[#886d76] sm:flex-row sm:px-6 sm:text-left">
          <p>
            Instagram chính thức:{' '}
            <span className="text-sm font-extrabold text-[#c94f83]">@_capy.npnhien_</span> — Bản đồ
            sao, Thần số học &amp; Tarot Capybara hồng
          </p>
          <p>
            Nội dung chiêm tinh, thần số học và tarot mang tính tham khảo, lắng nghe bản thân.
          </p>
        </div>
      </footer>

      {/* Single 3D Pink Capybara running lon-ton around the site */}
      <RoamingCapybara
        isPaused={capyPaused}
        onTogglePause={() => setCapyPaused((prev) => !prev)}
      />

      {/* Non-blocking confirmation toast */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 z-50 max-w-sm rounded-2xl border border-[#f0bed0] bg-white px-4 py-3 text-sm font-semibold text-[#4d363d] shadow-lg"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
