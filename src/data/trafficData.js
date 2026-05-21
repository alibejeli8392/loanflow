export const trafficKpis = [
  {
    id: 'sessions',
    label: 'Total Sessions',
    value: '18,429',
    footer: { direction: 'up', text: '+9.3% vs last month', color: 'green' },
  },
  {
    id: 'bounce',
    label: 'Bounce Rate',
    value: '42.1%',
    footer: { direction: 'down', text: '-3.2% vs last month', color: 'green' },
  },
  {
    id: 'avgTime',
    label: 'Avg. Session Time',
    value: '2m 18s',
    footer: { direction: 'up', text: '+0.4m vs last month', color: 'green' },
  },
];

export const trafficBySource = [
  { name: 'Organic Search', value: 4821, pct: 38.2, color: '#4F6EF7' },
  { name: 'Direct', value: 2943, pct: 23.3, color: '#10B981' },
  { name: 'Referral', value: 2105, pct: 16.7, color: '#F59E0B' },
  { name: 'Social Media', value: 1847, pct: 14.6, color: '#8B5CF6' },
  { name: 'Email', value: 713, pct: 5.6, color: '#EF4444' },
  { name: 'Paid Ads', value: 290, pct: 2.3, color: '#06B6D4' },
];

export const deviceBreakdown = [
  { name: 'Desktop', value: 58.4, color: '#4F6EF7' },
  { name: 'Mobile', value: 34.1, color: '#10B981' },
  { name: 'Tablet', value: 7.5, color: '#F59E0B' },
];

export const referralSources = [
  {
    source: 'google.com',
    sessions: 3241,
    bounceRate: '38.2%',
    avgTime: '2m 45s',
    trend: 'up',
  },
  {
    source: 'direct',
    sessions: 2943,
    bounceRate: '44.1%',
    avgTime: '1m 58s',
    trend: 'stable',
  },
  {
    source: 'github.com',
    sessions: 1205,
    bounceRate: '29.8%',
    avgTime: '4m 12s',
    trend: 'up',
  },
  {
    source: 'linkedin.com',
    sessions: 842,
    bounceRate: '51.3%',
    avgTime: '1m 22s',
    trend: 'down',
  },
  {
    source: 'twitter.com',
    sessions: 603,
    bounceRate: '62.7%',
    avgTime: '0m 58s',
    trend: 'down',
  },
];
