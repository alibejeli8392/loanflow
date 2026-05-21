import { ArrowDown, ArrowUp, Minus, Globe } from 'lucide-react';
import { referralSources as defaultReferralSources } from '../data/trafficData';

function TrendIcon({ trend }) {
  if (trend === 'up') {
    return <ArrowUp size={14} className="text-emerald-500" />;
  }
  if (trend === 'down') {
    return <ArrowDown size={14} className="text-red-500" />;
  }
  return <Minus size={14} className="text-gray-400" />;
}

export default function ReferralSourcesTable({
  activePeriod,
  sources = defaultReferralSources,
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
      <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-gray-100">
        Top Referral Sources
      </h2>
      {sources.length === 0 ? (
        <div className="empty-state flex flex-col items-center py-12 text-center">
          <Globe size={24} className="mb-3 text-gray-300 dark:text-gray-600" />
          <p className="text-sm text-gray-400">No referral data available</p>
          <p className="mt-1 text-xs text-gray-300 dark:text-gray-500">
            Data will appear once traffic is tracked
          </p>
        </div>
      ) : (
        <div key={activePeriod} className="animate-fade-up overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                {['Source', 'Sessions', 'Bounce Rate', 'Avg. Time', 'Trend'].map((col) => (
                  <th
                    key={col}
                    className="pb-3 text-left text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sources.map((row) => (
                <tr
                  key={row.source}
                  className="border-b border-gray-100 transition-colors last:border-0 hover:bg-gray-50 dark:border-gray-700/50 dark:hover:bg-gray-800/50"
                >
                  <td className="py-3.5 text-sm font-medium text-slate-900 dark:text-gray-100">
                    {row.source}
                  </td>
                  <td className="py-3.5 text-sm tabular-nums text-slate-700 dark:text-gray-300">
                    {row.sessions.toLocaleString()}
                  </td>
                  <td className="py-3.5 text-sm tabular-nums text-slate-700 dark:text-gray-300">
                    {row.bounceRate}
                  </td>
                  <td className="py-3.5 text-sm tabular-nums text-slate-700 dark:text-gray-300">
                    {row.avgTime}
                  </td>
                  <td className="py-3.5">
                    <TrendIcon trend={row.trend} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
