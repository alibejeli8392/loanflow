import { useState } from 'react';
import { Check, X, MessageSquare } from 'lucide-react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import {
  enrichApplicationDetail,
  getScoreMeta,
  estimateMonthlyPayment,
  DEFAULT_TIMELINE,
  DEFAULT_ACTIVITY,
  DEFAULT_NOTES,
} from '../data/applicationDetailData';
import { getChartColors } from '../utils/chartColors';

const statusStyles = {
  Approved:
    'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Pending:
    'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  Rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

function InfoCard({ title, children }) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
      <h3 className="mb-4 text-sm font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
      {children}
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <span className="text-gray-500 dark:text-gray-400">{label}</span>
      <span className="text-right font-medium text-gray-900 tabular-nums dark:text-gray-100">
        {value}
      </span>
    </div>
  );
}

function CreditGauge({ score, isDark }) {
  const meta = getScoreMeta(score);
  const COLORS = getChartColors(isDark);
  const chartData = [{ value: meta.value, fill: meta.fill }];

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-36 w-36">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="72%"
            outerRadius="100%"
            barSize={10}
            data={chartData}
            startAngle={90}
            endAngle={-270}
          >
            <PolarAngleAxis type="number" domain={[0, 850]} angleAxisId={0} tick={false} />
            <RadialBar
              background={{ fill: COLORS.ringTrack }}
              dataKey="value"
              cornerRadius={8}
              isAnimationActive={false}
            />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">{meta.display}</span>
          <span className="text-xs text-gray-500">Credit Score</span>
        </div>
      </div>
      <p className="mt-2 text-sm font-semibold" style={{ color: meta.fill }}>
        {meta.label}
      </p>
    </div>
  );
}

function TimelineItem({ item, isLast }) {
  const dotClass = {
    completed: 'bg-blue-600 ring-4 ring-blue-100 dark:ring-blue-900/40',
    'in-progress': 'bg-yellow-500 animate-pulse-dot ring-4 ring-yellow-100 dark:ring-yellow-900/30',
    pending: 'bg-gray-300 dark:bg-gray-600',
  }[item.status];

  return (
    <div className="relative flex gap-4 pb-8 last:pb-0">
      {!isLast && (
        <div className="absolute top-3 left-[11px] h-[calc(100%-12px)] w-0.5 bg-gray-200 dark:bg-gray-700" />
      )}
      <div className={`relative z-10 mt-0.5 h-6 w-6 shrink-0 rounded-full ${dotClass}`} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-medium text-gray-900 dark:text-gray-100">{item.title}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {item.date}
            {item.time ? ` · ${item.time}` : ''}
          </p>
        </div>
        <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
        {item.status === 'completed' && (
          <span className="mt-1 inline-block text-xs text-blue-600 dark:text-blue-400">✓ completed</span>
        )}
        {item.status === 'in-progress' && (
          <span className="mt-1 inline-block text-xs text-yellow-600 dark:text-yellow-400">
            ⟳ in progress
          </span>
        )}
        {item.status === 'pending' && (
          <span className="mt-1 inline-block text-xs text-gray-400">○ pending</span>
        )}
      </div>
    </div>
  );
}

