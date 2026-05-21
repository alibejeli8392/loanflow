import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { getChartColors } from '../utils/chartColors';

const GREEN = '#10B981';

function formatRevenue(value) {
  if (value >= 1000) return `$${Math.round(value / 1000)}K`;
  return `$${value}`;
}

export default function RevenueOverTimeChart({ isDark, data, activePeriod }) {
  const COLORS = getChartColors(isDark);

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
      <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-gray-100">
        Revenue Over Time
      </h2>
      <div key={activePeriod} className="animate-fade-up h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={GREEN} stopOpacity={isDark ? 0.35 : 0.25} />
                <stop offset="100%" stopColor={GREEN} stopOpacity={isDark ? 0.05 : 0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: COLORS.axis }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: COLORS.axis }}
              axisLine={false}
              tickLine={false}
              width={48}
              tickFormatter={formatRevenue}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: COLORS.tooltip.bg,
                border: `1px solid ${COLORS.tooltip.border}`,
                color: COLORS.tooltip.text,
                borderRadius: '8px',
                fontSize: 12,
              }}
              formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Revenue']}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke={GREEN}
              strokeWidth={2}
              fill="url(#revenueGradient)"
              dot={false}
              activeDot={{
                r: 4,
                fill: GREEN,
                stroke: COLORS.activeDotStroke,
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
