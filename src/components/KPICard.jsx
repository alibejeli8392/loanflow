import { memo } from 'react';
import { ArrowDown, ArrowUp, Minus } from 'lucide-react';
import {
  LineChart,
  Line,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
} from 'recharts';
import { getChartColors } from '../utils/chartColors';

function Sparkline({ data, color }) {
  return (
    <div className="h-12 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function ProgressRing({ percent, isDark }) {
  const COLORS = getChartColors(isDark);
  const chartData = [{ value: percent, fill: '#4F6EF7' }];

  return (
    <div className="relative h-14 w-14">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="70%"
          outerRadius="100%"
          barSize={6}
          data={chartData}
          startAngle={90}
          endAngle={-270}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar
            background={{ fill: COLORS.ringTrack }}
            dataKey="value"
            cornerRadius={10}
            isAnimationActive={false}
          />
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
}

function HorizontalBars({ widths, isDark }) {
  return (
    <div className="flex h-12 flex-col justify-center gap-1.5">
      {widths.map((w, i) => (
        <div
          key={i}
          className={`h-2 rounded-full ${isDark ? 'bg-gray-700/40' : 'bg-slate-200'}`}
          style={{ width: `${w}%` }}
        />
      ))}
    </div>
  );
}

function Footer({ footer, activePeriod }) {
  const isGreen = footer.color === 'green';
  const isRed = footer.color === 'red';
  const isStable = footer.direction === 'stable';

  return (
    <div
      key={`${activePeriod}-footer`}
      className="animate-fade-up mt-3 flex items-center gap-1 text-xs font-medium"
    >
      {isStable ? (
        <Minus size={14} className="text-slate-400 dark:text-gray-500" aria-hidden="true" />
      ) : footer.direction === 'up' ? (
        <ArrowUp size={14} className="text-emerald-600 dark:text-emerald-500" aria-hidden="true" />
      ) : (
        <ArrowDown size={14} className="text-red-500 dark:text-red-400" aria-hidden="true" />
      )}
      <span
        className={
          isGreen
            ? 'text-emerald-600 dark:text-emerald-500'
            : isRed
              ? 'text-red-500 dark:text-red-400'
              : 'text-slate-500 dark:text-gray-400'
        }
      >
        {footer.text}
      </span>
    </div>
  );
}

function KPICard({ card, isDark, activePeriod }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
      <p className="text-sm font-medium text-slate-500 dark:text-gray-400">{card.label}</p>
      <div className="mt-2 flex items-end justify-between gap-3">
        <p
          key={activePeriod}
          className="animate-fade-up text-2xl font-bold tracking-tight text-slate-900 dark:text-gray-100"
        >
          {card.value}
        </p>
        <div key={`${activePeriod}-${card.id}-viz`} className="w-[88px] shrink-0 animate-fade-up">
          {card.type === 'sparkline-green' && (
            <Sparkline data={card.sparklineData} color="#10B981" />
          )}
          {card.type === 'sparkline-red' && (
            <Sparkline data={card.sparklineData} color="#EF4444" />
          )}
          {card.type === 'ring' && <ProgressRing percent={card.percent} isDark={isDark} />}
          {card.type === 'bars' && <HorizontalBars widths={card.barWidths} isDark={isDark} />}
        </div>
      </div>
      <Footer footer={card.footer} activePeriod={activePeriod} />
    </div>
  );
}

export default memo(KPICard);
