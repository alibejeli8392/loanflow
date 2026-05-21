import { Calendar, Sun, Moon, Menu } from 'lucide-react';
import { filterPills } from '../data/appConfig';

export default function TopBar({
  title = 'Funnel Analytics',
  isDark,
  toggleDarkMode,
  activePeriod,
  setActivePeriod,
  dateRange,
  headerActions,
  onMenuClick,
}) {
  return (
    <header className="-mx-4 mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-transparent bg-[#F8FAFC] px-4 pb-6 md:-mx-8 md:px-8 dark:border-gray-800 dark:bg-gray-900">
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="mr-2 rounded-lg p-2 transition-colors hover:bg-gray-100 md:hidden dark:hover:bg-gray-800"
        >
          <Menu size={20} />
        </button>
        <h1 className="truncate text-xl font-bold text-slate-900 md:text-[22px] dark:text-gray-100">
          {title}
        </h1>
      </div>

      <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:gap-3">
        <button
          type="button"
          aria-label={`Date range: ${dateRange || 'Select period'}`}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm hover:border-slate-300 md:px-4 dark:border-gray-700/50 dark:bg-gray-800 dark:text-gray-100 dark:hover:border-gray-600 dark:hover:bg-gray-700/40"
        >
          <Calendar size={16} className="text-slate-500 dark:text-gray-400" aria-hidden="true" />
          <span key={activePeriod} className="hidden animate-fade-up md:inline">
            {dateRange}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleDarkMode}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all ${
            isDark
              ? 'bg-gray-700 shadow-[0_0_12px_rgba(250,204,21,0.15)] hover:bg-gray-600'
              : 'bg-gray-100 hover:bg-gray-200'
          }`}
        >
          {isDark ? (
            <Sun size={18} className="text-yellow-400" />
          ) : (
            <Moon size={18} className="text-gray-600" />
          )}
        </button>

        {headerActions}

        <select
          value={activePeriod}
          onChange={(e) => setActivePeriod(e.target.value)}
          aria-label="Select time period"
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm md:hidden dark:border-gray-700/50 dark:bg-gray-800 dark:text-gray-100"
        >
          {filterPills.map((pill) => (
            <option key={pill} value={pill}>
              {pill}
            </option>
          ))}
        </select>

        <div className="hidden items-center rounded-lg border border-slate-200 bg-white p-1 shadow-sm md:flex dark:border-gray-700/50 dark:bg-gray-800">
          {filterPills.map((pill) => (
            <button
              key={pill}
              type="button"
              onClick={() => setActivePeriod(pill)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                activePeriod === pill
                  ? 'bg-[#4F6EF7] text-white'
                  : 'text-slate-600 hover:bg-slate-50 dark:text-gray-400 dark:hover:bg-gray-700/40'
              }`}
            >
              {pill}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
