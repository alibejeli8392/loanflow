export const applicationsKpis = [
  {
    id: 'total',
    label: 'Total Applications',
    value: '3,124',
    footer: { text: '+14.2% vs last month', variant: 'green-up' },
  },
  {
    id: 'approved',
    label: 'Approved',
    value: '1,847',
    footer: { text: '59.1%', variant: 'blue' },
  },
  {
    id: 'pending',
    label: 'Pending Review',
    value: '621',
    footer: { text: '19.9%', variant: 'yellow' },
  },
  {
    id: 'rejected',
    label: 'Rejected',
    value: '656',
    footer: { text: '21.0%', variant: 'red' },
  },
];

export const TOTAL_APPLICATIONS = 3124;

export const STATUS_TABS = ['All', 'Approved', 'Pending', 'Rejected'];
