import React, { useState } from 'react';
import { CheckCircle2, FileText, Mail, Send, ShieldCheck } from 'lucide-react';
import { PageHeader } from './PageHeader';

interface HelpPageProps {
  onOpenLegal: (page: 'terms' | 'privacy') => void;
}

const CATEGORIES = [
  'Data Privacy & Consent',
  'Content / Interview Experience Takedown',
  'Account or Technical Issue',
  'Other Grievance',
];

export const HelpPage: React.FC<HelpPageProps> = ({ onOpenLegal }) => {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [description, setDescription] = useState('');
  const [ticketNumber, setTicketNumber] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;
    const num = Math.floor(10000 + Math.random() * 90000);
    setTicketNumber(`GRV-${num}`);
    setDescription('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Help & Grievance Redressal"
        featureId="F06"
        subtitle="Reach our Grievance Officer, submit a formal complaint, or review our legal policies."
      />

      {/* Grievance Officer details */}
      <section className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#2E6B30]">
            <Mail className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Grievance Officer Contact</h2>
            <p className="mt-1 text-sm font-medium text-slate-800">
              Grievance Officer: Ananya Deshmukh,{' '}
              <a
                href="mailto:grievance@placemate.example"
                className="text-[#2E6B30] underline"
              >
                grievance@placemate.example
              </a>
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#F1F8E9] px-3 py-1.5 text-xs font-medium text-[#2E6B30]">
              <ShieldCheck className="h-4 w-4" />
              We acknowledge complaints within 24 hours and resolve them within 15 days.
            </p>
          </div>
        </div>
      </section>

      {/* Complaint form */}
      <section className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">Submit a Complaint</h2>
        <p className="mt-1 text-xs text-slate-500">
          Use this form to raise a privacy, content moderation, or service grievance.
        </p>

        {ticketNumber && (
          <div className="mt-4 flex items-start gap-3 rounded-xl bg-[#E8F5E9] p-4 text-sm text-[#2E6B30]">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-semibold">
                Complaint submitted. Ticket number: {ticketNumber}
              </p>
              <p className="mt-0.5 text-xs">
                We will acknowledge your complaint within 24 hours and resolve it within 15 days.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label htmlFor="grv-cat" className="mb-1 block text-xs font-medium text-slate-700">
              Category
            </label>
            <select
              id="grv-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 focus:border-[#2E6B30] focus:bg-white focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="grv-desc" className="mb-1 block text-xs font-medium text-slate-700">
              Description
            </label>
            <textarea
              id="grv-desc"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your issue or concern clearly…"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#2E6B30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#81C784]/40"
            />
          </div>

          <button
            type="submit"
            disabled={!description.trim()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2E6B30] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#235325] disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <Send className="h-4 w-4" />
            <span>Submit complaint</span>
          </button>
        </form>
      </section>

      {/* Legal links (F07) */}
      <section className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-[#2E6B30]" />
          <h2 className="text-base font-semibold text-slate-900">Policies &amp; Legal</h2>
          <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-xs font-medium text-slate-600">
            F07
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onOpenLegal('terms')}
            className="cursor-pointer rounded-xl border border-[#81C784] bg-[#F1F8E9] px-4 py-2 text-sm font-semibold text-[#2E6B30] transition hover:bg-[#E8F5E9]"
          >
            Terms of Use
          </button>
          <button
            type="button"
            onClick={() => onOpenLegal('privacy')}
            className="cursor-pointer rounded-xl border border-[#81C784] bg-[#F1F8E9] px-4 py-2 text-sm font-semibold text-[#2E6B30] transition hover:bg-[#E8F5E9]"
          >
            Privacy Policy
          </button>
        </div>
      </section>
    </div>
  );
};
