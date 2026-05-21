import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { applicationStatusBreakdown } from '../data/overviewData';
import { getChartColors } from '../utils/chartColors';

export default function ApplicationStatusChart({ isDark, activePeriod }) {
  const COLORS = getChartColors(isDark);

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
      <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-gray-100">
        Application Status
      </h2>
      <div key={activePeriod} className="animate-fade-up flex flex-col items-center">
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={applicationStatusBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
                isAnimationActive
                animationDuration={400}
                stroke={COLORS.pieStroke}
                strokeWidth={2}
              >
                {applicationStatusBreakdown.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="mt-2 w-full space-y-2.5">
          {applicationStatusBreakdown.map((item) => (
            <li
              key={item.name}
              className="flex items-center justify-between rounded-lg px-1 py-0.5 text-sm dark:bg-gray-700/40"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-slate-700 dark:text-gray-400">{item.name}</span>
              </div>
              <span className="font-semibold text-slate-900 dark:text-gray-100">
                {item.value}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
