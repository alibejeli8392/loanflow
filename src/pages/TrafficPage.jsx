import { ArrowDown, ArrowUp } from 'lucide-react';
import TopBar from '../components/TopBar';
import TrafficBySourceChart from '../components/TrafficBySourceChart';
import DeviceBreakdownChart from '../components/DeviceBreakdownChart';
import ReferralSourcesTable from '../components/ReferralSourcesTable';
import { trafficKpis } from '../data/trafficData';

function TrafficKPICard({ card }) {
  const isUp = card.footer.direction === 'up';

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
      <p className="text-sm font-medium text-slate-500 dark:text-gray-400">{card.label}</p>
      <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums dark:text-gray-100">
        {card.value}
      </p>
      <div className="mt-3 flex items-center gap-1 text-xs font-medium">
        {isUp ? (
          <ArrowUp size={14} className="text-emerald-600 dark:text-emerald-500" />
        ) : (
          <ArrowDown size={14} className="text-emerald-600 dark:text-emerald-500" />
        )}
        <span className="text-emerald-600 dark:text-emerald-500">{card.footer.text}</span>
      </div>
    </div>
  );
}

export default function TrafficPage({
  isDark,
  toggleDarkMode,
  activePeriod,
  setActivePeriod,
  dateRange,
  onMenuClick,
}) {
  return (
    <>
      <TopBar
        title="Traffic"
        isDark={isDark}
        toggleDarkMode={toggleDarkMode}
        activePeriod={activePeriod}
        setActivePeriod={setActivePeriod}
        dateRange={dateRange}
        onMenuClick={onMenuClick}
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {trafficKpis.map((card) => (
          <TrafficKPICard key={card.id} card={card} />
        ))}
      </div>

      <div className="mb-6 flex flex-col gap-4 lg:flex-row">
        <div className="w-full lg:w-[60%]">
          <TrafficBySourceChart isDark={isDark} activePeriod={activePeriod} />
        </div>
        <div className="w-full lg:w-[40%]">
          <DeviceBreakdownChart isDark={isDark} activePeriod={activePeriod} />
        </div>
      </div>

      <ReferralSourcesTable activePeriod={activePeriod} />
    </>
  );
}
