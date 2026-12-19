import React from 'react';
import {
  ArrowRight,
  Building2,
  FileText,
  MessageSquareText,
  MessagesSquare,
  Sparkles,
  Users,
} from 'lucide-react';
import { FeedbackReport, RouteId } from '../types';

interface HomeDashboardProps {
  mockHistory: FeedbackReport[];
  onNavigate: (route: RouteId) => void;
  onViewReport: (report: FeedbackReport) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  mockHistory,
  onNavigate,
  onViewReport,
}) => {
  const modules: {
    id: RouteId;
    title: string;
    tag: string;
    description: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'mock',
      title: 'Mock Interview',
      tag: 'F08 · F09 · F10',
      description: 'Run a 5-question Case, Guesstimate, or HR mock with scored feedback.',
      icon: <MessageSquareText className="h-5 w-5" />,
    },
    {
      id: 'companies',
      title: 'Company Hub',
      tag: 'F28',
      description: 'Explore 6 recruiters, hiring rounds, roles offered, and CTC ranges.',
      icon: <Building2 className="h-5 w-5" />,
    },
    {
      id: 'experiences',
      title: 'Interview Experiences',
      tag: 'F29',
      description: 'Browse past interview questions shared by PGDM seniors.',
      icon: <Users className="h-5 w-5" />,
    },
    {
      id: 'cv-tools',
      title: 'CV Tools',
      tag: 'F21 · F23',
      description: 'Generate CV-based interview questions and check ATS JD match.',
      icon: <FileText className="h-5 w-5" />,
    },
    {
      id: 'hr-prep',
      title: 'HR Prep',
      tag: 'F14',
      description: 'Draft and save behavioural answers with the guided STAR builder.',
      icon: <MessagesSquare className="h-5 w-5" />,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero greeting card */}
      <section className="rounded-2xl bg-gradient-to-br from-[#2E6B30] to-[#1f4d21] p-6 text-white shadow-md sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-[#E8F5E9]">
              <Sparkles className="h-3.5 w-3.5" />
              Demo Student · PGDM 2027
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              Welcome back, Demo Student
            </h1>
            <p className="mt-1.5 max-w-xl text-sm text-emerald-100">
              Ready for campus placements? Practice a role-tailored AI mock interview and get
              instant scored feedback across structure, communication, and business insight.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('mock')}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-[#2E6B30] shadow-sm transition hover:bg-[#E8F5E9]"
          >
            <span>Start a mock interview</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Module cards */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Preparation Modules</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => onNavigate(mod.id)}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-emerald-900/10 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#81C784] hover:shadow-md"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#2E6B30] transition group-hover:bg-[#2E6B30] group-hover:text-white">
                    {mod.icon}
                  </div>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                    {mod.tag}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-slate-900">{mod.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{mod.description}</p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2E6B30]">
                <span>Open module</span>
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Recent feedback list */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Recent feedback</h2>
          {mockHistory.length > 0 && (
            <span className="text-xs font-medium text-slate-500">
              {mockHistory.length} completed {mockHistory.length === 1 ? 'session' : 'sessions'}
            </span>
          )}
        </div>

        {mockHistory.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#81C784] bg-white/80 p-8 text-center">
            <p className="text-sm font-medium text-slate-700">No mock interviews completed yet.</p>
            <p className="mt-1 text-xs text-slate-500">
              Complete a Case, Guesstimate, or HR mock interview to see your scored reports here.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('mock')}
              className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#E8F5E9] px-4 py-2 text-xs font-semibold text-[#2E6B30] transition hover:bg-[#81C784]/30"
            >
              <span>Take your first mock</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {mockHistory.map((report) => (
              <div
                key={report.id}
                className="flex flex-col gap-3 rounded-2xl border border-emerald-900/10 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-slate-900">
                      {report.interviewType} Mock · {report.targetRole}
                    </span>
                    <span className="rounded-md bg-[#E8F5E9] px-2 py-0.5 text-xs font-semibold text-[#2E6B30]">
                      {report.overallScore.toFixed(1)} / 10
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {report.date} · {report.transcript.length} questions answered · Structure{' '}
                    {report.structureScore.toFixed(1)}, Communication{' '}
                    {report.communicationScore.toFixed(1)}, Business insight{' '}
                    {report.businessInsightScore.toFixed(1)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onViewReport(report)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-xl border border-[#81C784] bg-[#F1F8E9] px-3.5 py-2 text-xs font-semibold text-[#2E6B30] transition hover:bg-[#E8F5E9] sm:self-center"
                >
                  <span>View report</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
