export const revenueOverTime = [
  { month: 'Jan', revenue: 180000 },
  { month: 'Feb', revenue: 195000 },
  { month: 'Mar', revenue: 210000 },
  { month: 'Apr', revenue: 228000 },
  { month: 'May', revenue: 251000 },
  { month: 'Jun', revenue: 284000 },
];

export const applicationStatusBreakdown = [
  { name: 'Approved', value: 59.1, color: '#10B981' },
  { name: 'Pending', value: 19.9, color: '#F59E0B' },
  { name: 'Rejected', value: 21.0, color: '#EF4444' },
];

export const recentActivity = [
  {
    icon: '✅',
    text: 'Application #LF-2891 approved',
    time: '2 min ago',
    iconBg: 'bg-green-100 dark:bg-green-900/30',
  },
  {
    icon: '📋',
    text: 'New application from Sarah J.',
    time: '15 min ago',
    iconBg: 'bg-blue-100 dark:bg-blue-900/30',
  },
  {
    icon: '⚠️',
    text: 'Application #LF-2888 rejected',
    time: '1 hour ago',
    iconBg: 'bg-red-100 dark:bg-red-900/30',
  },
  {
    icon: '📋',
    text: 'New application from David P.',
    time: '2 hours ago',
    iconBg: 'bg-blue-100 dark:bg-blue-900/30',
  },
  {
    icon: '✅',
    text: 'Application #LF-2885 approved',
    time: '3 hours ago',
    iconBg: 'bg-green-100 dark:bg-green-900/30',
  },
];

export const quickStats = [
  {
    label: 'Applications Today',
    value: '47',
    trend: 'vs 38 yesterday',
    indicator: 'up',
  },
  {
    label: 'Avg Processing Time',
    value: '2.4h',
    trend: 'vs 3.1h last week',
    indicator: 'up',
  },
  {
    label: 'Documents Pending',
    value: '12',
    trend: 'needs attention ⚠️',
    indicator: 'warning',
  },
  {
    label: 'Team Active Now',
    value: '3',
    trend: 'online 🟢',
    indicator: 'neutral',
  },
];

export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}
