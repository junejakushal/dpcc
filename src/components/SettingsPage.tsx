import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Shield, Trash2, UserCircle2, X } from 'lucide-react';
import { PageHeader } from './PageHeader';

interface SettingsPageProps {
  consentGiven: boolean;
  onToggleConsent: (nextValue: boolean) => void;
  onDeleteAccountData: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  consentGiven,
  onToggleConsent,
  onDeleteAccountData,
}) => {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletionRef, setDeletionRef] = useState<string | null>(null);

  const handleConfirmDelete = () => {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    setDeletionRef(`DEL-${randomNum}`);
    onDeleteAccountData();
    setConfirmOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings & Data Controls"
        featureId="F05"
        subtitle="Manage your demo profile, privacy consent preference, and account data deletion requests."
      />

      {/* Profile details */}
      <section className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F5E9] text-[#2E6B30]">
            <UserCircle2 className="h-7 w-7" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Demo Student</h2>
            <p className="text-sm text-slate-600">PGDM 2027 · demo.student@placemate.example</p>
          </div>
        </div>
      </section>

      {/* Withdraw consent toggle (F04) */}
      <section className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#2E6B30]" />
              <h2 className="text-base font-semibold text-slate-900">Data Processing Consent</h2>
              <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-xs font-medium text-slate-600">
                F04
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {consentGiven
                ? 'You have consented to PlaceMate processing your profile, CV text, and interview answers.'
                : 'Consent is currently withdrawn. Toggle off to re-enable or withdraw consent at any time.'}
            </p>
          </div>

          <label className="inline-flex shrink-0 cursor-pointer items-center gap-3">
            <span className="text-xs font-semibold text-slate-700">Withdraw consent</span>
            <button
              type="button"
              role="switch"
              aria-checked={!consentGiven}
              onClick={() => onToggleConsent(!consentGiven)}
              className={`relative inline-flex h-6 w-11 cursor-pointer items-center rounded-full transition ${
                !consentGiven ? 'bg-amber-600' : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                  !consentGiven ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </label>
        </div>
      </section>

      {/* Account & data deletion (F05) */}
      <section className="rounded-2xl border border-rose-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-rose-600" />
          <h2 className="text-base font-semibold text-slate-900">Account &amp; Data Deletion</h2>
          <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-xs font-medium text-slate-600">
            F05
          </span>
        </div>
        <p className="mt-1.5 text-sm text-slate-600">
          Request permanent erasure of your profile, saved STAR answers, CV inputs, and mock
          interview history.
        </p>

        {deletionRef && (
          <div className="mt-4 flex items-start gap-3 rounded-xl bg-[#E8F5E9] p-4 text-sm text-[#2E6B30]">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-semibold">
                Request received. Reference: {deletionRef}
              </p>
              <p className="mt-0.5">
                Your data will be erased and you will be notified by email.
              </p>
            </div>
          </div>
        )}

        <div className="mt-4">
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
          >
            <Trash2 className="h-4 w-4" />
            <span>Delete my account and data</span>
          </button>
        </div>
      </section>

      {/* Confirmation dialog */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Confirm data deletion</h3>
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Are you sure you want to delete your account and erase all saved mock history and
              STAR answers? This action cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="cursor-pointer rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="cursor-pointer rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
              >
                Yes, delete my data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
