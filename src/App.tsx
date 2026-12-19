import React, { useState } from 'react';
import { CompanyHub } from './components/CompanyHub';
import { ConsentScreen } from './components/ConsentScreen';
import { CVTools } from './components/CVTools';
import { HelpPage } from './components/HelpPage';
import { HomeDashboard } from './components/HomeDashboard';
import { HRPrep } from './components/HRPrep';
import { InterviewExperiences } from './components/InterviewExperiences';
import { LandingPage } from './components/LandingPage';
import { Layout } from './components/Layout';
import { LegalPages } from './components/LegalPages';
import { MockInterviewModule } from './components/MockInterviewModule';
import { SettingsPage } from './components/SettingsPage';
import { FeedbackReport, RouteId, SavedSTARAnswer } from './types';
import {
  loadConsent,
  loadEnteredApp,
  loadMockHistory,
  loadStarAnswers,
  saveConsent,
  saveEnteredApp,
  saveMockHistory,
  saveStarAnswers,
} from './utils/storage';

export const App: React.FC = () => {
  const [enteredApp, setEnteredApp] = useState<boolean>(() => loadEnteredApp());
  const [consentGiven, setConsentGiven] = useState<boolean>(() => loadConsent());
  const [hasCompletedConsentGate, setHasCompletedConsentGate] = useState<boolean>(() =>
    loadConsent()
  );

  const [activeRoute, setActiveRoute] = useState<RouteId>('home');
  const [previousRoute, setPreviousRoute] = useState<RouteId>('home');
  const [standaloneLegal, setStandaloneLegal] = useState<'terms' | 'privacy' | null>(null);

  const [mockHistory, setMockHistory] = useState<FeedbackReport[]>(() => loadMockHistory());
  const [selectedReport, setSelectedReport] = useState<FeedbackReport | null>(null);
  const [savedStarAnswers, setSavedStarAnswers] = useState<SavedSTARAnswer[]>(() =>
    loadStarAnswers()
  );

  const handleContinueAsDemo = () => {
    setEnteredApp(true);
    saveEnteredApp(true);
  };

  const handleAgreeConsent = () => {
    setConsentGiven(true);
    setHasCompletedConsentGate(true);
    saveConsent(true);
  };

  const handleNavigate = (route: RouteId) => {
    if (route === 'terms' || route === 'privacy') {
      if (activeRoute !== 'terms' && activeRoute !== 'privacy') {
        setPreviousRoute(activeRoute);
      }
    }
    if (route !== 'mock') {
      setSelectedReport(null);
    }
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReportGenerated = (report: FeedbackReport) => {
    const updated = [report, ...mockHistory];
    setMockHistory(updated);
    saveMockHistory(updated);
  };

  const handleViewReportFromHome = (report: FeedbackReport) => {
    setSelectedReport(report);
    setActiveRoute('mock');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveStarAnswer = (answer: SavedSTARAnswer) => {
    const filtered = savedStarAnswers.filter((a) => a.questionId !== answer.questionId);
    const updated = [answer, ...filtered];
    setSavedStarAnswers(updated);
    saveStarAnswers(updated);
  };

  const handleDeleteStarAnswer = (id: string) => {
    const updated = savedStarAnswers.filter((a) => a.id !== id);
    setSavedStarAnswers(updated);
    saveStarAnswers(updated);
  };

  const handleToggleConsent = (nextValue: boolean) => {
    setConsentGiven(nextValue);
    saveConsent(nextValue);
  };

  const handleDeleteAccountData = () => {
    setMockHistory([]);
    setSavedStarAnswers([]);
    saveMockHistory([]);
    saveStarAnswers([]);
  };

  // Standalone legal page when opened from Landing or Consent screen
  if (standaloneLegal) {
    return (
      <div className="min-h-screen bg-[#F1F8E9] px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <LegalPages page={standaloneLegal} onBack={() => setStandaloneLegal(null)} />
        </div>
      </div>
    );
  }

  // F01: Landing page
  if (!enteredApp) {
    return (
      <LandingPage
        onContinueAsDemo={handleContinueAsDemo}
        onOpenLegal={(page) => setStandaloneLegal(page)}
      />
    );
  }

  // F04: Consent notice shown once after login
  if (!hasCompletedConsentGate) {
    return (
      <ConsentScreen
        onAgree={handleAgreeConsent}
        onOpenLegal={(page) => setStandaloneLegal(page)}
      />
    );
  }

  return (
    <Layout activeRoute={activeRoute} onNavigate={handleNavigate}>
      {activeRoute === 'home' && (
        <HomeDashboard
          mockHistory={mockHistory}
          onNavigate={handleNavigate}
          onViewReport={handleViewReportFromHome}
        />
      )}

      {activeRoute === 'mock' && (
        <MockInterviewModule
          initialReport={selectedReport}
          onClearInitialReport={() => setSelectedReport(null)}
          onReportGenerated={handleReportGenerated}
        />
      )}

      {activeRoute === 'companies' && <CompanyHub />}

      {activeRoute === 'experiences' && <InterviewExperiences />}

      {activeRoute === 'cv-tools' && <CVTools />}

      {activeRoute === 'hr-prep' && (
        <HRPrep
          savedAnswers={savedStarAnswers}
          onSaveAnswer={handleSaveStarAnswer}
          onDeleteAnswer={handleDeleteStarAnswer}
        />
      )}

      {activeRoute === 'settings' && (
        <SettingsPage
          consentGiven={consentGiven}
          onToggleConsent={handleToggleConsent}
          onDeleteAccountData={handleDeleteAccountData}
        />
      )}

      {activeRoute === 'help' && (
        <HelpPage onOpenLegal={(page) => handleNavigate(page)} />
      )}

      {(activeRoute === 'terms' || activeRoute === 'privacy') && (
        <LegalPages
          page={activeRoute}
          onBack={() => handleNavigate(previousRoute)}
        />
      )}
    </Layout>
  );
};

export default App;
