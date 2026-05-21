import { useMemo, useState, useEffect, useCallback } from 'react';
import { useDebounce } from '../hooks/useDebounce';
import { Plus, ArrowUp, CheckCircle, Search, FileText, Download } from 'lucide-react';
import { csvFilename, downloadCsv } from '../utils/exportCsv';
import TopBar from '../components/TopBar';
import NewApplicationDrawer from '../components/NewApplicationDrawer';
import ApplicationDetailPage from './ApplicationDetailPage';
import {
  fetchApplications,
  insertApplication,
  updateApplicationStatus,
} from '../api/applications';
import {
  applicationsKpis,
  STATUS_TABS,
  TOTAL_APPLICATIONS,
} from '../data/applicationsData';

const PAGE_SIZE = 10;
const AVATAR_COLORS = ['#4F6EF7', '#10B981', '#8B5CF6', '#F59E0B', '#06B6D4', '#EF4444'];

const statusStyles = {
  Approved:
    'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Pending:
    'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  Rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function getNextId(appList) {
  const maxNum = appList.reduce((max, row) => {
    const num = parseInt(row.id.replace('#LF-', ''), 10);
    return Number.isNaN(num) ? max : Math.max(max, num);
  }, 2891);
  return `#LF-${maxNum + 1}`;
}

function buildApplicationFromForm(formData, id) {
  const name = formData.name.trim() || 'New Applicant';
  return {
    id,
    name,
    applicant: name,
    initials: getInitials(name),
    avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
    purpose: formData.purpose || '—',
    amount: Number(formData.amount) || 0,
    term: formData.term || '36 months',
    employment: formData.employment || 'Employed',
    income: Number(formData.income) || 0,
    email: formData.email,
    phone: formData.phone,
    status: 'Pending',
    score: '—',
    date: 'Today',
  };
}

function scoreColor(score) {
  if (score === '—' || score === null || score === undefined) {
    return 'text-gray-400 dark:text-gray-500';
  }
  if (score >= 700) return 'text-green-600 dark:text-green-400';
  if (score >= 600) return 'text-yellow-600 dark:text-yellow-400';
  return 'text-red-600 dark:text-red-400';
}

function formatAmount(amount) {
  return `$${amount.toLocaleString()}`;
}

function ApplicationKPICard({ card }) {
  const footerClass = {
    'green-up': 'text-emerald-600 dark:text-emerald-500',
    blue: 'text-blue-600 dark:text-blue-400',
    yellow: 'text-yellow-600 dark:text-yellow-500',
    red: 'text-red-600 dark:text-red-400',
  }[card.footer.variant];

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
      <p className="text-sm font-medium text-slate-500 dark:text-gray-400">{card.label}</p>
      <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums dark:text-gray-100">
        {card.value}
      </p>
      <div className="mt-3 flex items-center gap-1 text-xs font-medium">
        {card.footer.variant === 'green-up' && (
          <ArrowUp size={14} className="text-emerald-600 dark:text-emerald-500" />
        )}
        <span className={footerClass}>{card.footer.text}</span>
      </div>
    </div>
  );
}

function getPageNumbers(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages = new Set([1, 2, 3, total, current, current - 1, current + 1]);
  return [...pages]
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b);
}

function SuccessToast({ visible, message }) {
  if (!visible) return null;

  return (
    <div className="animate-slide-up fixed right-6 bottom-6 z-[60] flex items-center gap-3 rounded-xl bg-gray-900 px-4 py-3 shadow-lg dark:bg-white">
      <CheckCircle size={18} className="text-green-400 dark:text-green-600" />
      <span className="text-sm font-medium text-white dark:text-gray-900">{message}</span>
    </div>
  );
}

const TABLE_COLUMNS = [
  { key: 'id', label: 'ID' },
  { key: 'applicant', label: 'Applicant' },
  { key: 'purpose', label: 'Loan Purpose' },
  { key: 'amount', label: 'Amount' },
  { key: 'status', label: 'Status' },
  { key: 'score', label: 'Score', hideMobile: true },
  { key: 'date', label: 'Date', hideMobile: true },
  { key: 'action', label: 'Action' },
];

