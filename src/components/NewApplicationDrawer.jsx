import { useState } from 'react';
import { X, Check } from 'lucide-react';

const STEPS = ['Loan Info', 'Personal Info', 'Review'];
const PURPOSES = ['Debt Consolidation', 'Home Improvement', 'Major Purchase', 'Business'];
const QUICK_AMOUNTS = ['5000', '10000', '25000', '50000'];
const TERMS = ['12 months', '24 months', '36 months', '48 months', '60 months'];
const EMPLOYMENT_OPTIONS = ['Employed', 'Self-Employed', 'Other'];

const EMPTY_FORM = {
  purpose: '',
  amount: '',
  term: '36 months',
  name: '',
  email: '',
  phone: '',
  income: '',
  employment: 'Employed',
};

const inputClass =
  'w-full rounded-xl border border-gray-200 bg-transparent px-4 py-2.5 text-gray-900 outline-none transition-shadow focus:ring-2 focus:ring-blue-500 dark:border-gray-700 dark:text-gray-100';

const labelClass = 'mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300';

function getTermMonths(term) {
  const match = term.match(/(\d+)/);
  return match ? Number(match[1]) : 36;
}

export default function NewApplicationDrawer({ isOpen, onClose, onSubmit }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(EMPTY_FORM);

  const update = (fields) => setFormData((prev) => ({ ...prev, ...fields }));

  const nextStep = () => setCurrentStep((s) => Math.min(3, s + 1));
  const prevStep = () => setCurrentStep((s) => Math.max(1, s - 1));

  const handleSubmit = () => {
    onSubmit(formData);
    setFormData(EMPTY_FORM);
    setCurrentStep(1);
  };

  const monthlyPayment = formData.amount
    ? Math.round((Number(formData.amount) / getTermMonths(formData.term)) * 1.08)
    : 0;

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isOpen}
    >
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`absolute top-0 right-0 flex h-full w-[480px] max-w-full flex-col bg-white shadow-2xl transition-transform duration-300 ease-out dark:bg-gray-900 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-application-title"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-gray-100 p-6 dark:border-gray-800">
          <div>
            <h2
              id="new-application-title"
              className="text-lg font-semibold text-gray-900 dark:text-gray-100"
            >
              New Application
            </h2>
            <p className="mt-0.5 text-sm text-gray-400">Step {currentStep} of 3</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Close drawer"
          >
            <X size={20} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" />
          </button>
        </div>

        <div className="h-1 w-full shrink-0 bg-gray-100 dark:bg-gray-800">
          <div
            className="h-full bg-blue-600 transition-all duration-500"
            style={{ width: `${(currentStep / 3) * 100}%` }}
          />
        </div>

        <div className="flex shrink-0 items-center justify-center gap-3 border-b border-gray-100 py-4 dark:border-gray-800">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center gap-1.5">
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                  i + 1 < currentStep
                    ? 'bg-blue-600 text-white'
                    : i + 1 === currentStep
                      ? 'bg-blue-600 text-white ring-4 ring-blue-100 dark:ring-blue-900/40'
                      : 'bg-gray-100 text-gray-400 dark:bg-gray-800'
                }`}
              >
                {i + 1 < currentStep ? '✓' : i + 1}
              </div>
              <span
                className={`text-xs font-medium ${
                  i + 1 === currentStep
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-gray-400'
                }`}
              >
                {label}
              </span>
              {i < 2 && <div className="mx-1 h-px w-8 bg-gray-200 dark:bg-gray-700" />}
            </div>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto pb-28">
          {currentStep === 1 && (
            <div className="flex flex-col gap-5 p-6">
              <fieldset>
                <legend className={labelClass}>Loan Purpose *</legend>
                <div className="grid grid-cols-2 gap-2">
                  {PURPOSES.map((purpose) => (
                    <button
                      key={purpose}
                      type="button"
                      onClick={() => update({ purpose })}
                      className={`rounded-xl border-2 p-3 text-left text-sm font-medium transition-all ${
                        formData.purpose === purpose
                          ? 'border-blue-600 bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                          : 'border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600'
                      }`}
                    >
                      {purpose}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="loan-amount" className={labelClass}>
                  Loan Amount *
                </label>
                <div className="relative">
                  <span className="absolute top-1/2 left-3 -translate-y-1/2 font-medium text-gray-400">
                    $
                  </span>
                  <input
                    id="loan-amount"
                    type="number"
                    value={formData.amount}
                    onChange={(e) => update({ amount: e.target.value })}
                    placeholder="0"
                    className={`${inputClass} pl-7`}
                  />
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {QUICK_AMOUNTS.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => update({ amount: amt })}
                      className="rounded-full border border-gray-200 px-3 py-1 text-xs transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-gray-700 dark:hover:border-blue-500 dark:hover:text-blue-400"
                    >
                      ${Number(amt).toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="loan-term" className={labelClass}>
                  Loan Term
                </label>
                <select
                  id="loan-term"
                  value={formData.term}
                  onChange={(e) => update({ term: e.target.value })}
                  className={`${inputClass} dark:bg-gray-900`}
                >
                  {TERMS.map((term) => (
                    <option key={term} value={term}>
                      {term}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="flex flex-col gap-4 p-6">
              <div>
                <label htmlFor="applicant-name" className={labelClass}>
                  Full Name *
                </label>
                <input
                  id="applicant-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => update({ name: e.target.value })}
                  placeholder="e.g. Sarah Johnson"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="applicant-email" className={labelClass}>
                  Email Address *
                </label>
                <input
                  id="applicant-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => update({ email: e.target.value })}
                  placeholder="sarah@example.com"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="applicant-phone" className={labelClass}>
                  Phone Number
                </label>
                <input
                  id="applicant-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => update({ phone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="annual-income" className={labelClass}>
                  Annual Income *
                </label>
                <div className="relative">
                  <span className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400">$</span>
                  <input
                    id="annual-income"
                    type="number"
                    value={formData.income}
                    onChange={(e) => update({ income: e.target.value })}
                    placeholder="0"
                    className={`${inputClass} pl-7`}
                  />
                </div>
              </div>
              <fieldset>
                <legend className={labelClass}>Employment Status</legend>
                <div className="grid grid-cols-3 gap-2">
                  {EMPLOYMENT_OPTIONS.map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => update({ employment: status })}
                      className={`rounded-xl border-2 p-2.5 text-sm font-medium transition-all ${
                        formData.employment === status
                          ? 'border-blue-600 bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                          : 'border-gray-200 hover:border-gray-300 dark:border-gray-700'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>
          )}

          {currentStep === 3 && (
            <div className="p-6">
              <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                Please review your application before submitting.
              </p>
              <div className="mb-6 space-y-3 rounded-xl bg-gray-50 p-4 dark:bg-gray-800">
                {[
                  ['Loan Purpose', formData.purpose],
                  ['Loan Amount', formData.amount ? `$${Number(formData.amount).toLocaleString()}` : null],
                  ['Loan Term', formData.term],
                  ['Applicant', formData.name],
                  ['Email', formData.email],
                  ['Annual Income', formData.income ? `$${Number(formData.income).toLocaleString()}` : null],
                  ['Employment', formData.employment],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-gray-400">{label}</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {value || '—'}
                    </span>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-900/20">
                <p className="mb-1 text-xs text-blue-500 dark:text-blue-400">
                  Estimated Monthly Payment
                </p>
                <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">
                  ${monthlyPayment.toLocaleString()}
                  <span className="text-sm font-normal">/mo</span>
                </p>
                <p className="mt-1 text-xs text-blue-400">
                  Based on estimated 8% APR over {formData.term}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="absolute right-0 bottom-0 left-0 flex items-center justify-between border-t border-gray-100 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <button
            type="button"
            onClick={prevStep}
            className={`text-sm text-gray-500 transition-colors hover:text-gray-700 dark:hover:text-gray-300 ${
              currentStep === 1 ? 'invisible' : ''
            }`}
          >
            ← Back
          </button>
          {currentStep < 3 ? (
            <button
              type="button"
              onClick={nextStep}
              className="rounded-xl bg-blue-600 px-6 py-2.5 font-medium text-white transition-colors hover:bg-blue-700"
            >
              Continue →
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="flex items-center gap-2 rounded-xl bg-green-600 px-6 py-2.5 font-medium text-white transition-colors hover:bg-green-700"
            >
              <Check size={16} />
              Submit Application
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
