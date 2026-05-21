import { memo, useCallback } from 'react';
import {
  Home,
  BarChart2,
  Globe,
  FileText,
  Users,
  PieChart,
  Bell,
  Settings,
  ChevronDown,
} from 'lucide-react';
import { navItems } from '../data/appConfig';

const iconMap = {
  Home,
  BarChart2,
  Globe,
  FileText,
  Users,
  PieChart,
  Bell,
  Settings,
};

function LoanFlowLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect width="28" height="28" rx="6" fill="#4F6EF7" />
      <path
        d="M8 18V10h3.2c2.1 0 3.4 1.1 3.4 2.8 0 1.7-1.3 2.8-3.4 2.8H10.4V18H8zm2.4-4.6h.8c1 0 1.6-.5 1.6-1.3s-.6-1.3-1.6-1.3h-.8v2.6zm6.2 4.6l2.4-8h2.2l2.4 8h-2.3l-.4-1.4h-2l-.4 1.4h-2.3zm3.5-3.2l-.7-2.4-.7 2.4h1.4z"
        fill="white"
      />
    </svg>
  );
}

function Sidebar({ activePage, setActivePage, isOpen, onClose }) {
  const handleNavClick = useCallback(
    (page) => {
      if (!page) return;
      setActivePage(page);
      onClose?.();
    },
    [setActivePage, onClose],
  );

  return (
    <>
      <div
        role="presentation"
        aria-hidden={!isOpen}
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-black/50 transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        className={`fixed top-0 left-0 z-40 flex h-full flex-col bg-[#0F172A] text-white transition-all duration-300 ease-in-out dark:bg-gray-900 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } w-[200px] md:w-16 md:translate-x-0 lg:w-[200px]`}
      >
        <div className="flex items-center justify-center gap-2.5 px-3 py-6 md:px-2 lg:justify-start lg:px-5">
          <LoanFlowLogo />
          <span className="text-lg font-bold tracking-tight md:hidden lg:block dark:text-gray-100">
            LoanFlow
          </span>
        </div>

        <nav className="flex flex-1 flex-col gap-0.5 px-2 md:px-2 lg:px-3" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive = item.page && activePage === item.page;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.page)}
                disabled={!item.page}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex w-full items-center gap-3 rounded-lg border-l-2 py-2.5 text-left text-sm font-medium transition-colors md:justify-center md:gap-0 md:px-0 lg:justify-start lg:gap-3 lg:px-0 ${
                  isActive
                    ? 'border-[#4F6EF7] bg-[#1E3A5F] pl-[10px] text-white md:pl-0 lg:pl-[10px] dark:border-blue-500 dark:bg-blue-600/20 dark:text-blue-400'
                    : 'border-transparent pl-3 text-slate-300 hover:bg-white/5 hover:text-white md:pl-0 lg:pl-3 disabled:cursor-default disabled:opacity-60 dark:text-gray-400 dark:hover:bg-gray-800/60 dark:hover:text-gray-100'
                }`}
              >
                <div className="group relative flex justify-center lg:justify-start">
                  <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  <span
                    className="pointer-events-none absolute top-1/2 left-full z-50 ml-2 hidden -translate-y-1/2 rounded-md bg-gray-900 px-2 py-1 text-xs whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100 md:block lg:hidden"
                  >
                    {item.label}
                  </span>
                </div>
                <span className="truncate md:hidden lg:block">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 px-2 py-4 md:px-2 lg:px-4 dark:border-gray-800">
          <button
            type="button"
            aria-label="User account menu"
            className="flex w-full items-center justify-center gap-3 rounded-lg bg-transparent p-1 text-left transition-colors hover:bg-white/5 md:justify-center lg:justify-start dark:hover:bg-gray-800/60"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#4F6EF7] text-xs font-semibold">
              AM
            </div>
            <div className="min-w-0 flex-1 md:hidden lg:block">
              <p className="truncate text-sm font-medium dark:text-gray-100">Alex Morgan</p>
              <p className="truncate text-xs text-slate-400 dark:text-gray-500">
                admin@loanflow.com
              </p>
            </div>
            <ChevronDown
              size={16}
              className="hidden shrink-0 text-slate-400 md:hidden lg:block dark:text-gray-500"
              aria-hidden="true"
            />
          </button>
        </div>
      </aside>
    </>
  );
}

export default memo(Sidebar);
