export function getChartColors(isDark) {
  return {
    grid: isDark ? '#374151' : '#f3f4f6',
    axis: isDark ? '#6b7280' : '#9ca3af',
    tooltip: {
      bg: isDark ? '#1f2937' : '#ffffff',
      border: isDark ? '#374151' : '#e5e7eb',
      text: isDark ? '#f9fafb' : '#111827',
    },
    ringTrack: isDark ? '#374151' : '#e2e8f0',
    pieStroke: isDark ? '#1f2937' : '#ffffff',
    activeDotStroke: isDark ? '#1f2937' : '#ffffff',
  };
}
