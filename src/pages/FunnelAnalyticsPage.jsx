import { useEffect, useMemo, useState } from 'react';
import TopBar from '../components/TopBar';
import KPICard from '../components/KPICard';
import DailyVisitorsChart from '../components/DailyVisitorsChart';
import LoanPurposeChart from '../components/LoanPurposeChart';
import FunnelOverview from '../components/FunnelOverview';
import { fetchPeriodData } from '../api/analytics';
import { buildKpiCards, mapDailyVisitors } from '../utils/analyticsHelpers';

export default function FunnelAnalyticsPage({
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

  const dailyVisitors = useMemo(
    () => (periodData ? mapDailyVisitors(periodData.dailyVisitors) : []),
    [periodData],
  );

  const dateRange = periodData?.dateRange ?? '';

  return (
    <>
      <TopBar
        title="Funnel Analytics"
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
        <p className="text-sm text-gray-500 dark:text-gray-400">Loading analytics…</p>
      ) : (
        periodData && (
          <>
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {kpiCards.map((card) => (
                <KPICard
                  key={card.id}
                  card={card}
                  isDark={isDark}
                  activePeriod={activePeriod}
                />
              ))}
            </div>

            <div className="mb-6 flex flex-col gap-4 lg:flex-row">
              <div className="w-full lg:w-[65%]">
                <DailyVisitorsChart
                  isDark={isDark}
                  data={dailyVisitors}
                  activePeriod={activePeriod}
                />
              </div>
              <div className="w-full lg:w-[35%]">
                <LoanPurposeChart isDark={isDark} activePeriod={activePeriod} />
              </div>
            </div>

            <FunnelOverview
              funnelData={periodData.funnel}
              activePeriod={activePeriod}
              isDark={isDark}
            />
          </>
        )
      )}
    </>
  );
}
