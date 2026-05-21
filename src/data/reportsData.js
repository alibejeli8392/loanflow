export const REPORT_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'loan-performance', label: 'Loan Performance' },
  { id: 'traffic', label: 'Traffic' },
  { id: 'conversions', label: 'Conversions' },
];

export const PURPOSE_COLORS = {
  debtConsolidation: '#4F6EF7',
  homeImprovement: '#10B981',
  majorPurchase: '#F59E0B',
  business: '#8B5CF6',
};

export const PURPOSE_LABELS = {
  debtConsolidation: 'Debt Consolidation',
  homeImprovement: 'Home Improvement',
  majorPurchase: 'Major Purchase',
  business: 'Business',
};

export const monthlyRevenue = [
  { month: 'Jan', revenue: 180000 },
  { month: 'Feb', revenue: 195000 },
  { month: 'Mar', revenue: 210000 },
  { month: 'Apr', revenue: 228000 },
  { month: 'May', revenue: 251000 },
  { month: 'Jun', revenue: 284000 },
];

export const loanVolumeByPurpose = [
  { month: 'Jan', debtConsolidation: 412, homeImprovement: 298, majorPurchase: 205, business: 128 },
  { month: 'Feb', debtConsolidation: 428, homeImprovement: 312, majorPurchase: 218, business: 134 },
  { month: 'Mar', debtConsolidation: 445, homeImprovement: 325, majorPurchase: 232, business: 141 },
  { month: 'Apr', debtConsolidation: 461, homeImprovement: 338, majorPurchase: 245, business: 148 },
  { month: 'May', debtConsolidation: 478, homeImprovement: 352, majorPurchase: 258, business: 155 },
  { month: 'Jun', debtConsolidation: 496, homeImprovement: 368, majorPurchase: 272, business: 163 },
];

export const monthlySummary = [
  {
    month: 'Jan 2025',
    applications: 2841,
    approved: 1477,
    revenue: '$180K',
    avgScore: 681,
    growth: '+4.2%',
  },
  {
    month: 'Feb 2025',
    applications: 3012,
    approved: 1626,
    revenue: '$195K',
    avgScore: 685,
    growth: '+5.1%',
  },
  {
    month: 'Mar 2025',
    applications: 3184,
    approved: 1783,
    revenue: '$210K',
    avgScore: 692,
    growth: '+5.8%',
  },
  {
    month: 'Apr 2025',
    applications: 3356,
    approved: 1913,
    revenue: '$228K',
    avgScore: 698,
    growth: '+6.4%',
  },
  {
    month: 'May 2025',
    applications: 3528,
    approved: 2046,
    revenue: '$251K',
    avgScore: 704,
    growth: '+7.0%',
  },
  {
    month: 'Jun 2025',
    applications: 3701,
    approved: 2184,
    revenue: '$284K',
    avgScore: 711,
    growth: '+7.8%',
    highlight: true,
  },
];

export const approvalRateTrend = [
  { month: 'Jan', rate: 52 },
  { month: 'Feb', rate: 54 },
  { month: 'Mar', rate: 56 },
  { month: 'Apr', rate: 57 },
  { month: 'May', rate: 58 },
  { month: 'Jun', rate: 59 },
];

export const averageCreditScore = [
  { month: 'Jan', score: 681 },
  { month: 'Feb', score: 685 },
  { month: 'Mar', score: 692 },
  { month: 'Apr', score: 698 },
  { month: 'May', score: 704 },
  { month: 'Jun', score: 711 },
];

export const performanceByPurpose = [
  {
    purpose: 'Debt Consolidation',
    applications: 1421,
    approved: 892,
    avgAmount: '$24,800',
    avgScore: 718,
    approvalRate: '62.8%',
  },
  {
    purpose: 'Home Improvement',
    applications: 1054,
    approved: 612,
    avgAmount: '$18,200',
    avgScore: 702,
    approvalRate: '58.1%',
  },
  {
    purpose: 'Major Purchase',
    applications: 782,
    approved: 421,
    avgAmount: '$12,400',
    avgScore: 688,
    approvalRate: '53.8%',
  },
  {
    purpose: 'Business',
    applications: 444,
    approved: 259,
    avgAmount: '$31,500',
    avgScore: 695,
    approvalRate: '58.3%',
  },
];

export const sessionsOverTime = [
  { month: 'Jan', sessions: 15240 },
  { month: 'Feb', sessions: 16180 },
  { month: 'Mar', sessions: 16890 },
  { month: 'Apr', sessions: 17520 },
  { month: 'May', sessions: 18010 },
  { month: 'Jun', sessions: 18429 },
];

export const SOURCE_KEYS = ['organic', 'direct', 'referral', 'social', 'email', 'paid'];

export const SOURCE_COLORS = {
  organic: '#4F6EF7',
  direct: '#10B981',
  referral: '#F59E0B',
  social: '#8B5CF6',
  email: '#EF4444',
  paid: '#06B6D4',
};

export const SOURCE_LABELS = {
  organic: 'Organic Search',
  direct: 'Direct',
  referral: 'Referral',
  social: 'Social Media',
  email: 'Email',
  paid: 'Paid Ads',
};

export const sourceDistributionOverTime = [
  { month: 'Jan', organic: 36.0, direct: 24.0, referral: 17.0, social: 15.0, email: 5.0, paid: 3.0 },
  { month: 'Feb', organic: 36.4, direct: 23.8, referral: 16.8, social: 14.8, email: 5.2, paid: 3.0 },
  { month: 'Mar', organic: 36.8, direct: 23.6, referral: 16.7, social: 14.7, email: 5.3, paid: 2.9 },
  { month: 'Apr', organic: 37.2, direct: 23.5, referral: 16.7, social: 14.7, email: 5.4, paid: 2.5 },
  { month: 'May', organic: 37.6, direct: 23.4, referral: 16.7, social: 14.6, email: 5.5, paid: 2.2 },
  { month: 'Jun', organic: 38.2, direct: 23.3, referral: 16.7, social: 14.6, email: 5.6, paid: 2.3 },
];

export const funnelConversionTrend = [
  { month: 'Jan', step1: 100, step2: 68, step3: 42, step4: 21 },
  { month: 'Feb', step1: 100, step2: 69, step3: 43, step4: 22 },
  { month: 'Mar', step1: 100, step2: 70, step3: 44, step4: 23 },
  { month: 'Apr', step1: 100, step2: 71, step3: 45, step4: 24 },
  { month: 'May', step1: 100, step2: 71.5, step3: 45.3, step4: 24.1 },
  { month: 'Jun', step1: 100, step2: 71.6, step3: 45.5, step4: 24.3 },
];

export const FUNNEL_STEP_LABELS = {
  step1: 'Loan Purpose',
  step2: 'Loan Details',
  step3: 'Personal Info',
  step4: 'Success',
};

export const conversionSummaryCards = [
  {
    id: 'overall',
    label: 'Overall Conversion',
    value: '24.3%',
    footer: { variant: 'green-up', text: '+3.1% vs 6mo ago' },
  },
  {
    id: 'best-source',
    label: 'Best Source',
    value: 'Organic Search',
    footer: { variant: 'blue', text: '38.2% conversion' },
  },
  {
    id: 'worst-step',
    label: 'Worst Step',
    value: 'Loan Details',
    footer: { variant: 'red', text: '28.4% drop-off' },
  },
  {
    id: 'avg-steps',
    label: 'Avg Steps Completed',
    value: '2.8 of 4',
    footer: { variant: 'yellow', text: '+0.3 vs 6mo ago' },
  },
];
