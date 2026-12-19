import React, { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Flag, X } from 'lucide-react';
import { INTERVIEW_EXPERIENCES } from '../data/sampleData';
import { InterviewExperience } from '../types';
import { PageHeader } from './PageHeader';

const REPORT_REASONS = [
  'Inaccurate or misleading information',
  'Confidential / NDA-restricted content',
  'Inappropriate language or spam',
  'Duplicate or wrong company tag',
];

export const InterviewExperiences: React.FC = () => {
  const [companyFilter, setCompanyFilter] = useState('All');
  const [roleFilter, setRoleFilter] = useState('All');
  const [roundFilter, setRoundFilter] = useState('All');

  const [reportingExp, setReportingExp] = useState<InterviewExperience | null>(null);
  const [reportReason, setReportReason] = useState(REPORT_REASONS[0]);
  const [reportComment, setReportComment] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);

  const companies = useMemo(
    () => ['All', ...Array.from(new Set(INTERVIEW_EXPERIENCES.map((e) => e.company)))],
    []
  );
  const roles = useMemo(
    () => ['All', ...Array.from(new Set(INTERVIEW_EXPERIENCES.map((e) => e.role)))],
    []
  );
  const rounds = useMemo(
    () => ['All', ...Array.from(new Set(INTERVIEW_EXPERIENCES.map((e) => e.round)))],
    []
  );

  const filtered = INTERVIEW_EXPERIENCES.filter((exp) => {
    if (companyFilter !== 'All' && exp.company !== companyFilter) return false;
    if (roleFilter !== 'All' && exp.role !== roleFilter) return false;
    if (roundFilter !== 'All' && exp.round !== roundFilter) return false;
    return true;
  });

  const openReportModal = (exp: InterviewExperience) => {
    setReportingExp(exp);
    setReportReason(REPORT_REASONS[0]);
    setReportComment('');
    setReportSubmitted(false);
  };

  const submitReport = (e: React.FormEvent) => {
    e.preventDefault();
    setReportSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        title="Past Interview Experiences"
        featureId="F29"
        subtitle="Real-style interview transcripts shared by seniors across consulting, product, marketing, finance, and general management."
      />

      {/* Filters */}
      <div className="mb-6 grid gap-3 rounded-2xl border border-emerald-900/10 bg-white p-4 shadow-xs sm:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">Company</label>
          <select
            value={companyFilter}
            onChange={(e) => setCompanyFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-[#2E6B30] focus:bg-white focus:outline-none"
          >
            {companies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">Role</label>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-[#2E6B30] focus:bg-white focus:outline-none"
          >
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">Round</label>
          <select
            value={roundFilter}
            onChange={(e) => setRoundFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-[#2E6B30] focus:bg-white focus:outline-none"
          >
            {rounds.map((rd) => (
              <option key={rd} value={rd}>
                {rd}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Experiences list */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#81C784] bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-700">
            No interview experiences match the selected filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setCompanyFilter('All');
              setRoleFilter('All');
              setRoundFilter('All');
            }}
            className="mt-3 cursor-pointer text-xs font-semibold text-[#2E6B30] underline"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((exp) => (
            <article
              key={exp.id}
              className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-bold text-slate-900">{exp.company}</h2>
                    <span className="rounded-full bg-[#E8F5E9] px-2.5 py-0.5 text-xs font-semibold text-[#2E6B30]">
                      {exp.role}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                      {exp.round}
                    </span>
                  </div>
                  <p className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                    <span>Posted by {exp.seniorLabel}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {exp.date}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openReportModal(exp)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span>Report</span>
                  <span className="rounded bg-slate-100 px-1 text-[10px] text-slate-500">F07</span>
                </button>
              </div>

              <p className="mt-3 text-sm text-slate-600">{exp.summary}</p>

              <div className="mt-4 rounded-xl bg-[#F1F8E9]/70 p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#2E6B30]">
                  Questions Asked
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-800">
                  {exp.questions.map((q, idx) => (
                    <li key={idx}>{q}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Report Modal (F07) */}
      {reportingExp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900">Report Experience</h3>
                <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-xs font-medium text-slate-600">
                  F07
                </span>
              </div>
              <button
                type="button"
                onClick={() => setReportingExp(null)}
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {reportSubmitted ? (
              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-3 rounded-xl bg-[#E8F5E9] p-4 text-sm text-[#2E6B30]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  <p>Thanks, our team will review this within 24 hours.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setReportingExp(null)}
                  className="w-full cursor-pointer rounded-xl bg-[#2E6B30] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#235325]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={submitReport} className="mt-4 space-y-4">
                <p className="text-xs text-slate-500">
                  Reporting post for <strong>{reportingExp.company}</strong> ({reportingExp.round})
                </p>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Reason</label>
                  <select
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-[#2E6B30] focus:bg-white focus:outline-none"
                  >
                    {REPORT_REASONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">
                    Additional comments (optional)
                  </label>
                  <textarea
                    rows={3}
                    value={reportComment}
                    onChange={(e) => setReportComment(e.target.value)}
                    placeholder="Share brief details to help our moderation team…"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-[#2E6B30] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setReportingExp(null)}
                    className="cursor-pointer rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-xl bg-[#2E6B30] px-4 py-2 text-sm font-semibold text-white hover:bg-[#235325]"
                  >
                    Submit report
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
