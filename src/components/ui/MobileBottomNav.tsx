import React from 'react';
import { BookOpen, Home, LayoutDashboard, Scale, TrendingUp } from 'lucide-react';
import type { MainNavSection } from './Header';

interface MobileBottomNavProps {
  activeNavSection: MainNavSection;
  onSelectNavSection: (section: MainNavSection) => void;
}

const ITEMS: { id: MainNavSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'interest', label: 'Interest', icon: TrendingUp },
  { id: 'loan-emi', label: 'Loan EMI', icon: Home },
  { id: 'income-tax', label: 'Tax', icon: Scale },
  { id: 'insights', label: 'Suite', icon: LayoutDashboard },
  { id: 'learn', label: 'Learn', icon: BookOpen },
];

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeNavSection,
  onSelectNavSection,
}) => {
  return (
    <nav
      aria-label="Mobile calculator navigation"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden border-t border-[#6366F1]/30 bg-[#080D1B]/92 backdrop-blur-xl no-print"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto grid max-w-md grid-cols-5 h-14">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isCurrent = activeNavSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={isCurrent ? 'page' : undefined}
              onClick={() => onSelectNavSection(item.id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors cursor-pointer ${
                isCurrent ? 'text-[#38BDF8] font-semibold' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              {isCurrent && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-0.5 w-8 rounded-full bg-[#38BDF8]"
                />
              )}
              <Icon className={`h-4 w-4 ${isCurrent ? 'text-[#06B6D4]' : ''}`} aria-hidden="true" />
              <span className="truncate max-w-full px-1">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