export default function ApplicationsPage({
  isDark,
  toggleDarkMode,
  activePeriod,
  setActivePeriod,
  dateRange,
  onMenuClick,
}) {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300);
  const [currentPage, setCurrentPage] = useState(1);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerKey, setDrawerKey] = useState(0);
  const [applications, setApplications] = useState([]);
  const [seedCount, setSeedCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastDuration, setToastDuration] = useState(3000);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setLoadError(null);
      try {
        const data = await fetchApplications();
        if (!cancelled) {
          setApplications(data);
          setSeedCount(data.length);
        }
      } catch (err) {
        if (!cancelled) {
          setLoadError(err.message ?? 'Failed to load applications');
          setApplications([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedAppLive = useMemo(() => {
    if (!selectedApplication) return null;
    return applications.find((a) => a.id === selectedApplication.id) ?? selectedApplication;
  }, [applications, selectedApplication]);

  const handleStatusChange = useCallback(async (id, newStatus) => {
    try {
      const updated = await updateApplicationStatus(id, newStatus);
      setApplications((prev) => prev.map((app) => (app.id === id ? updated : app)));
      setSelectedApplication((prev) => (prev && prev.id === id ? updated : prev));
    } catch (err) {
      setToastMessage(err.message ?? 'Failed to update status');
      setToastDuration(3000);
      setShowToast(true);
    }
  }, []);

  const filteredApplications = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    return applications.filter((app) => {
      const matchesTab = activeTab === 'All' || app.status === activeTab;
      const matchesSearch =
        !query ||
        app.id.toLowerCase().includes(query) ||
        (app.name || app.applicant).toLowerCase().includes(query);
      return matchesTab && matchesSearch;
    });
  }, [applications, activeTab, debouncedSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredApplications.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedRows = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredApplications.slice(start, start + PAGE_SIZE);
  }, [filteredApplications, safePage]);

  useEffect(() => {
    if (!showToast) return undefined;
    const timer = setTimeout(() => setShowToast(false), toastDuration);
    return () => clearTimeout(timer);
  }, [showToast, toastDuration]);

  const openDrawer = useCallback(() => {
    setDrawerKey((k) => k + 1);
    setIsDrawerOpen(true);
  }, []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const handleExport = useCallback(() => {
    const headers = ['ID', 'Applicant', 'Loan Purpose', 'Amount', 'Status', 'Credit Score', 'Date'];

    const rows = filteredApplications.map((app) => [
      app.id,
      app.name || app.applicant,
      app.purpose,
      `$${Number(app.amount).toLocaleString()}`,
      app.status,
      app.score,
      app.date,
    ]);

    downloadCsv(csvFilename('loanflow-applications'), headers, rows);
    setToastMessage(`✓ Exported ${filteredApplications.length} applications`);
    setToastDuration(2000);
    setShowToast(true);
  }, [filteredApplications]);

  const handleSubmit = useCallback(
    async (formData) => {
      const newApp = buildApplicationFromForm(formData, getNextId(applications));
      try {
        const saved = await insertApplication(newApp);
        setApplications((prev) => [saved, ...prev]);
        closeDrawer();
        setToastMessage('Application submitted successfully!');
        setToastDuration(3000);
        setShowToast(true);
        setCurrentPage(1);
        if (activeTab !== 'All' && activeTab !== 'Pending') {
          setActiveTab('Pending');
        }
      } catch (err) {
        setToastMessage(err.message ?? 'Failed to submit application');
        setToastDuration(3000);
        setShowToast(true);
      }
    },
    [applications, activeTab, closeDrawer],
  );

  const rangeStart =
    filteredApplications.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(safePage * PAGE_SIZE, filteredApplications.length);
  const addedCount = applications.length - seedCount;
  const displayTotal =
    activeTab === 'All' && !search.trim()
      ? TOTAL_APPLICATIONS + addedCount
      : filteredApplications.length;

  const pageNumbers = getPageNumbers(safePage, totalPages);

  if (selectedAppLive) {
    return (
      <ApplicationDetailPage
        application={selectedAppLive}
        onBack={() => setSelectedApplication(null)}
        onStatusChange={handleStatusChange}
        isDark={isDark}
      />
    );
  }

  return (
    <>
      <TopBar
        title="Applications"
        isDark={isDark}
        toggleDarkMode={toggleDarkMode}
        activePeriod={activePeriod}
        setActivePeriod={setActivePeriod}
        dateRange={dateRange}
        onMenuClick={onMenuClick}
        headerActions={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              aria-label="Export applications as CSV"
              className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <Download size={16} aria-hidden="true" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={openDrawer}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              <Plus size={16} />
              New Application
            </button>
          </div>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {applicationsKpis.map((card) => (
          <ApplicationKPICard key={card.id} card={card} />
        ))}
      </div>

      {loadError && (
        <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-400">
          {loadError}
        </p>
      )}

      {loading ? (
        <p className="text-sm text-gray-500 dark:text-gray-400">Loading applications…</p>
      ) : (
      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
        <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-gray-100">
          Recent Applications
        </h2>

        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-6 border-b border-gray-200 dark:border-gray-700">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  setCurrentPage(1);
                }}
                className={`pb-2 text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'border-b-2 border-blue-600 font-semibold text-blue-600 dark:border-blue-400 dark:text-blue-400'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <input
            type="search"
            placeholder="Search by name or ID..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-blue-400 sm:w-52"
          />
        </div>

        {applications.length === 0 ? (
          <div className="empty-state flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 dark:bg-blue-900/20">
              <FileText size={28} className="text-blue-500" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-gray-100">
              No applications yet
            </h3>
            <p className="mb-6 max-w-sm text-sm text-gray-400">
              When customers submit loan applications, they&apos;ll appear here for review.
            </p>
            <button
              type="button"
              onClick={openDrawer}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              <Plus size={16} />
              Create First Application
            </button>
          </div>
        ) : filteredApplications.length === 0 ? (
          <div className="empty-state flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800">
              <Search size={24} className="text-gray-400" />
            </div>
            <h3 className="mb-1 text-base font-semibold text-gray-900 dark:text-gray-100">
              No applications found
            </h3>
            <p className="max-w-xs text-sm text-gray-400">
              {search.trim()
                ? `No results for "${search.trim()}". Try a different name or application ID.`
                : `No ${activeTab.toLowerCase()} applications match this filter.`}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setActiveTab('All');
              }}
              className="mt-4 text-sm text-blue-600 hover:underline dark:text-blue-400"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse md:min-w-[900px]">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50">
                  {TABLE_COLUMNS.map((col) => (
                    <th
                      key={col.key}
                      className={`px-3 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500 ${
                        col.hideMobile ? 'hidden md:table-cell' : ''
                      }`}
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginatedRows.map((row) => (
                  <tr
                    key={row.id}
                    className="h-12 border-b border-gray-100 transition-colors hover:bg-gray-50/50 dark:border-gray-800 dark:hover:bg-gray-800/30"
                  >
                    <td className="px-3 font-mono text-sm text-blue-600 tabular-nums dark:text-blue-400">
                      {row.id}
                    </td>
                    <td className="px-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
                          style={{ backgroundColor: row.avatarColor }}
                        >
                          {row.initials}
                        </span>
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          {row.applicant}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 text-sm text-gray-700 dark:text-gray-300">{row.purpose}</td>
                    <td className="px-3 text-sm font-medium tabular-nums text-gray-900 dark:text-gray-100">
                      {formatAmount(row.amount)}
                    </td>
                    <td className="px-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[row.status]}`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td
                      className={`hidden px-3 text-sm font-semibold tabular-nums md:table-cell ${scoreColor(row.score)}`}
                    >
                      {row.score}
                    </td>
                    <td className="hidden px-3 text-sm text-gray-600 tabular-nums md:table-cell dark:text-gray-400">
                      {row.date}
                    </td>
                    <td className="px-3">
                      <button
                        type="button"
                        onClick={() => setSelectedApplication(row)}
                        className="cursor-pointer text-sm text-blue-600 hover:underline dark:text-blue-400"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {applications.length > 0 && filteredApplications.length > 0 && (
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {filteredApplications.length === 0
              ? 'Showing 0 of 0 applications'
              : `Showing ${rangeStart}-${rangeEnd} of ${displayTotal.toLocaleString()} applications`}
          </p>
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="rounded-md px-2.5 py-1.5 text-sm text-gray-600 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-gray-400 dark:hover:bg-gray-800"
            >
              ← Prev
            </button>
            {pageNumbers.map((page, idx) => {
              const prev = pageNumbers[idx - 1];
              const showEllipsis = prev && page - prev > 1;
              return (
                <span key={page} className="flex items-center gap-1">
                  {showEllipsis && <span className="px-1 text-sm text-gray-400">...</span>}
                  <button
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`min-w-[2rem] rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                      safePage === page
                        ? 'bg-blue-600 font-medium text-white'
                        : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
                    }`}
                  >
                    {page}
                  </button>
                </span>
              );
            })}
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="rounded-md px-2.5 py-1.5 text-sm text-gray-600 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-gray-400 dark:hover:bg-gray-800"
            >
              Next →
            </button>
          </div>
        </div>
        )}
      </div>
      )}

      <NewApplicationDrawer
        key={drawerKey}
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
        onSubmit={handleSubmit}
      />

      <SuccessToast visible={showToast} message={toastMessage} />
    </>
  );
}
