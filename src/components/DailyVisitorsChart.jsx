import { memo, useCallback, useMemo } from 'react';
import { Download } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { csvFilename, downloadCsv } from '../utils/exportCsv';
import { getChartColors } from '../utils/chartColors';

function getYAxisConfig(data) {
  const max = Math.max(...data.map((d) => d.visitors), 1);
  const step = max > 5000 ? 2000 : max > 2000 ? 1000 : 500;
  const yMax = Math.ceil(max / step) * step;
  const ticks = Array.from({ length: 5 }, (_, i) => Math.round((yMax / 4) * i));
  const interval = data.length > 20 ? Math.floor(data.length / 8) : data.length > 10 ? 1 : 0;

  return { yMax, ticks, interval };
}

function DailyVisitorsChart({ isDark, data, activePeriod }) {
  const COLORS = getChartColors(isDark);
  const { yMax, ticks, interval } = useMemo(() => getYAxisConfig(data), [data]);

  const handleExport = useCallback(() => {
    const headers = ['Date', 'Visitors'];
    const rows = data.map((d) => [d.date, d.visitors]);
    downloadCsv(csvFilename('loanflow-daily-visitors'), headers, rows);
  }, [data]);

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-900 dark:text-gray-100">Daily Visitors</h2>
        <button
          type="button"
          onClick={handleExport}
          aria-label="Export daily visitors as CSV"
          className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
        >
          <Download size={14} aria-hidden="true" />
        </button>
      </div>
      <div key={activePeriod} className="animate-fade-up h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="visitorsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4F6EF7" stopOpacity={isDark ? 0.35 : 0.25} />
                <stop offset="100%" stopColor="#4F6EF7" stopOpacity={isDark ? 0.05 : 0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: COLORS.axis }}
              axisLine={false}
              tickLine={false}
              interval={interval}
            />
            <YAxis
              domain={[0, yMax]}
              ticks={ticks}
              tick={{ fontSize: 11, fill: COLORS.axis }}
              axisLine={false}
              tickLine={false}
              width={48}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: COLORS.tooltip.bg,
                border: `1px solid ${COLORS.tooltip.border}`,
                color: COLORS.tooltip.text,
                borderRadius: '8px',
                fontSize: 12,
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
              formatter={(value) => [value.toLocaleString(), 'Visitors']}
            />
            <Area
              type="monotone"
              dataKey="visitors"
              stroke="#4F6EF7"
              strokeWidth={2}
              fill="url(#visitorsGradient)"
              dot={false}
              activeDot={{
                r: 4,
                fill: '#4F6EF7',
                stroke: COLORS.activeDotStroke,
                strokeWidth: 2,
              }}
              isAnimationActive
              animationDuration={400}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default memo(DailyVisitorsChart);
