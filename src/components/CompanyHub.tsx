import React, { useState } from 'react';
import { ArrowLeft, Briefcase, Building2, IndianRupee, MapPin, Search } from 'lucide-react';
import { COMPANIES } from '../data/sampleData';
import { CompanyProfile } from '../types';
import { PageHeader } from './PageHeader';

export const CompanyHub: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<CompanyProfile | null>(null);

  const filtered = COMPANIES.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.sector.toLowerCase().includes(q) ||
      c.rolesOffered.some((r) => r.toLowerCase().includes(q))
    );
  });

  if (selectedCompany) {
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => setSelectedCompany(null)}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#2E6B30] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to all companies</span>
        </button>

        <PageHeader
          title={selectedCompany.name}
          featureId="F28"
          subtitle={`${selectedCompany.sector} · ${selectedCompany.headquarters}`}
        />

        <div className="grid gap-5 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <div className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm">
              <h2 className="text-base font-semibold text-slate-900">Business Overview</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {selectedCompany.overview}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm">
              <h2 className="text-base font-semibold text-slate-900">Selection Process (Rounds)</h2>
              <ol className="mt-4 space-y-3">
                {selectedCompany.selectionProcess.map((round, index) => (
                  <li key={round} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E8F5E9] text-xs font-bold text-[#2E6B30]">
                      {index + 1}
                    </span>
                    <span className="pt-0.5">{round}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="space-y-5">
            <div className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <IndianRupee className="h-4 w-4 text-[#2E6B30]" />
                <span>Past CTC Range (Sample)</span>
              </div>
              <p className="mt-2 text-2xl font-bold text-[#2E6B30]">
                {selectedCompany.ctcRangeLpa}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Indicative sample figure in lakh per annum.
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Briefcase className="h-4 w-4 text-[#2E6B30]" />
                <span>Roles Offered</span>
              </div>
              <ul className="mt-3 space-y-2">
                {selectedCompany.rolesOffered.map((role) => (
                  <li
                    key={role}
                    className="rounded-xl bg-[#F1F8E9] px-3 py-2 text-sm font-medium text-slate-800"
                  >
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Company Hub"
        featureId="F28"
        subtitle="Explore fictional campus recruiters, hiring rounds, roles offered, and sample CTC ranges."
      />

      {/* Search bar */}
      <div className="relative mb-6">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by company name, sector, or role…"
          className="w-full rounded-xl border border-emerald-900/15 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 shadow-xs placeholder-slate-400 focus:border-[#2E6B30] focus:outline-none focus:ring-2 focus:ring-[#81C784]/40"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#81C784] bg-white p-10 text-center">
          <p className="text-sm font-medium text-slate-700">No companies match &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-3 cursor-pointer text-xs font-semibold text-[#2E6B30] underline"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((company) => (
            <button
              key={company.id}
              type="button"
              onClick={() => setSelectedCompany(company)}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-emerald-900/10 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#81C784] hover:shadow-md"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#2E6B30]">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-[#F1F8E9] px-2.5 py-1 text-xs font-semibold text-[#2E6B30]">
                    {company.ctcRangeLpa}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-[#2E6B30]">
                  {company.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-500">{company.sector}</p>
                <p className="mt-2 text-sm text-slate-600">{company.tagline}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {company.headquarters}
                </span>
                <span className="font-semibold text-[#2E6B30]">View profile →</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
