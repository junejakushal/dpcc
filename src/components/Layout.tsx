import React from 'react';
import {
  Building2,
  FileText,
  GraduationCap,
  HelpCircle,
  Home,
  MessageSquareText,
  MessagesSquare,
  Settings,
  Users,
} from 'lucide-react';
import { RouteId } from '../types';

interface LayoutProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: RouteId; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home', icon: <Home className="h-5 w-5" /> },
  {
    id: 'mock',
    label: 'Mock Interview',
    shortLabel: 'Mock',
    icon: <MessageSquareText className="h-5 w-5" />,
  },
  {
    id: 'companies',
    label: 'Company Hub',
    shortLabel: 'Companies',
    icon: <Building2 className="h-5 w-5" />,
  },
  {
    id: 'experiences',
    label: 'Interview Experiences',
    shortLabel: 'Experiences',
    icon: <Users className="h-5 w-5" />,
  },
  {
    id: 'cv-tools',
    label: 'CV Tools',
    shortLabel: 'CV Tools',
    icon: <FileText className="h-5 w-5" />,
  },
  {
    id: 'hr-prep',
    label: 'HR Prep',
    shortLabel: 'HR Prep',
    icon: <MessagesSquare className="h-5 w-5" />,
  },
  {
    id: 'settings',
    label: 'Settings',
    shortLabel: 'Settings',
    icon: <Settings className="h-5 w-5" />,
  },
  { id: 'help', label: 'Help', shortLabel: 'Help', icon: <HelpCircle className="h-5 w-5" /> },
];

export const Layout: React.FC<LayoutProps> = ({ activeRoute, onNavigate, children }) => {
  return (
    <div className="flex min-h-screen bg-[#F1F8E9] text-slate-900">
      {/* Desktop Left Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-emerald-900/10 bg-white md:flex">
        <div className="flex items-center gap-2.5 border-b border-emerald-900/10 px-5 py-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2E6B30] text-white shadow-xs">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div className="text-base font-bold tracking-tight text-slate-900">PlaceMate</div>
            <div className="text-[11px] font-medium text-slate-500">Demo Student · PGDM 2027</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#E8F5E9] font-semibold text-[#2E6B30]'
                    : 'text-slate-600 hover:bg-[#F1F8E9] hover:text-slate-900'
                }`}
              >
                <span className={isActive ? 'text-[#2E6B30]' : 'text-slate-400'}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-emerald-900/10 px-5 py-4 text-xs text-slate-500">
          <p className="font-medium text-slate-600">Prototype with sample data.</p>
          <div className="mt-1.5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="cursor-pointer underline hover:text-[#2E6B30]"
            >
              Terms of Use
            </button>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="cursor-pointer underline hover:text-[#2E6B30]"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <header className="flex items-center justify-between border-b border-emerald-900/10 bg-white px-4 py-3 md:hidden">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2E6B30] text-white">
              <GraduationCap className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">PlaceMate</div>
              <div className="text-[10px] text-slate-500">Demo Student, PGDM 2027</div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 pb-24 sm:px-6 md:py-8 md:pb-10">
          {children}
        </main>

        {/* Footer (visible on mobile & desktop) */}
        <footer className="border-t border-emerald-900/10 bg-white/70 px-4 py-4 pb-20 text-center text-xs text-slate-500 md:pb-4">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>Prototype with sample data.</span>
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="cursor-pointer underline hover:text-[#2E6B30]"
            >
              Terms of Use
            </button>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="cursor-pointer underline hover:text-[#2E6B30]"
            >
              Privacy Policy
            </button>
          </div>
        </footer>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-emerald-900/15 bg-white/95 backdrop-blur md:hidden"
      >
        <div className="flex overflow-x-auto px-1 py-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex min-w-[68px] flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg px-1.5 py-1 text-[10px] font-medium transition ${
                  isActive ? 'bg-[#E8F5E9] text-[#2E6B30]' : 'text-slate-500'
                }`}
              >
                {item.icon}
                <span className="truncate">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
