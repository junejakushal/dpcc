import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { PageHeader } from './PageHeader';

interface LegalPagesProps {
  page: 'terms' | 'privacy';
  onBack: () => void;
}

export const LegalPages: React.FC<LegalPagesProps> = ({ page, onBack }) => {
  if (page === 'terms') {
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#2E6B30] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        <PageHeader
          title="Terms of Use"
          featureId="F07"
          subtitle="Placeholder policy for the PlaceMate course prototype."
        />

        <div className="space-y-5 rounded-2xl border border-emerald-900/10 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-sm">
          <section>
            <h2 className="text-base font-semibold text-slate-900">1. Use of Service</h2>
            <p className="mt-1">
              PlaceMate is an educational placement-preparation prototype designed for MBA students
              in India. All company profiles, CTC figures, and interview experiences shown in this
              prototype are fictional sample data for demonstration purposes.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900">2. User Content Rules</h2>
            <p className="mt-1">
              Users must not post confidential employer materials, non-disclosure-protected
              interview questions, defamatory statements, or personal data of third parties. Any
              flagged post may be reported using the Report button and is reviewed within 24 hours.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-slate-900">3. Contact</h2>
            <p className="mt-1">
              For questions or grievances regarding these terms, please contact our Grievance
              Officer at <strong>grievance@placemate.example</strong>.
            </p>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#2E6B30] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back</span>
      </button>

      <PageHeader
        title="Privacy Policy"
        featureId="F07"
        subtitle="Placeholder privacy policy for the PlaceMate course prototype."
      />

      <div className="space-y-5 rounded-2xl border border-emerald-900/10 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-sm">
        <section>
          <h2 className="text-base font-semibold text-slate-900">1. Data Collected</h2>
          <p className="mt-1">
            PlaceMate processes demo profile details, CV text pasted into CV Tools, mock interview
            responses, and saved STAR answers. In this prototype, all state is stored only in your
            browser&apos;s localStorage and is never transmitted to an external server.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">2. Purposes of Processing</h2>
          <p className="mt-1">
            Data is used exclusively to personalise interview practice, compute rule-based mock
            feedback scores, generate CV-based questions, and calculate ATS keyword match scores.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">3. User Rights</h2>
          <p className="mt-1">
            You have the right to withdraw consent at any time and to request full erasure of your
            account and data from the Settings page.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">4. Contact</h2>
          <p className="mt-1">
            Grievance Officer: Ananya Deshmukh, <strong>grievance@placemate.example</strong>.
            Complaints are acknowledged within 24 hours and resolved within 15 days.
          </p>
        </section>
      </div>
    </div>
  );
};
