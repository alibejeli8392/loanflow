import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import PageSkeleton from './components/PageSkeleton';
import OverviewPage from './pages/OverviewPage';
import FunnelAnalyticsPage from './pages/FunnelAnalyticsPage';
import { fetchAnalyticsSummary } from './api/analytics';

const TrafficPage = lazy(() => import('./pages/TrafficPage'));
const ApplicationsPage = lazy(() => import('./pages/ApplicationsPage'));
const ReportsPage = lazy(() => import('./pages/ReportsPage'));

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activePage, setActivePage] = useState('overview');
  const [activePeriod, setActivePeriod] = useState('14D');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [periodDateRange, setPeriodDateRange] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadDateRange() {
      try {
        const summary = await fetchAnalyticsSummary(activePeriod);
        if (!cancelled) setPeriodDateRange(summary.dateRange);
      } catch {
        if (!cancelled) setPeriodDateRange('');
      }
    }

    loadDateRange();
    return () => {
      cancelled = true;
    };
  }, [activePeriod]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    document.documentElement.classList.add('theme-transitioning');
    setDarkMode((prev) => !prev);
    setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning');
    }, 400);
  }, []);

  const openSidebar = useCallback(() => setSidebarOpen(true), []);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  const sharedPageProps = {
    isDark: darkMode,
    toggleDarkMode,
    activePeriod,
    setActivePeriod,
    onMenuClick: openSidebar,
  };

  const renderPage = () => {
    switch (activePage) {
      case 'overview':
        return <OverviewPage {...sharedPageProps} />;
      case 'funnel':
        return <FunnelAnalyticsPage {...sharedPageProps} />;
      case 'traffic':
        return <TrafficPage {...sharedPageProps} dateRange={periodDateRange} />;
      case 'applications':
        return <ApplicationsPage {...sharedPageProps} dateRange={periodDateRange} />;
      case 'reports':
        return <ReportsPage {...sharedPageProps} dateRange={periodDateRange} />;
      default:
        return <OverviewPage {...sharedPageProps} />;
    }
  };

  const lazyPages = ['traffic', 'applications', 'reports'];

  return (
    <div className="flex h-full w-full overflow-hidden">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={sidebarOpen}
        onClose={closeSidebar}
      />
      <main
        role="main"
        className="ml-0 flex min-w-0 flex-1 flex-col overflow-y-auto bg-[#F8FAFC] md:ml-16 lg:ml-[200px] dark:bg-gray-950"
      >
        <div className="mx-auto w-full max-w-[1400px] px-4 py-6 md:px-8 md:py-8">
          {lazyPages.includes(activePage) ? (
            <Suspense fallback={<PageSkeleton />}>{renderPage()}</Suspense>
          ) : (
            renderPage()
          )}
        </div>
      </main>
    </div>
  );
}
