import React, { useState } from 'react';
import { CheckCircle2, FileText, Sparkles, XCircle } from 'lucide-react';
import { SAMPLE_CV_TEXT, SAMPLE_JD_TEXT } from '../data/sampleData';
import {
  ATSAnalysisResult,
  CVQuestionGroup,
  analyseATSMatch,
  generateCVQuestions,
} from '../utils/engines';
import { PageHeader } from './PageHeader';

export const CVTools: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'questions' | 'ats'>('questions');

  // F21 state
  const [cvForQuestions, setCvForQuestions] = useState('');
  const [questionGroups, setQuestionGroups] = useState<CVQuestionGroup[] | null>(null);

  // F23 state
  const [cvForAts, setCvForAts] = useState('');
  const [jdForAts, setJdForAts] = useState('');
  const [atsResult, setAtsResult] = useState<ATSAnalysisResult | null>(null);

  const handleGenerateQuestions = () => {
    if (!cvForQuestions.trim()) return;
    setQuestionGroups(generateCVQuestions(cvForQuestions));
  };

  const handleAnalyseATS = () => {
    if (!cvForAts.trim() || !jdForAts.trim()) return;
    setAtsResult(analyseATSMatch(cvForAts, jdForAts));
  };

  return (
    <div>
      <PageHeader
        title="CV Tools"
        featureId={activeTab === 'questions' ? 'F21' : 'F23'}
        subtitle={
          activeTab === 'questions'
            ? 'Paste your MBA CV to generate likely interview questions grouped by CV section.'
            : 'Compare your CV against a job description to calculate an ATS keyword match score.'
        }
      />

      {/* Tabs */}
      <div className="mb-6 inline-flex rounded-xl border border-emerald-900/10 bg-white p-1 shadow-xs">
        <button
          type="button"
          onClick={() => setActiveTab('questions')}
          className={`flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
            activeTab === 'questions'
              ? 'bg-[#2E6B30] text-white shadow-xs'
              : 'text-slate-600 hover:bg-[#F1F8E9]'
          }`}
        >
          <span>CV Question Generator</span>
          <span
            className={`rounded px-1.5 py-0.5 text-[10px] ${
              activeTab === 'questions'
                ? 'bg-white/20 text-white'
                : 'bg-slate-200/80 text-slate-600'
            }`}
          >
            F21
          </span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('ats')}
          className={`flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
            activeTab === 'ats'
              ? 'bg-[#2E6B30] text-white shadow-xs'
              : 'text-slate-600 hover:bg-[#F1F8E9]'
          }`}
        >
          <span>ATS &amp; JD Match</span>
          <span
            className={`rounded px-1.5 py-0.5 text-[10px] ${
              activeTab === 'ats' ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'
            }`}
          >
            F23
          </span>
        </button>
      </div>

      {/* Tab 1: F21 */}
      {activeTab === 'questions' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="cv-q-input" className="text-sm font-semibold text-slate-900">
                Paste your CV text
              </label>
              <button
                type="button"
                onClick={() => setCvForQuestions(SAMPLE_CV_TEXT)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#E8F5E9] px-3 py-1.5 text-xs font-semibold text-[#2E6B30] transition hover:bg-[#81C784]/35"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Use sample CV</span>
              </button>
            </div>
            <textarea
              id="cv-q-input"
              rows={8}
              value={cvForQuestions}
              onChange={(e) => setCvForQuestions(e.target.value)}
              placeholder="Paste your Education, Work experience, Projects, and Positions of responsibility…"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#2E6B30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#81C784]/40"
            />
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                disabled={!cvForQuestions.trim()}
                onClick={handleGenerateQuestions}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2E6B30] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#235325] disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <Sparkles className="h-4 w-4" />
                <span>Generate questions</span>
              </button>
            </div>
          </div>

          {questionGroups ? (
            <div className="grid gap-4 md:grid-cols-2">
              {questionGroups.map((group) => (
                <div
                  key={group.section}
                  className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-sm"
                >
                  <h3 className="text-sm font-bold uppercase tracking-wide text-[#2E6B30]">
                    {group.section}
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    {group.questions.map((q, i) => (
                      <li key={i} className="rounded-xl bg-[#F1F8E9]/80 p-3 leading-relaxed">
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#81C784] bg-white/80 p-8 text-center text-sm text-slate-500">
              Paste your CV or click <strong>Use sample CV</strong>, then select{' '}
              <strong>Generate questions</strong> to see tailored interview questions.
            </div>
          )}
        </div>
      )}

      {/* Tab 2: F23 */}
      {activeTab === 'ats' && (
        <div className="space-y-6">
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-sm">
              <div className="mb-2 flex items-center justify-between gap-2">
                <label htmlFor="ats-cv" className="text-sm font-semibold text-slate-900">
                  Your CV
                </label>
                <button
                  type="button"
                  onClick={() => setCvForAts(SAMPLE_CV_TEXT)}
                  className="cursor-pointer rounded-lg bg-[#E8F5E9] px-3 py-1 text-xs font-semibold text-[#2E6B30] hover:bg-[#81C784]/35"
                >
                  Use sample
                </button>
              </div>
              <textarea
                id="ats-cv"
                rows={8}
                value={cvForAts}
                onChange={(e) => setCvForAts(e.target.value)}
                placeholder="Paste your CV text here…"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#2E6B30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#81C784]/40"
              />
            </div>

            <div className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-sm">
              <div className="mb-2 flex items-center justify-between gap-2">
                <label htmlFor="ats-jd" className="text-sm font-semibold text-slate-900">
                  Job Description
                </label>
                <button
                  type="button"
                  onClick={() => setJdForAts(SAMPLE_JD_TEXT)}
                  className="cursor-pointer rounded-lg bg-[#E8F5E9] px-3 py-1 text-xs font-semibold text-[#2E6B30] hover:bg-[#81C784]/35"
                >
                  Use sample
                </button>
              </div>
              <textarea
                id="ats-jd"
                rows={8}
                value={jdForAts}
                onChange={(e) => setJdForAts(e.target.value)}
                placeholder="Paste the target job description here…"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#2E6B30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#81C784]/40"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={!cvForAts.trim() || !jdForAts.trim()}
              onClick={handleAnalyseATS}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2E6B30] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#235325] disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <Sparkles className="h-4 w-4" />
              <span>Analyse</span>
            </button>
          </div>

          {atsResult ? (
            <div className="space-y-4">
              <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm sm:flex-row">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    ATS Keyword Match Score
                  </span>
                  <div className="mt-1 text-4xl font-bold text-[#2E6B30]">
                    {atsResult.score}
                    <span className="text-lg font-normal text-slate-400"> / 100</span>
                  </div>
                </div>
                <div className="w-full sm:max-w-sm">
                  <div className="h-3 w-full overflow-hidden rounded-full bg-[#E8F5E9]">
                    <div
                      className="h-full rounded-full bg-[#2E6B30] transition-all duration-500"
                      style={{ width: `${atsResult.score}%` }}
                    />
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    {atsResult.matchedKeywords.length} matched · {atsResult.missingKeywords.length}{' '}
                    missing important keywords
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-sm">
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#2E6B30]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Matched Keywords ({atsResult.matchedKeywords.length})</span>
                  </div>
                  {atsResult.matchedKeywords.length === 0 ? (
                    <p className="text-xs text-slate-500">No JD keywords matched yet.</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {atsResult.matchedKeywords.map((kw) => (
                        <span
                          key={kw}
                          className="rounded-full bg-[#E8F5E9] px-3 py-1 text-xs font-medium text-[#2E6B30]"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-sm">
                  <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-amber-700">
                    <XCircle className="h-4 w-4" />
                    <span>Missing Keywords ({atsResult.missingKeywords.length})</span>
                  </div>
                  {atsResult.missingKeywords.length === 0 ? (
                    <p className="text-xs text-slate-500">All key JD terms were found in your CV!</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {atsResult.missingKeywords.map((kw) => (
                        <span
                          key={kw}
                          className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800 ring-1 ring-amber-200"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#81C784] bg-white/80 p-8 text-center text-sm text-slate-500">
              Fill both boxes (or click <strong>Use sample</strong> on each) and click{' '}
              <strong>Analyse</strong> to view your ATS score and keyword gaps.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
