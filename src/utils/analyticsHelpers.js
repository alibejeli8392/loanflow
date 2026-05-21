function parseChangeFooter(change) {
  if (change.startsWith('+')) {
    return { direction: 'up', text: `${change} vs last month`, color: 'green' };
  }
  if (change.startsWith('-')) {
    return { direction: 'down', text: `${change} vs last month`, color: 'red' };
  }
  return { direction: 'stable', text: 'stable vs last month', color: 'gray' };
}

export function buildKpiCards(data) {
  const sparklineData = data.dailyVisitors.map((d) => ({ v: d.v }));
  const dropoffSparkline = [...sparklineData].reverse();

  return [
    {
      id: 'visitors',
      label: 'Total Visitors',
      value: data.totalVisitors.toLocaleString(),
      type: 'sparkline-green',
      footer: parseChangeFooter(data.visitorChange),
      sparklineData,
    },
    {
      id: 'conversion',
      label: 'Conversion Rate',
      value: `${data.conversionRate}%`,
      type: 'ring',
      percent: data.conversionRate,
      footer: parseChangeFooter(data.conversionChange),
    },
    {
      id: 'avgTime',
      label: 'Avg. Time on Step',
      value: data.avgTime,
      type: 'bars',
      barWidths: [100, 70, 50],
      footer: { direction: 'stable', text: 'stable vs last month', color: 'gray' },
    },
    {
      id: 'dropoff',
      label: 'Drop-off Rate',
      value: `${data.dropOffRate}%`,
      type: 'sparkline-red',
      footer: parseChangeFooter(data.dropOffChange),
      sparklineData: dropoffSparkline,
    },
  ];
}

export function mapDailyVisitors(dailyVisitors) {
  return dailyVisitors.map((d) => ({ date: d.date, visitors: d.v }));
}
