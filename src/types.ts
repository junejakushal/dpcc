export type RouteId =
  | 'home'
  | 'mock'
  | 'companies'
  | 'experiences'
  | 'cv-tools'
  | 'hr-prep'
  | 'settings'
  | 'help'
  | 'terms'
  | 'privacy';

export type InterviewType = 'Case' | 'Guesstimate' | 'HR';

export type TargetRole =
  | 'Consulting'
  | 'Product'
  | 'Marketing'
  | 'Finance'
  | 'General Management';

export interface QAPair {
  question: string;
  answer: string;
  followUp: string;
}

export interface FeedbackReport {
  id: string;
  date: string;
  interviewType: InterviewType;
  targetRole: TargetRole;
  overallScore: number;
  structureScore: number;
  communicationScore: number;
  businessInsightScore: number;
  improvementPoints: string[];
  transcript: QAPair[];
}

export interface CompanyProfile {
  id: string;
  name: string;
  sector: string;
  tagline: string;
  overview: string;
  rolesOffered: string[];
  selectionProcess: string[];
  ctcRangeLpa: string;
  headquarters: string;
}

export interface InterviewExperience {
  id: string;
  company: string;
  role: string;
  round: string;
  date: string;
  seniorLabel: string;
  questions: string[];
  summary: string;
}

export interface HRQuestion {
  id: string;
  question: string;
  category: string;
}

export interface SavedSTARAnswer {
  id: string;
  questionId: string;
  question: string;
  situation: string;
  task: string;
  action: string;
  result: string;
  updatedAt: string;
}
