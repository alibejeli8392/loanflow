const DETAIL_LOOKUP = {
  '#LF-2891': {
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 234-8891',
    term: '36 months',
    employment: 'Employed',
    income: 92000,
    paymentHistory: 'On-time (98%)',
    debtRatio: '32%',
    creditAge: '8 years',
  },
  '#LF-2890': {
    email: 'm.chen@email.com',
    phone: '+1 (555) 441-2200',
    term: '24 months',
    employment: 'Employed',
    income: 78000,
    paymentHistory: 'On-time (95%)',
    debtRatio: '28%',
    creditAge: '6 years',
  },
};

const DEFAULT_DETAIL = {
  term: '36 months',
  employment: 'Employed',
  income: 75000,
  paymentHistory: 'On-time (92%)',
  debtRatio: '35%',
  creditAge: '5 years',
};

export const DEFAULT_TIMELINE = [
  {
    title: 'Applied',
    date: 'May 24, 2025',
    time: '2:34 PM',
    status: 'completed',
    description: 'Application submitted online',
  },
  {
    title: 'Document Review',
    date: 'May 24, 2025',
    time: '3:12 PM',
    status: 'completed',
    description: 'All required documents verified',
  },
  {
    title: 'Credit Check',
    date: 'May 24, 2025',
    time: '4:05 PM',
    status: 'completed',
    description: 'Credit report pulled successfully',
  },
  {
    title: 'Final Review',
    date: 'May 25, 2025',
    time: '9:30 AM',
    status: 'in-progress',
    description: 'Under review by loan officer',
  },
  {
    title: 'Decision',
    date: 'Pending',
    time: '',
    status: 'pending',
    description: 'Awaiting final approval',
  },
];

export const DEFAULT_ACTIVITY = [
  { actor: 'SY', color: '#4F6EF7', text: 'System assigned to reviewer', time: '2h ago' },
  { actor: 'CR', color: '#10B981', text: 'Credit report requested', time: '3h ago' },
  { actor: 'DV', color: '#8B5CF6', text: 'Documents verified', time: '4h ago' },
  { actor: 'SY', color: '#4F6EF7', text: 'Application received', time: '5h ago' },
];

export const DEFAULT_NOTES = [
  {
    id: 1,
    author: 'Alex Morgan',
    initials: 'AM',
    color: '#4F6EF7',
    time: 'May 24, 2025 at 3:45 PM',
    text: 'Applicant has strong payment history. Recommend approval pending final income verification.',
  },
  {
    id: 2,
    author: 'System',
    initials: 'SY',
    color: '#6B7280',
    time: 'May 24, 2025 at 2:34 PM',
    text: 'Application automatically assigned to review queue.',
  },
];

export function enrichApplicationDetail(app) {
  const lookup = DETAIL_LOOKUP[app.id] || {};
  const name = app.name || app.applicant;
  const emailSlug = name.toLowerCase().replace(/\s+/g, '.');

  return {
    ...app,
    name,
    applicant: name,
    email: lookup.email || `${emailSlug.split(' ')[0]}@email.com`,
    phone: lookup.phone || '+1 (555) 000-0000',
    term: app.term || lookup.term || DEFAULT_DETAIL.term,
    employment: app.employment || lookup.employment || DEFAULT_DETAIL.employment,
    income: app.income ?? lookup.income ?? DEFAULT_DETAIL.income,
    paymentHistory: lookup.paymentHistory || DEFAULT_DETAIL.paymentHistory,
    debtRatio: lookup.debtRatio || DEFAULT_DETAIL.debtRatio,
    creditAge: lookup.creditAge || DEFAULT_DETAIL.creditAge,
  };
}

export function getScoreMeta(score) {
  if (score === '—' || score === null || score === undefined || Number.isNaN(Number(score))) {
    return { value: 0, fill: '#9CA3AF', label: 'Pending', display: '—' };
  }
  const num = Number(score);
  if (num >= 700) return { value: num, fill: '#10B981', label: 'Excellent', display: String(num) };
  if (num >= 600) return { value: num, fill: '#F59E0B', label: 'Good', display: String(num) };
  return { value: num, fill: '#EF4444', label: 'Fair', display: String(num) };
}

export function estimateMonthlyPayment(amount, term = '36 months') {
  const months = parseInt(term, 10) || 36;
  return Math.round((Number(amount) / months) * 1.08);
}
