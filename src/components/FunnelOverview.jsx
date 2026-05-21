import { memo, useMemo } from 'react';

const W = 800;
const H = 320;
const SH = 68;
const GAP = 8;
const SLOPE = 30;
const FONT = 'Inter, ui-sans-serif, system-ui, sans-serif';

const DEFAULT_STAGES = [
  {
    n: 1,
    label: 'Loan Purpose',
    value: 12847,
    pct: '100%',
    drop: null,
    bg: '#1e3a8a',
    text: '#ffffff',
    badge: 'rgba(255,255,255,0.25)',
  },
  {
    n: 2,
    label: 'Loan Details',
    value: 9204,
    pct: '71.6%',
    drop: '28.4%',
    bg: '#2563eb',
    text: '#ffffff',
    badge: 'rgba(255,255,255,0.25)',
  },
  {
    n: 3,
    label: 'Personal Info',
    value: 5847,
    pct: '45.5%',
    drop: '26.1%',
    bg: '#93c5fd',
    text: '#1e3a8a',
    badge: 'rgba(30,58,138,0.15)',
  },
  {
    n: 4,
    label: 'Success',
    value: 3124,
    pct: '24.3%',
    drop: '22.2%',
    bg: '#dbeafe',
    text: '#1e3a8a',
    badge: 'rgba(30,58,138,0.12)',
  },
];

const STAGE_STYLES = DEFAULT_STAGES.map(({ bg, text, badge }) => ({ bg, text, badge }));

const darkColors = ['#1e3a8a', '#1d4ed8', '#1e40af', 'rgba(30,58,138,0.4)'];
const darkText = ['#ffffff', '#ffffff', '#ffffff', '#93c5fd'];
const darkBadge = [
  'rgba(255,255,255,0.2)',
  'rgba(255,255,255,0.2)',
  'rgba(255,255,255,0.2)',
  'rgba(147,197,253,0.2)',
];

function mapFunnelData(funnelData) {
  return funnelData.map((item, i) => {
    const style = STAGE_STYLES[i] ?? STAGE_STYLES[0];
    const previousDrop = i > 0 ? funnelData[i - 1].drop : null;

    return {
      n: i + 1,
      label: item.step,
      value: item.value,
      pct: item.pct,
      drop: previousDrop ? previousDrop.replace(/^-/, '') : null,
      ...style,
    };
  });
}

function trapezoidPoints(i) {
  const lo = i * 40;
  const ro = i * 40;
  const yt = i * (SH + GAP);
  const yb = yt + SH;

  return {
    points: `${lo},${yt} ${W - ro},${yt} ${W - ro - SLOPE},${yb} ${lo + SLOPE},${yb}`,
    lo,
    ro,
    yt,
    yb,
    cx: lo + 50,
    cy: yt + 34,
  };
}

function FunnelStage({ stage, index, isDark }) {
  const { points, ro, yt, cx, cy } = trapezoidPoints(index);
  const fill = isDark ? darkColors[index] : stage.bg;
  const tColor = isDark ? darkText[index] : stage.text;
  const bColor = isDark ? darkBadge[index] : stage.badge;

  return (
    <g>
      <polygon points={points} fill={fill} />
      <circle cx={cx} cy={cy} r={13} fill={bColor} />
      <text
        x={cx}
        y={cy + 5}
        fill={tColor}
        fontSize="12"
        fontWeight="700"
        textAnchor="middle"
        fontFamily={FONT}
      >
        {stage.n}
      </text>
      <text x={cx + 24} y={cy + 5} fill={tColor} fontSize="13" fontWeight="500" fontFamily={FONT}>
        {stage.label}
      </text>
      <text
        x={W / 2}
        y={yt + 40}
        fill={tColor}
        fontSize="22"
        fontWeight="700"
        textAnchor="middle"
        fontFamily={FONT}
        style={{ fontVariantNumeric: 'tabular-nums' }}
      >
        {stage.value.toLocaleString()}
      </text>
      <text
        x={W - ro - 50}
        y={yt + 30}
        fill={tColor}
        fontSize="13"
        fontWeight="600"
        textAnchor="end"
        fontFamily={FONT}
      >
        {stage.pct}
      </text>
      {stage.drop && (
        <text
          x={W - ro - 50}
          y={yt + 46}
          fill={tColor}
          fontSize="11"
          opacity="0.6"
          textAnchor="end"
          fontFamily={FONT}
        >
          ↓ {stage.drop}
        </text>
      )}
    </g>
  );
}

function FunnelOverview({ funnelData, isDark, activePeriod }) {
  const stages = useMemo(
    () => (funnelData?.length ? mapFunnelData(funnelData) : DEFAULT_STAGES),
    [funnelData],
  );

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <h3 className="mb-4 text-base font-semibold text-gray-900 dark:text-gray-100">
        Funnel Overview
      </h3>

      <div key={activePeriod} className="animate-fade-up w-full rounded-xl bg-white dark:bg-gray-900">
        <svg
          width="100%"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Conversion funnel overview"
          className="block max-w-full"
          style={{ fontFamily: FONT }}
        >
          {stages.map((stage, i) => (
            <FunnelStage key={`${activePeriod}-${stage.n}`} stage={stage} index={i} isDark={isDark} />
          ))}
        </svg>
      </div>
    </div>
  );
}

export default memo(FunnelOverview);
