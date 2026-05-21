import { useEffect, useMemo, useState } from 'react';
import { Calendar, Sun, Moon, ArrowUp, Activity, Menu } from 'lucide-react';
import KPICard from '../components/KPICard';
import RevenueOverTimeChart from '../components/RevenueOverTimeChart';
import ApplicationStatusChart from '../components/ApplicationStatusChart';
import { fetchPeriodData } from '../api/analytics';
import { filterPills } from '../data/appConfig';
import { buildKpiCards } from '../utils/analyticsHelpers';
import {
  revenueOverTime,
  recentActivity,
  quickStats,
  getGreeting,
} from '../data/overviewData';

function OverviewHeader({
  isDark,
  toggleDarkMode,
  activePeriod,
  setActivePeriod,
  dateRange,
  onMenuClick,
}) {
  const greeting = getGreeting();

  return (
    <header className="-mx-4 mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-transparent bg-[#F8FAFC] px-4 pb-6 md:-mx-8 md:px-8 dark:border-gray-800 dark:bg-gray-900">
      <div className="flex min-w-0 items-start gap-2">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="mt-0.5 rounded-lg p-2 transition-colors hover:bg-gray-100 md:hidden dark:hover:bg-gray-800"
        >
          <Menu size={20} />
        </button>
        <div className="min-w-0">
          <h1 className="text-xl font-bold text-slate-900 md:text-[22px] dark:text-gray-100">
            {greeting}, Alex 👋
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Here&apos;s what&apos;s happening with LoanFlow today.
          </p>
        </div>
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

function QuickStatRow({ stat }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-3.5 last:border-0 dark:border-gray-700/50">
      <span className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</span>
      <div className="flex items-center gap-2 text-right">
        <span className="text-sm font-semibold tabular-nums text-gray-900 dark:text-gray-100">
          {stat.value}
        </span>
        <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
          {stat.indicator === 'up' && (
            <ArrowUp size={12} className="text-emerald-500" />
          )}
          {stat.trend}
        </span>
      </div>
    </div>
  );
}

export default function OverviewPage({
  isDark,
  toggleDarkMode,
  activePeriod,
  setActivePeriod,
  onMenuClick,
}) {
  const [periodData, setPeriodData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchPeriodData(activePeriod);
        if (!cancelled) setPeriodData(data);
      } catch (err) {
        if (!cancelled) {
          setError(err.message ?? 'Failed to load analytics');
          setPeriodData(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [activePeriod]);

  const kpiCards = useMemo(
    () => (periodData ? buildKpiCards(periodData) : []),
    [periodData],
  );

  const dateRange = periodData?.dateRange ?? '';

  return (
    <>
      <OverviewHeader
        isDark={isDark}
        toggleDarkMode={toggleDarkMode}
        activePeriod={activePeriod}
        setActivePeriod={setActivePeriod}
        dateRange={dateRange}
        onMenuClick={onMenuClick}
      />

      {error && (
        <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-400">
          {error}
        </p>
      )}

      {loading ? (
        <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">Loading analytics…</p>
      ) : (
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpiCards.map((card) => (
            <KPICard key={card.id} card={card} isDark={isDark} activePeriod={activePeriod} />
          ))}
        </div>
      )}

      <div className="mb-6 flex flex-col gap-4 lg:flex-row">
        <div className="w-full lg:w-[65%]">
          <RevenueOverTimeChart
            isDark={isDark}
            data={revenueOverTime}
            activePeriod={activePeriod}
          />
        </div>
        <div className="w-full lg:w-[35%]">
          <ApplicationStatusChart isDark={isDark} activePeriod={activePeriod} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
          <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-gray-100">
            Recent Activity
          </h2>
          {recentActivity.length === 0 ? (
            <div className="empty-state flex flex-col items-center py-10 text-center">
              <Activity size={24} className="mb-3 text-gray-300 dark:text-gray-600" />
              <p className="text-sm text-gray-400">No recent activity</p>
            </div>
          ) : (
            <ul>
              {recentActivity.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 border-b border-gray-100 py-3.5 last:border-0 dark:border-gray-700/50"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-base ${item.iconBg}`}
                  >
                    {item.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {item.text}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
          <h2 className="mb-2 text-base font-semibold text-slate-900 dark:text-gray-100">
            Quick Stats
          </h2>
          <div>
            {quickStats.map((stat) => (
              <QuickStatRow key={stat.label} stat={stat} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
