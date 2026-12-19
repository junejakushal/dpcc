import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  Loader2,
  Play,
  Send,
  Square,
  User,
} from 'lucide-react';
import { FOLLOW_UP_PROMPTS, getMockQuestions } from '../data/sampleData';
import { FeedbackReport, InterviewType, QAPair, TargetRole } from '../types';
import { computeFeedbackReport } from '../utils/engines';
import { PageHeader } from './PageHeader';

interface MockInterviewModuleProps {
  initialReport: FeedbackReport | null;
  onClearInitialReport: () => void;
  onReportGenerated: (report: FeedbackReport) => void;
}

type Stage = 'setup' | 'chat' | 'loading' | 'report';

interface ChatMessage {
  id: string;
  sender: 'interviewer' | 'student';
  text: string;
  label?: string;
}

const INTERVIEW_TYPES: { id: InterviewType; description: string }[] = [
  { id: 'Case', description: 'Profitability, pricing, market entry & board synthesis.' },
  { id: 'Guesstimate', description: 'Structured market sizing, segmentation & sanity checks.' },
  { id: 'HR', description: 'Leadership, conflict resolution & role motivation.' },
];

const TARGET_ROLES: TargetRole[] = [
  'Consulting',
  'Product',
  'Marketing',
  'Finance',
  'General Management',
];

