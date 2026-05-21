import { useCallback, useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Calendar, Sun, Moon, Menu, Download, ArrowUp } from 'lucide-react';
import { filterPills } from '../data/appConfig';
import {
  REPORT_TABS,
  PURPOSE_COLORS,
  PURPOSE_LABELS,
  monthlyRevenue,
  loanVolumeByPurpose,
  monthlySummary,
  approvalRateTrend,
  averageCreditScore,
  performanceByPurpose,
  sessionsOverTime,
  sourceDistributionOverTime,
  SOURCE_KEYS,
  SOURCE_COLORS,
  SOURCE_LABELS,
  funnelConversionTrend,
  FUNNEL_STEP_LABELS,
  conversionSummaryCards,
} from '../data/reportsData';
import { getChartColors } from '../utils/chartColors';
import { csvFilename, downloadCsv } from '../utils/exportCsv';

const PURPOSE_KEYS = Object.keys(PURPOSE_COLORS);

function formatRevenueK(value) {
  if (value >= 1000) return `$${Math.round(value / 1000)}k`;
  return `$${value}`;
}

function ChartCard({ title, children, activePeriod, activeTab }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
      <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-gray-100">{title}</h3>
      <div key={`${activePeriod}-${activeTab}`} className="animate-fade-in">
        {children}
      </div>
    </div>
  );
}

function SummaryKPICard({ card }) {
  const footerClass = {
    'green-up': 'text-emerald-600 dark:text-emerald-500',
    blue: 'text-blue-600 dark:text-blue-400',
    yellow: 'text-yellow-600 dark:text-yellow-500',
    red: 'text-red-600 dark:text-red-400',
  }[card.footer.variant];

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
      <p className="text-sm font-medium text-slate-500 dark:text-gray-400">{card.label}</p>
      <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-gray-100">
        {card.value}
      </p>
      <div className="mt-3 flex items-center gap-1 text-xs font-medium">
        {card.footer.variant === 'green-up' && (
          <ArrowUp size={14} className="text-emerald-600 dark:text-emerald-500" />
        )}
        <span className={footerClass}>{card.footer.text}</span>
      </div>
    </div>
  );
}

