import React, { useState } from 'react';
import { CheckCircle2, Save, Trash2 } from 'lucide-react';
import { HR_QUESTIONS } from '../data/sampleData';
import { HRQuestion, SavedSTARAnswer } from '../types';
import { PageHeader } from './PageHeader';

interface HRPrepProps {
  savedAnswers: SavedSTARAnswer[];
  onSaveAnswer: (answer: SavedSTARAnswer) => void;
  onDeleteAnswer: (id: string) => void;
}

export const HRPrep: React.FC<HRPrepProps> = ({
  savedAnswers,
  onSaveAnswer,
  onDeleteAnswer,
}) => {
  const [selectedQuestion, setSelectedQuestion] = useState<HRQuestion>(HR_QUESTIONS[0]);
  const [situation, setSituation] = useState('');
  const [task, setTask] = useState('');
  const [action, setAction] = useState('');
  const [result, setResult] = useState('');
  const [justSaved, setJustSaved] = useState(false);

  const selectQuestion = (q: HRQuestion) => {
    setSelectedQuestion(q);
    setJustSaved(false);
    const existing = savedAnswers.find((a) => a.questionId === q.id);
    if (existing) {
      setSituation(existing.situation);
      setTask(existing.task);
      setAction(existing.action);
      setResult(existing.result);
    } else {
      setSituation('');
      setTask('');
      setAction('');
      setResult('');
    }
  };

  const combinedPreview = [
    situation.trim() ? `Situation: ${situation.trim()}` : '',
    task.trim() ? `Task: ${task.trim()}` : '',
    action.trim() ? `Action: ${action.trim()}` : '',
    result.trim() ? `Result: ${result.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  const canSave = Boolean(
    situation.trim() || task.trim() || action.trim() || result.trim()
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
    onSaveAnswer({
      id: `star-${selectedQuestion.id}`,
      questionId: selectedQuestion.id,
      question: selectedQuestion.question,
      situation: situation.trim(),
      task: task.trim(),
      action: action.trim(),
      result: result.trim(),
      updatedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    });
    setJustSaved(true);
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="HR Question Bank & STAR Builder"
        featureId="F14"
        subtitle="Select a common MBA HR or behavioural question and craft a crisp Situation–Task–Action–Result answer."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Question bank list */}
        <div className="rounded-2xl border border-emerald-900/10 bg-white p-4 shadow-sm lg:col-span-5">
          <h2 className="mb-3 px-1 text-sm font-semibold text-slate-900">
            HR &amp; Behavioural Questions ({HR_QUESTIONS.length})
          </h2>
          <div className="max-h-[540px] space-y-2 overflow-y-auto pr-1">
            {HR_QUESTIONS.map((q) => {
              const isSelected = q.id === selectedQuestion.id;
              const isSaved = savedAnswers.some((a) => a.questionId === q.id);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => selectQuestion(q)}
                  className={`w-full cursor-pointer rounded-xl border p-3 text-left transition ${
                    isSelected
                      ? 'border-[#2E6B30] bg-[#E8F5E9] ring-1 ring-[#81C784]'
                      : 'border-slate-200/80 bg-white hover:border-[#81C784] hover:bg-[#F1F8E9]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[#2E6B30]">
                      {q.category}
                    </span>
                    {isSaved && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#2E6B30] ring-1 ring-[#81C784]/60">
                        <CheckCircle2 className="h-3 w-3" />
                        Saved
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-800">{q.question}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* STAR Builder */}
        <div className="space-y-5 lg:col-span-7">
          <form
            onSubmit={handleSave}
            className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-4 rounded-xl bg-[#E8F5E9] p-3.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2E6B30]">
                Selected Question · {selectedQuestion.category}
              </span>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {selectedQuestion.question}
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                  S — Situation
                </label>
                <textarea
                  rows={2}
                  value={situation}
                  onChange={(e) => {
                    setSituation(e.target.value);
                    setJustSaved(false);
                  }}
                  placeholder="Set the context briefly: where were you, who was involved, and what was at stake?"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#2E6B30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#81C784]/40"
                />
                <p className="mt-1 text-xs text-slate-500">
                  Hint: Keep context to 1–2 crisp sentences so you get to your actions quickly.
                </p>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                  T — Task
                </label>
                <textarea
                  rows={2}
                  value={task}
                  onChange={(e) => {
                    setTask(e.target.value);
                    setJustSaved(false);
                  }}
                  placeholder="What specific goal, target, or responsibility did you personally own?"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#2E6B30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#81C784]/40"
                />
                <p className="mt-1 text-xs text-slate-500">
                  Hint: Clarify your individual role rather than only what the team had to do.
                </p>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                  A — Action
                </label>
                <textarea
                  rows={3}
                  value={action}
                  onChange={(e) => {
                    setAction(e.target.value);
                    setJustSaved(false);
                  }}
                  placeholder="What 2–3 concrete steps did you take, and why did you choose that approach?"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#2E6B30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#81C784]/40"
                />
                <p className="mt-1 text-xs text-slate-500">
                  Hint: Use &ldquo;I&rdquo; statements and highlight trade-offs or stakeholder alignment.
                </p>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700">
                  R — Result
                </label>
                <textarea
                  rows={2}
                  value={result}
                  onChange={(e) => {
                    setResult(e.target.value);
                    setJustSaved(false);
                  }}
                  placeholder="What measurable outcome happened, and what did you learn from it?"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-sm text-slate-900 placeholder-slate-400 focus:border-[#2E6B30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#81C784]/40"
                />
                <p className="mt-1 text-xs text-slate-500">
                  Hint: Quantify results where possible (%, Rs impact, time saved, adoption).
                </p>
              </div>
            </div>

            {/* Live Preview */}
            <div className="mt-5 rounded-xl border border-[#81C784]/50 bg-[#F1F8E9] p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#2E6B30]">
                Live Preview
              </h3>
              {combinedPreview ? (
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-800">
                  {combinedPreview}
                </p>
              ) : (
                <p className="mt-2 text-xs text-slate-500">
                  Start typing in the four boxes above to preview your combined STAR response.
                </p>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              {justSaved ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E6B30]">
                  <CheckCircle2 className="h-4 w-4" />
                  Answer saved to your list below.
                </span>
              ) : (
                <span className="text-xs text-slate-400">Saved locally in your browser.</span>
              )}
              <button
                type="submit"
                disabled={!canSave}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2E6B30] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#235325] disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <Save className="h-4 w-4" />
                <span>Save answer</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Saved answers list */}
      <section>
        <h2 className="mb-3 text-lg font-semibold text-slate-900">
          Saved STAR Answers ({savedAnswers.length})
        </h2>
        {savedAnswers.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#81C784] bg-white/80 p-8 text-center text-sm text-slate-500">
            You haven&apos;t saved any STAR answers yet. Pick a question above, fill in the boxes,
            and click <strong>Save answer</strong>.
          </div>
        ) : (
          <div className="space-y-3">
            {savedAnswers.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-emerald-900/10 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{item.question}</h3>
                    <p className="mt-0.5 text-xs text-slate-500">Saved on {item.updatedAt}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteAnswer(item.id)}
                    className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    aria-label="Delete saved answer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                  {item.situation && (
                    <div className="rounded-xl bg-[#F1F8E9]/70 p-3">
                      <span className="font-semibold text-[#2E6B30]">Situation: </span>
                      {item.situation}
                    </div>
                  )}
                  {item.task && (
                    <div className="rounded-xl bg-[#F1F8E9]/70 p-3">
                      <span className="font-semibold text-[#2E6B30]">Task: </span>
                      {item.task}
                    </div>
                  )}
                  {item.action && (
                    <div className="rounded-xl bg-[#F1F8E9]/70 p-3">
                      <span className="font-semibold text-[#2E6B30]">Action: </span>
                      {item.action}
                    </div>
                  )}
                  {item.result && (
                    <div className="rounded-xl bg-[#F1F8E9]/70 p-3">
                      <span className="font-semibold text-[#2E6B30]">Result: </span>
                      {item.result}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
