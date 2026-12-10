import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { formatVND } from '../utils/divinationMath';

export type MainSection = 'home' | 'pricing' | 'features' | 'booking';

interface HeaderProps {
  activeSection: MainSection;
  onSelectSection: (section: MainSection) => void;
  totalAmount: number;
  selectedCount: number;
}

const NAV_ITEMS: { id: MainSection; label: string }[] = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'pricing', label: 'Bảng giá' },
  { id: 'features', label: 'Tư vấn gói' },
  { id: 'booking', label: 'Đặt lịch' },
];

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onSelectSection,
  totalAmount,
  selectedCount,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-[#f4d4df] bg-[#fff8fa]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectSection('home')}
          className="font-display text-xl font-bold tracking-tight text-[#c94f83] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c94f83]"
        >
          @_capy.npnhien_
        </button>

        {/* Zone 2: 4 concise single-line section tabs */}
        <nav
          aria-label="4 mục chính"
          className="hidden md:flex items-center gap-6 text-sm font-semibold"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors underline-offset-8 ${
                  active
                    ? 'text-[#c94f83] underline decoration-2'
                    : 'text-[#634851] hover:text-[#c94f83]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onSelectSection('booking')}
            className="inline-flex items-center gap-2 rounded-full bg-[#c94f83] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#b53e71] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c94f83]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {selectedCount > 0 ? `Đặt gói · ${formatVND(totalAmount)}` : 'Đặt lịch IG'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile 4-tab switcher strip */}
      <nav
        aria-label="Chọn 4 mục trên di động"
        className="flex md:hidden border-t border-[#f6dde6] bg-[#fffafd] px-2 py-1.5"
      >
        {NAV_ITEMS.map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`flex-1 rounded-lg py-1.5 text-center text-xs font-semibold whitespace-nowrap cursor-pointer ${
                active ? 'bg-[#ffe5ef] text-[#c94f83]' : 'text-[#6c525b]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
