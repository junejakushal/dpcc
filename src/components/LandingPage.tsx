import React, { useState } from 'react';
import { ArrowRight, GraduationCap, ShieldCheck } from 'lucide-react';

interface LandingPageProps {
  onContinueAsDemo: () => void;
  onOpenLegal: (page: 'terms' | 'privacy') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onContinueAsDemo,
  onOpenLegal,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [demoHint, setDemoHint] = useState(false);

  const handleNonFunctionalAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoHint(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F1F8E9]">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 py-10 sm:px-6 lg:flex-row lg:gap-12">
        {/* Left brand panel */}
        <div className="mb-8 max-w-md text-center lg:mb-0 lg:text-left">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#E8F5E9] px-3.5 py-1.5 text-sm font-medium text-[#2E6B30] ring-1 ring-[#81C784]/50">
            <GraduationCap className="h-4 w-4" />
            <span>MBA Placement Prep · India</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            PlaceMate
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Practice AI mock interviews, explore company hiring processes, read senior interview
            experiences, sharpen your CV, and build structured STAR answers—all in one place.
          </p>
          <div className="mt-6 rounded-xl border border-[#81C784]/40 bg-[#E8F5E9]/70 p-4 text-left text-sm text-slate-700">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#2E6B30]" />
              <p>
                <strong>Course Prototype:</strong> No registration required. Click{' '}
                <span className="font-semibold text-[#2E6B30]">Continue as demo student</span> to
                explore every screen immediately as <em>Demo Student, PGDM 2027</em>.
              </p>
            </div>
          </div>
        </div>

        {/* Right auth card */}
        <div className="w-full max-w-md rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-md sm:p-8">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Sign in to PlaceMate</h2>
            <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-xs font-medium text-slate-600">
              F01
            </span>
          </div>

          <button
            type="button"
            onClick={onContinueAsDemo}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2E6B30] px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#235325] focus:outline-none focus:ring-2 focus:ring-[#81C784] focus:ring-offset-2"
          >
            <span>Continue as demo student</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <p className="mt-2 text-center text-xs text-slate-500">
            Signs you in instantly as <strong>Demo Student, PGDM 2027</strong>
          </p>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              or student login
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <form onSubmit={handleNonFunctionalAuth} className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-1 block text-xs font-medium text-slate-700">
                Institute Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@campus.edu.in"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#2E6B30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#81C784]/40"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1 block text-xs font-medium text-slate-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-[#2E6B30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#81C784]/40"
              />
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Sign in / Create account
            </button>

            <button
              type="button"
              onClick={() => setDemoHint(true)}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>
          </form>

          {demoHint && (
            <div className="mt-4 rounded-xl bg-[#E8F5E9] p-3 text-xs text-[#2E6B30]">
              Email/Google sign-in is disabled in this clickable prototype. Please click{' '}
              <strong>Continue as demo student</strong> above to enter the app.
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-emerald-900/10 bg-white/70 py-4 text-center text-xs text-slate-500">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4">
          <span>Prototype with sample data.</span>
          <button
            type="button"
            onClick={() => onOpenLegal('terms')}
            className="cursor-pointer underline hover:text-[#2E6B30]"
          >
            Terms of Use
          </button>
          <button
            type="button"
            onClick={() => onOpenLegal('privacy')}
            className="cursor-pointer underline hover:text-[#2E6B30]"
          >
            Privacy Policy
          </button>
        </div>
      </footer>
    </div>
  );
};
