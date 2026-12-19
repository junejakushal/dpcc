import { FeedbackReport, SavedSTARAnswer } from '../types';

const KEYS = {
  enteredApp: 'placemate_entered_app',
  consentGiven: 'placemate_consent_given',
  mockHistory: 'placemate_mock_history',
  savedStarAnswers: 'placemate_saved_star_answers',
};

export function loadEnteredApp(): boolean {
  try {
    return localStorage.getItem(KEYS.enteredApp) === 'true';
  } catch {
    return false;
  }
}

export function saveEnteredApp(val: boolean): void {
  try {
    localStorage.setItem(KEYS.enteredApp, String(val));
  } catch {
    // ignore storage errors
  }
}

export function loadConsent(): boolean {
  try {
    return localStorage.getItem(KEYS.consentGiven) === 'true';
  } catch {
    return false;
  }
}

export function saveConsent(val: boolean): void {
  try {
    localStorage.setItem(KEYS.consentGiven, String(val));
  } catch {
    // ignore
  }
}

export function loadMockHistory(): FeedbackReport[] {
  try {
    const raw = localStorage.getItem(KEYS.mockHistory);
    return raw ? (JSON.parse(raw) as FeedbackReport[]) : [];
  } catch {
    return [];
  }
}

export function saveMockHistory(reports: FeedbackReport[]): void {
  try {
    localStorage.setItem(KEYS.mockHistory, JSON.stringify(reports));
  } catch {
    // ignore
  }
}

export function loadStarAnswers(): SavedSTARAnswer[] {
  try {
    const raw = localStorage.getItem(KEYS.savedStarAnswers);
    return raw ? (JSON.parse(raw) as SavedSTARAnswer[]) : [];
  } catch {
    return [];
  }
}

export function saveStarAnswers(answers: SavedSTARAnswer[]): void {
  try {
    localStorage.setItem(KEYS.savedStarAnswers, JSON.stringify(answers));
  } catch {
    // ignore
  }
}
