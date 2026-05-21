import { Download } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  LabelList,
  ResponsiveContainer,
} from 'recharts';
import { trafficBySource } from '../data/trafficData';
import { getChartColors } from '../utils/chartColors';
import { csvFilename, downloadCsv } from '../utils/exportCsv';

export default function TrafficBySourceChart({ isDark, activePeriod }) {
  const COLORS = getChartColors(isDark);

  const handleExport = () => {
    const headers = ['Source', 'Sessions', 'Percentage'];
    const rows = trafficBySource.map((s) => [s.name, s.value, `${s.pct}%`]);
    downloadCsv(csvFilename('loanflow-traffic-by-source'), headers, rows);
  };

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-900 dark:text-gray-100">
          Traffic by Source
        </h2>
        <button
          type="button"
          onClick={handleExport}
          aria-label="Export traffic by source as CSV"
          className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800"
        >
          <Download size={14} />
        </button>
      </div>
      <div key={activePeriod} className="animate-fade-up h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={trafficBySource}
            margin={{ top: 4, right: 48, left: 4, bottom: 4 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} horizontal={false} />
            <XAxis
              type="number"
              tick={{ fontSize: 11, fill: COLORS.axis }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              width={110}
              tick={{ fontSize: 11, fill: COLORS.axis }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: COLORS.tooltip.bg,
                border: `1px solid ${COLORS.tooltip.border}`,
                color: COLORS.tooltip.text,
                borderRadius: '8px',
                fontSize: 12,
              }}
              formatter={(value, _name, props) => [
                `${value.toLocaleString()} (${props.payload.pct}%)`,
                'Sessions',
              ]}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]} maxBarSize={28}>
              {trafficBySource.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
              <LabelList
                dataKey="value"
                position="right"
                fill={COLORS.axis}
                fontSize={11}
                formatter={(v) => v.toLocaleString()}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
