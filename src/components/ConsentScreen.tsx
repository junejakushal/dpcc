import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2 } from 'lucide-react';

interface ConsentScreenProps {
  onAgree: () => void;
  onOpenLegal: (page: 'terms' | 'privacy') => void;
}

export const ConsentScreen: React.FC<ConsentScreenProps> = ({ onAgree, onOpenLegal }) => {
  const [checked, setChecked] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F1F8E9] px-4 py-10">
      <div className="w-full max-w-xl rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-md sm:p-8">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#2E6B30]">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Privacy Notice &amp; Consent</h1>
              <p className="text-xs text-slate-500">Signed in as Demo Student, PGDM 2027</p>
            </div>
          </div>
          <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-xs font-medium text-slate-600">
            F04
          </span>
        </div>

        <div className="space-y-4 rounded-xl bg-[#F1F8E9]/80 p-4 text-sm leading-relaxed text-slate-700">
          <div>
            <h2 className="font-semibold text-slate-900">What data PlaceMate collects</h2>
            <ul className="mt-1.5 list-disc space-y-1 pl-5">
              <li>
                <strong>Profile details:</strong> your name, programme, and graduation batch (e.g.
                Demo Student, PGDM 2027).
              </li>
              <li>
                <strong>CV text:</strong> resume content you paste into CV Tools for interview
                question generation and ATS keyword matching.
              </li>
              <li>
                <strong>Interview answers:</strong> your text responses in AI mock interviews and
                saved STAR answers in HR Prep.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">Why we collect it</h2>
            <p className="mt-1">
              We use this information solely to personalise your placement practice, generate
              tailored interview questions, and produce scored feedback reports. In this prototype,
              all data stays locally in your browser&apos;s storage.
            </p>
          </div>

          <p className="rounded-lg bg-white px-3 py-2 text-xs text-slate-600 ring-1 ring-emerald-900/10">
            You can withdraw your consent or request account and data deletion at any time in{' '}
            <strong className="text-[#2E6B30]">Settings</strong>. Read our{' '}
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="cursor-pointer font-medium text-[#2E6B30] underline"
            >
              Privacy Policy
            </button>{' '}
            and{' '}
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="cursor-pointer font-medium text-[#2E6B30] underline"
            >
              Terms of Use
            </button>
            .
          </p>
        </div>

        <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-3.5 transition hover:bg-slate-50">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#2E6B30]"
          />
          <span className="text-sm text-slate-700">
            I have read this privacy notice and consent to PlaceMate processing my profile, CV text,
            and interview answers to personalise practice and feedback.
          </span>
        </label>

        <button
          type="button"
          disabled={!checked}
          onClick={onAgree}
          className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2E6B30] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#235325] disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>I agree</span>
        </button>
      </div>
    </div>
  );
};