export const MockInterviewModule: React.FC<MockInterviewModuleProps> = ({
  initialReport,
  onClearInitialReport,
  onReportGenerated,
}) => {
  const [stage, setStage] = useState<Stage>(initialReport ? 'report' : 'setup');
  const [interviewType, setInterviewType] = useState<InterviewType>('Case');
  const [targetRole, setTargetRole] = useState<TargetRole>('Consulting');

  const [questions, setQuestions] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [transcript, setTranscript] = useState<QAPair[]>([]);
  const [draftAnswer, setDraftAnswer] = useState('');
  const [isDoneAllFive, setIsDoneAllFive] = useState(false);

  const [activeReport, setActiveReport] = useState<FeedbackReport | null>(initialReport);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialReport) {
      setActiveReport(initialReport);
      setStage('report');
    }
  }, [initialReport]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const startMock = () => {
    onClearInitialReport();
    const qSet = getMockQuestions(interviewType, targetRole);
    setQuestions(qSet);
    setCurrentIndex(0);
    setTranscript([]);
    setDraftAnswer('');
    setIsDoneAllFive(false);
    setMessages([
      {
        id: 'intro',
        sender: 'interviewer',
        label: 'Question 1 of 5',
        text: qSet[0],
      },
    ]);
    setStage('chat');
  };

  const finishInterview = (finalTranscript: QAPair[]) => {
    setStage('loading');
    window.setTimeout(() => {
      const report = computeFeedbackReport(interviewType, targetRole, finalTranscript);
      setActiveReport(report);
      onReportGenerated(report);
      setStage('report');
    }, 950);
  };

  const handleSendAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftAnswer.trim();
    if (!cleaned || isDoneAllFive) return;

    const currentQ = questions[currentIndex];
    const followUp = FOLLOW_UP_PROMPTS[interviewType][currentIndex] || 'Thank you for your response.';

    const updatedTranscript: QAPair[] = [
      ...transcript,
      { question: currentQ, answer: cleaned, followUp },
    ];
    setTranscript(updatedTranscript);
    setDraftAnswer('');

    const nextMessages: ChatMessage[] = [
      ...messages,
      {
        id: `ans-${currentIndex}`,
        sender: 'student',
        text: cleaned,
      },
      {
        id: `fu-${currentIndex}`,
        sender: 'interviewer',
        label: 'Interviewer feedback',
        text: followUp,
      },
    ];

    if (currentIndex + 1 < questions.length) {
      const nextIdx = currentIndex + 1;
      nextMessages.push({
        id: `q-${nextIdx}`,
        sender: 'interviewer',
        label: `Question ${nextIdx + 1} of 5`,
        text: questions[nextIdx],
      });
      setMessages(nextMessages);
      setCurrentIndex(nextIdx);
    } else {
      setMessages(nextMessages);
      setIsDoneAllFive(true);
      window.setTimeout(() => {
        finishInterview(updatedTranscript);
      }, 650);
    }
  };

  const handleEndEarly = () => {
    if (transcript.length === 0 && draftAnswer.trim()) {
      const quickTranscript: QAPair[] = [
        {
          question: questions[0],
          answer: draftAnswer.trim(),
          followUp: 'Session ended early by candidate.',
        },
      ];
      finishInterview(quickTranscript);
      return;
    }
    finishInterview(transcript);
  };

  const resetToSetup = () => {
    onClearInitialReport();
    setActiveReport(null);
    setStage('setup');
  };

  // F08: Setup screen
  if (stage === 'setup') {
    return (
      <div>
        <PageHeader
          title="Start a Mock Interview"
          featureId="F08"
          subtitle="Select an interview format and your target MBA role to begin a 5-question text session."
        />

        <div className="space-y-6 rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">1. Choose interview type</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {INTERVIEW_TYPES.map((item) => {
                const selected = interviewType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setInterviewType(item.id)}
                    className={`cursor-pointer rounded-xl border p-4 text-left transition ${
                      selected
                        ? 'border-[#2E6B30] bg-[#E8F5E9] ring-2 ring-[#81C784]/50'
                        : 'border-slate-200 bg-white hover:border-[#81C784] hover:bg-[#F1F8E9]/60'
                    }`}
                  >
                    <div className="font-semibold text-slate-900">{item.id}</div>
                    <p className="mt-1 text-xs text-slate-600">{item.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-900">2. Choose target role</h2>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {TARGET_ROLES.map((role) => {
                const selected = targetRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setTargetRole(role)}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition ${
                      selected
                        ? 'border-[#2E6B30] bg-[#2E6B30] text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#81C784] hover:bg-[#E8F5E9]'
                    }`}
                  >
                    {role}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">
              Selected:{' '}
              <strong className="text-slate-800">
                {interviewType} · {targetRole}
              </strong>{' '}
              (5 questions, text chat, scored report at the end)
            </p>
            <button
              type="button"
              onClick={startMock}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2E6B30] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#235325]"
            >
              <Play className="h-4 w-4" />
              <span>Start mock</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // F09: Chat-style session
  if (stage === 'chat') {
    return (
      <div className="flex flex-col">
        <PageHeader
          title={`${interviewType} Mock · ${targetRole}`}
          featureId="F09"
          subtitle={`Question ${Math.min(currentIndex + 1, 5)} of 5 · Answer in full sentences with structure and numbers for a stronger score.`}
          action={
            <button
              type="button"
              onClick={handleEndEarly}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
            >
              <Square className="h-3.5 w-3.5" />
              <span>End interview</span>
            </button>
          }
        />

        <div className="flex h-[520px] flex-col overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-sm">
          {/* Messages area */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#F1F8E9]/45 p-4 sm:p-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${
                  msg.sender === 'student' ? 'flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    msg.sender === 'interviewer'
                      ? 'bg-[#2E6B30] text-white'
                      : 'bg-[#81C784]/40 text-[#2E6B30]'
                  }`}
                >
                  {msg.sender === 'interviewer' ? (
                    <Bot className="h-4 w-4" />
                  ) : (
                    <User className="h-4 w-4" />
                  )}
                </div>
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-xs ${
                    msg.sender === 'interviewer'
                      ? 'border border-emerald-900/10 bg-white text-slate-800'
                      : 'bg-[#2E6B30] text-white'
                  }`}
                >
                  {msg.label && (
                    <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-[#2E6B30]">
                      {msg.label}
                    </div>
                  )}
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Input bar */}
          <form
            onSubmit={handleSendAnswer}
            className="border-t border-slate-200 bg-white p-3 sm:p-4"
          >
            <div className="flex items-end gap-2.5">
              <textarea
                rows={2}
                value={draftAnswer}
                onChange={(e) => setDraftAnswer(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendAnswer(e);
                  }
                }}
                disabled={isDoneAllFive}
                placeholder="Type your response here… (Press Enter to send, Shift+Enter for new line)"
                className="flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#2E6B30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#81C784]/40"
              />
              <button
                type="submit"
                disabled={!draftAnswer.trim() || isDoneAllFive}
                className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#2E6B30] px-4 text-sm font-semibold text-white transition hover:bg-[#235325] disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <Send className="h-4 w-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Short loading animation before feedback report (Prompt 3)
  if (stage === 'loading') {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-2xl border border-emerald-900/10 bg-white p-8 text-center shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F5E9] text-[#2E6B30]">
          <Loader2 className="h-7 w-7 animate-spin" />
        </div>
        <h2 className="mt-4 text-lg font-bold text-slate-900">Scoring your interview…</h2>
        <p className="mt-1 max-w-sm text-sm text-slate-500">
          Evaluating structure, communication clarity, and commercial insight across your responses.
        </p>
      </div>
    );
  }

  // F10: Scored feedback report
  if (!activeReport) return null;

  const parameters = [
    { label: 'Structure', score: activeReport.structureScore },
    { label: 'Communication', score: activeReport.communicationScore },
    { label: 'Business insight', score: activeReport.businessInsightScore },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Scored Feedback Report"
        featureId="F10"
        subtitle={`${activeReport.interviewType} Mock · ${activeReport.targetRole} · ${activeReport.date}`}
        action={
          <button
            type="button"
            onClick={resetToSetup}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2E6B30] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#235325]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>New mock interview</span>
          </button>
        }
      />

      {/* Score overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#2E6B30] to-[#1f4d21] p-6 text-center text-white shadow-sm">
          <span className="text-xs font-medium uppercase tracking-wider text-emerald-100">
            Overall Score
          </span>
          <div className="mt-2 text-5xl font-bold tracking-tight">
            {activeReport.overallScore.toFixed(1)}
            <span className="text-xl font-normal text-emerald-200"> / 10</span>
          </div>
          <p className="mt-2 text-xs text-emerald-100">
            Saved to your Recent feedback history on Home.
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm md:col-span-2">
          <h2 className="text-sm font-semibold text-slate-900">Parameter Breakdown</h2>
          <div className="mt-4 space-y-4">
            {parameters.map((param) => (
              <div key={param.label}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-700">{param.label}</span>
                  <span className="font-semibold text-[#2E6B30]">
                    {param.score.toFixed(1)} / 10
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E8F5E9]">
                  <div
                    className="h-full rounded-full bg-[#2E6B30] transition-all duration-500"
                    style={{ width: `${Math.min(100, param.score * 10)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3 Improvement points */}
      <div className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">Three Specific Improvement Points</h2>
        <ul className="mt-4 space-y-3">
          {activeReport.improvementPoints.map((point, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 rounded-xl bg-[#F1F8E9] p-3.5 text-sm text-slate-700"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2E6B30]" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Full Q&A Transcript */}
      <div className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">Full Q&amp;A Transcript</h2>
        {activeReport.transcript.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            No answers were recorded before the session ended.
          </p>
        ) : (
          <div className="mt-4 space-y-4">
            {activeReport.transcript.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-sm"
              >
                <p className="font-semibold text-slate-900">
                  Q{index + 1}: {item.question}
                </p>
                <p className="mt-2 whitespace-pre-wrap text-slate-700">
                  <span className="font-medium text-[#2E6B30]">Your answer: </span>
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