export default function ApplicationDetailPage({
  application,
  onBack,
  onStatusChange,
  isDark,
}) {
  const detail = enrichApplicationDetail(application);
  const [status, setStatus] = useState(application.status);
  const [notes, setNotes] = useState(DEFAULT_NOTES);
  const [noteText, setNoteText] = useState('');

  const monthlyPayment = estimateMonthlyPayment(detail.amount, detail.term);

  const updateStatus = (newStatus) => {
    setStatus(newStatus);
    onStatusChange?.(application.id, newStatus);
  };

  const handleAddNote = () => {
    if (!noteText.trim()) return;
    setNotes((prev) => [
      {
        id: Date.now(),
        author: 'Alex Morgan',
        initials: 'AM',
        color: '#4F6EF7',
        time: 'Just now',
        text: noteText.trim(),
      },
      ...prev,
    ]);
    setNoteText('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="mb-3 text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            ← Applications
          </button>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-mono text-xl font-bold text-gray-900 dark:text-gray-100">
              {detail.id}
            </h1>
            <span
              className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[status]}`}
            >
              {status}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => updateStatus('Approved')}
            className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700"
          >
            <Check size={16} />
            Approve
          </button>
          <button
            type="button"
            onClick={() => updateStatus('Rejected')}
            className="flex items-center gap-2 rounded-lg border-2 border-red-500 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
          >
            <X size={16} />
            Reject
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <InfoCard title="Loan Details">
          <div className="space-y-3">
            <DetailRow label="Loan Purpose" value={detail.purpose} />
            <DetailRow label="Amount" value={`$${detail.amount.toLocaleString()}`} />
            <DetailRow label="Term" value={detail.term} />
            <DetailRow label="Monthly Payment" value={`$${monthlyPayment.toLocaleString()}/mo`} />
          </div>
        </InfoCard>

        <InfoCard title="Applicant Info">
          <div className="space-y-3">
            <DetailRow label="Full Name" value={detail.name} />
            <DetailRow label="Email" value={detail.email} />
            <DetailRow label="Phone" value={detail.phone} />
            <DetailRow label="Employment Status" value={detail.employment} />
            <DetailRow label="Annual Income" value={`$${detail.income.toLocaleString()}`} />
          </div>
        </InfoCard>

        <InfoCard title="Credit Summary">
          <CreditGauge score={detail.score} isDark={isDark} />
          <div className="mt-4 space-y-2.5 border-t border-gray-100 pt-4 dark:border-gray-700">
            <DetailRow label="Payment History" value={detail.paymentHistory} />
            <DetailRow label="Debt Ratio" value={detail.debtRatio} />
            <DetailRow label="Credit Age" value={detail.creditAge} />
          </div>
        </InfoCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <InfoCard title="Application Timeline">
            <div className="pl-1">
              {DEFAULT_TIMELINE.map((item, i) => (
                <TimelineItem
                  key={item.title}
                  item={item}
                  isLast={i === DEFAULT_TIMELINE.length - 1}
                />
              ))}
            </div>
          </InfoCard>
        </div>

        <div className="lg:col-span-2">
          <InfoCard title="Activity Log">
            <ul className="space-y-4">
              {DEFAULT_ACTIVITY.map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.actor}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-gray-900 dark:text-gray-100">{item.text}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </InfoCard>
        </div>
      </div>

      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700/50 dark:bg-gray-800">
        <h3 className="mb-4 text-sm font-semibold text-gray-900 dark:text-gray-100">Notes</h3>
        {notes.length === 0 && (
          <div className="empty-state mb-4 flex flex-col items-center rounded-xl border border-dashed border-gray-200 py-8 text-center dark:border-gray-700">
            <MessageSquare size={20} className="mb-2 text-gray-300 dark:text-gray-600" />
            <p className="text-sm text-gray-400">No notes yet</p>
            <p className="mt-1 text-xs text-gray-300 dark:text-gray-500">
              Add a note below to start the conversation
            </p>
          </div>
        )}
        <textarea
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          placeholder="Add a note about this application..."
          rows={3}
          className="w-full resize-none rounded-xl border border-gray-200 bg-transparent px-4 py-3 text-sm text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:text-gray-100"
        />
        <button
          type="button"
          onClick={handleAddNote}
          className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
        >
          Add Note
        </button>
        {notes.length > 0 && (
        <ul className="mt-6 space-y-4">
          {notes.map((note) => (
            <li
              key={note.id}
              className="rounded-lg border border-gray-100 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900/50"
            >
              <div className="mb-2 flex items-center gap-2">
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold text-white"
                  style={{ backgroundColor: note.color }}
                >
                  {note.initials}
                </span>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {note.author}
                  </p>
                  <p className="text-xs text-gray-500">{note.time}</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300">{note.text}</p>
            </li>
          ))}
        </ul>
        )}
      </div>
    </div>
  );
}