function MonthlyRevenueChart({ isDark, activePeriod, activeTab }) {
  const COLORS = getChartColors(isDark);

  return (
    <ChartCard title="Monthly Revenue" activePeriod={activePeriod} activeTab={activeTab}>
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlyRevenue} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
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
              tickFormatter={formatRevenueK}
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
            <Bar dataKey="revenue" fill="#4F6EF7" radius={[6, 6, 0, 0]} maxBarSize={48} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

function LoanVolumeByPurposeChart({ isDark, activePeriod, activeTab }) {
  const COLORS = getChartColors(isDark);

  return (
    <ChartCard title="Loan Volume by Purpose" activePeriod={activePeriod} activeTab={activeTab}>
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={loanVolumeByPurpose} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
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
              width={40}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: COLORS.tooltip.bg,
                border: `1px solid ${COLORS.tooltip.border}`,
                color: COLORS.tooltip.text,
                borderRadius: '8px',
                fontSize: 12,
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
              formatter={(value) => PURPOSE_LABELS[value] ?? value}
            />
            {PURPOSE_KEYS.map((key) => (
              <Bar
                key={key}
                dataKey={key}
                stackId="volume"
                fill={PURPOSE_COLORS[key]}
                radius={key === 'business' ? [6, 6, 0, 0] : [0, 0, 0, 0]}
                maxBarSize={48}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

function ApprovalRateChart({ isDark, activePeriod, activeTab }) {
  const COLORS = getChartColors(isDark);
  const GREEN = '#10B981';

  return (
    <ChartCard title="Approval Rate Trend" activePeriod={activePeriod} activeTab={activeTab}>
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={approvalRateTrend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: COLORS.axis }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[50, 62]}
              tick={{ fontSize: 11, fill: COLORS.axis }}
              axisLine={false}
              tickLine={false}
              width={40}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: COLORS.tooltip.bg,
                border: `1px solid ${COLORS.tooltip.border}`,
                color: COLORS.tooltip.text,
                borderRadius: '8px',
                fontSize: 12,
              }}
              formatter={(value) => [`${value}%`, 'Approval Rate']}
            />
            <Line
              type="monotone"
              dataKey="rate"
              stroke={GREEN}
              strokeWidth={2}
              dot={{ r: 3, fill: GREEN }}
              activeDot={{
                r: 5,
                fill: GREEN,
                stroke: COLORS.activeDotStroke,
                strokeWidth: 2,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

function AverageCreditScoreChart({ isDark, activePeriod, activeTab }) {
  const COLORS = getChartColors(isDark);
  const BLUE = '#4F6EF7';

  return (
    <ChartCard title="Average Credit Score" activePeriod={activePeriod} activeTab={activeTab}>
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={averageCreditScore} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="creditScoreGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={BLUE} stopOpacity={isDark ? 0.35 : 0.25} />
                <stop offset="100%" stopColor={BLUE} stopOpacity={isDark ? 0.05 : 0.02} />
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
              domain={[675, 720]}
              tick={{ fontSize: 11, fill: COLORS.axis }}
              axisLine={false}
              tickLine={false}
              width={40}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: COLORS.tooltip.bg,
                border: `1px solid ${COLORS.tooltip.border}`,
                color: COLORS.tooltip.text,
                borderRadius: '8px',
                fontSize: 12,
              }}
              formatter={(value) => [value, 'Avg Score']}
            />
            <Area
              type="monotone"
              dataKey="score"
              stroke={BLUE}
              strokeWidth={2}
              fill="url(#creditScoreGradient)"
              dot={false}
              activeDot={{
                r: 4,
                fill: BLUE,
                stroke: COLORS.activeDotStroke,
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

function SessionsOverTimeChart({ isDark, activePeriod, activeTab }) {
  const COLORS = getChartColors(isDark);
  const BLUE = '#4F6EF7';

  return (
    <ChartCard title="Sessions Over Time" activePeriod={activePeriod} activeTab={activeTab}>
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={sessionsOverTime} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="sessionsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={BLUE} stopOpacity={isDark ? 0.35 : 0.25} />
                <stop offset="100%" stopColor={BLUE} stopOpacity={isDark ? 0.05 : 0.02} />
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
              tickFormatter={(v) => `${Math.round(v / 1000)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: COLORS.tooltip.bg,
                border: `1px solid ${COLORS.tooltip.border}`,
                color: COLORS.tooltip.text,
                borderRadius: '8px',
                fontSize: 12,
              }}
              formatter={(value) => [Number(value).toLocaleString(), 'Sessions']}
            />
            <Area
              type="monotone"
              dataKey="sessions"
              stroke={BLUE}
              strokeWidth={2}
              fill="url(#sessionsGradient)"
              dot={false}
              activeDot={{
                r: 4,
                fill: BLUE,
                stroke: COLORS.activeDotStroke,
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

function SourceDistributionChart({ isDark, activePeriod, activeTab }) {
  const COLORS = getChartColors(isDark);

  return (
    <ChartCard
      title="Source Distribution Over Time"
      activePeriod={activePeriod}
      activeTab={activeTab}
    >
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={sourceDistributionOverTime}
            margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
          >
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
              width={40}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: COLORS.tooltip.bg,
                border: `1px solid ${COLORS.tooltip.border}`,
                color: COLORS.tooltip.text,
                borderRadius: '8px',
                fontSize: 12,
              }}
              formatter={(value, name) => [`${value}%`, SOURCE_LABELS[name] ?? name]}
            />
            <Legend wrapperStyle={{ fontSize: 11 }} formatter={(v) => SOURCE_LABELS[v] ?? v} />
            {SOURCE_KEYS.map((key) => (
              <Area
                key={key}
                type="monotone"
                dataKey={key}
                stackId="sources"
                stroke={SOURCE_COLORS[key]}
                fill={SOURCE_COLORS[key]}
                fillOpacity={isDark ? 0.75 : 0.85}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

function FunnelConversionChart({ isDark, activePeriod, activeTab }) {
  const COLORS = getChartColors(isDark);
  const LINE_COLORS = ['#4F6EF7', '#10B981', '#F59E0B', '#8B5CF6'];
  const stepKeys = ['step1', 'step2', 'step3', 'step4'];

  return (
    <ChartCard title="Funnel Conversion Trend" activePeriod={activePeriod} activeTab={activeTab}>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={funnelConversionTrend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: COLORS.axis }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[0, 105]}
              tick={{ fontSize: 11, fill: COLORS.axis }}
              axisLine={false}
              tickLine={false}
              width={40}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: COLORS.tooltip.bg,
                border: `1px solid ${COLORS.tooltip.border}`,
                color: COLORS.tooltip.text,
                borderRadius: '8px',
                fontSize: 12,
              }}
              formatter={(value, name) => [`${value}%`, FUNNEL_STEP_LABELS[name] ?? name]}
            />
            <Legend wrapperStyle={{ fontSize: 11 }} formatter={(v) => FUNNEL_STEP_LABELS[v] ?? v} />
            {stepKeys.map((key, i) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                stroke={LINE_COLORS[i]}
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{
                  r: 5,
                  stroke: COLORS.activeDotStroke,
                  strokeWidth: 2,
                }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  );
}

function MonthlySummaryTable() {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
      <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-gray-100">
        Monthly Summary
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50">
              {['Month', 'Applications', 'Approved', 'Revenue', 'Avg Score', 'Growth'].map((col) => (
                <th
                  key={col}
                  className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {monthlySummary.map((row) => (
              <tr
                key={row.month}
                className={`border-b border-gray-100 transition-colors last:border-0 dark:border-gray-800 ${
                  row.highlight
                    ? 'bg-blue-50/60 dark:bg-blue-900/15'
                    : 'hover:bg-gray-50/50 dark:hover:bg-gray-800/30'
                }`}
              >
                <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                  {row.month}
                </td>
                <td className="px-4 py-3 text-sm tabular-nums text-gray-700 dark:text-gray-300">
                  {row.applications.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-sm tabular-nums text-gray-700 dark:text-gray-300">
                  {row.approved.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-sm font-medium tabular-nums text-gray-900 dark:text-gray-100">
                  {row.revenue}
                </td>
                <td className="px-4 py-3 text-sm tabular-nums text-gray-700 dark:text-gray-300">
                  {row.avgScore}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  {row.growth}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PerformanceByPurposeTable() {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
      <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-gray-100">
        Performance by Loan Purpose
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] border-collapse">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50">
              {[
                'Purpose',
                'Applications',
                'Approved',
                'Avg Amount',
                'Avg Score',
                'Approval Rate',
              ].map((col) => (
                <th
                  key={col}
                  className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {performanceByPurpose.map((row) => (
              <tr
                key={row.purpose}
                className="border-b border-gray-100 transition-colors last:border-0 hover:bg-gray-50/50 dark:border-gray-800 dark:hover:bg-gray-800/30"
              >
                <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                  {row.purpose}
                </td>
                <td className="px-4 py-3 text-sm tabular-nums text-gray-700 dark:text-gray-300">
                  {row.applications.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-sm tabular-nums text-gray-700 dark:text-gray-300">
                  {row.approved.toLocaleString()}
                </td>
                <td className="px-4 py-3 text-sm tabular-nums text-gray-700 dark:text-gray-300">
                  {row.avgAmount}
                </td>
                <td className="px-4 py-3 text-sm tabular-nums text-gray-700 dark:text-gray-300">
                  {row.avgScore}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-gray-100">
                  {row.approvalRate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TabOverview({ isDark, activePeriod, activeTab }) {
  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="w-full lg:w-1/2">
          <MonthlyRevenueChart isDark={isDark} activePeriod={activePeriod} activeTab={activeTab} />
        </div>
        <div className="w-full lg:w-1/2">
          <LoanVolumeByPurposeChart
            isDark={isDark}
            activePeriod={activePeriod}
            activeTab={activeTab}
          />
        </div>
      </div>
      <MonthlySummaryTable />
    </div>
  );
}

function TabLoanPerformance({ isDark, activePeriod, activeTab }) {
  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="w-full lg:w-1/2">
          <ApprovalRateChart isDark={isDark} activePeriod={activePeriod} activeTab={activeTab} />
        </div>
        <div className="w-full lg:w-1/2">
          <AverageCreditScoreChart
            isDark={isDark}
            activePeriod={activePeriod}
            activeTab={activeTab}
          />
        </div>
      </div>
      <PerformanceByPurposeTable />
    </div>
  );
}

function TabTraffic({ isDark, activePeriod, activeTab }) {
  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="w-full lg:w-1/2">
          <SessionsOverTimeChart isDark={isDark} activePeriod={activePeriod} activeTab={activeTab} />
        </div>
        <div className="w-full lg:w-1/2">
          <SourceDistributionChart isDark={isDark} activePeriod={activePeriod} activeTab={activeTab} />
        </div>
      </div>
    </div>
  );
}

function TabConversions({ isDark, activePeriod, activeTab }) {
  return (
    <div className="animate-fade-in space-y-6">
      <FunnelConversionChart isDark={isDark} activePeriod={activePeriod} activeTab={activeTab} />
      <div>
        <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-gray-100">
          Conversion Summary
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {conversionSummaryCards.map((card) => (
            <SummaryKPICard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </div>
  );
}

function getExportData(activeTab) {
  switch (activeTab) {
    case 'overview':
      return {
        filename: 'loanflow-report-overview',
        headers: ['Month', 'Applications', 'Approved', 'Revenue', 'Avg Score', 'Growth'],
        rows: monthlySummary.map((r) => [
          r.month,
          r.applications,
          r.approved,
          r.revenue,
          r.avgScore,
          r.growth,
        ]),
      };
    case 'loan-performance':
      return {
        filename: 'loanflow-report-loan-performance',
        headers: ['Purpose', 'Applications', 'Approved', 'Avg Amount', 'Avg Score', 'Approval Rate'],
        rows: performanceByPurpose.map((r) => [
          r.purpose,
          r.applications,
          r.approved,
          r.avgAmount,
          r.avgScore,
          r.approvalRate,
        ]),
      };
    case 'traffic':
      return {
        filename: 'loanflow-report-traffic',
        headers: ['Month', 'Sessions', ...SOURCE_KEYS.map((k) => SOURCE_LABELS[k])],
        rows: sessionsOverTime.map((s, i) => {
          const src = sourceDistributionOverTime[i];
          return [
            s.month,
            s.sessions,
            ...SOURCE_KEYS.map((k) => `${src[k]}%`),
          ];
        }),
      };
    case 'conversions':
      return {
        filename: 'loanflow-report-conversions',
        headers: ['Month', ...Object.values(FUNNEL_STEP_LABELS).map((l) => `${l} %`)],
        rows: funnelConversionTrend.map((r) => [
          r.month,
          `${r.step1}%`,
          `${r.step2}%`,
          `${r.step3}%`,
          `${r.step4}%`,
        ]),
      };
    default:
      return null;
  }
}

export default function ReportsPage({
  isDark,
  toggleDarkMode,
  activePeriod,
  setActivePeriod,
  dateRange,
  onMenuClick,
}) {
  const [activeTab, setActiveTab] = useState('overview');

  const handleExportReport = useCallback(() => {
    const data = getExportData(activeTab);
    if (data) {
      downloadCsv(csvFilename(data.filename), data.headers, data.rows);
    }
  }, [activeTab]);

  return (
    <>
      <header className="-mx-4 mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-transparent bg-[#F8FAFC] px-4 pb-6 md:-mx-8 md:px-8 dark:border-gray-800 dark:bg-gray-900">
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
            Reports
          </h1>
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:gap-3">
          <button
            type="button"
            aria-label={`Date range: ${dateRange || 'Select period'}`}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm hover:border-slate-300 md:px-4 dark:border-gray-700/50 dark:bg-gray-800 dark:text-gray-100"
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

          <button
            type="button"
            onClick={handleExportReport}
            aria-label="Export report as CSV"
            className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <Download size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Export Report</span>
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

      <div className="mb-6 flex gap-6 overflow-x-auto border-b border-gray-200 dark:border-gray-700">
        {REPORT_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`shrink-0 pb-3 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'border-b-2 border-blue-600 font-semibold text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <TabOverview isDark={isDark} activePeriod={activePeriod} activeTab={activeTab} />
      )}
      {activeTab === 'loan-performance' && (
        <TabLoanPerformance isDark={isDark} activePeriod={activePeriod} activeTab={activeTab} />
      )}
      {activeTab === 'traffic' && (
        <TabTraffic isDark={isDark} activePeriod={activePeriod} activeTab={activeTab} />
      )}
      {activeTab === 'conversions' && (
        <TabConversions isDark={isDark} activePeriod={activePeriod} activeTab={activeTab} />
      )}
    </>
  );
}
