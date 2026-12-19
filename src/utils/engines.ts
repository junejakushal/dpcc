import { FeedbackReport, InterviewType, QAPair, TargetRole } from '../types';

function clampScore(value: number): number {
  return Math.max(1.5, Math.min(9.8, Math.round(value * 10) / 10));
}

export function computeFeedbackReport(
  interviewType: InterviewType,
  targetRole: TargetRole,
  transcript: QAPair[]
): FeedbackReport {
  const answers = transcript.map((t) => t.answer.trim()).filter(Boolean);
  const combined = answers.join(' ').toLowerCase();
  const wordCounts = answers.map((a) => a.split(/\s+/).filter(Boolean).length);
  const avgWords =
    wordCounts.length > 0
      ? wordCounts.reduce((acc, n) => acc + n, 0) / wordCounts.length
      : 0;

  // Structure signals
  const structureMarkers = [
    'first',
    'second',
    'third',
    'finally',
    'framework',
    'bucket',
    'step',
    'situation',
    'task',
    'action',
    'result',
    'therefore',
    'summary',
    'conclude',
    '1.',
    '2.',
    '3.',
  ];
  const structureHits = structureMarkers.filter((w) => combined.includes(w)).length;

  // Communication signals
  const connectorMarkers = [
    'because',
    'however',
    'specifically',
    'for example',
    'such as',
    'which led',
    'in order to',
    'as a result',
    'compared to',
  ];
  const connectorHits = connectorMarkers.filter((w) => combined.includes(w)).length;
  const hasNumbers = /\d+%?/.test(combined);
  const numberMatches = (combined.match(/\d+(\.\d+)?%?/g) || []).length;

  // Business insight signals
  const businessTerms = [
    'customer',
    'revenue',
    'cost',
    'margin',
    'profit',
    'pricing',
    'market',
    'segment',
    'retention',
    'acquisition',
    'growth',
    'unit economics',
    'risk',
    'roi',
    'channel',
    'demand',
    'supply',
    'competition',
    'stakeholder',
    'metric',
    'impact',
  ];
  const businessHits = businessTerms.filter((w) => combined.includes(w)).length;

  // Compute parameter scores out of 10 so short/generic answers score low (~3-4)
  // and detailed, structured, quantified answers score high (~8-9.5)
  const lengthBase = Math.min(4.2, (avgWords / 65) * 4.2);
  const completionBonus = (answers.length / 5) * 1.2;

  const structureScore = clampScore(
    1.8 + lengthBase * 0.65 + completionBonus * 0.6 + Math.min(3.5, structureHits * 0.65)
  );

  const communicationScore = clampScore(
    2.0 +
      lengthBase * 0.75 +
      completionBonus * 0.6 +
      Math.min(2.4, connectorHits * 0.55) +
      (avgWords >= 25 && avgWords <= 140 ? 0.8 : 0.2)
  );

  const businessInsightScore = clampScore(
    1.6 +
      lengthBase * 0.55 +
      completionBonus * 0.5 +
      Math.min(3.4, businessHits * 0.45) +
      Math.min(1.4, numberMatches * 0.35)
  );

  const overallScore = clampScore(
    structureScore * 0.35 + communicationScore * 0.3 + businessInsightScore * 0.35
  );

  // Build 3 specific improvement points based on actual gaps
  const improvementPoints: string[] = [];

  if (structureHits < 3) {
    improvementPoints.push(
      'Signpost your answers explicitly using numbered buckets ("First, second, finally") so the interviewer can follow your framework effortlessly.'
    );
  } else {
    improvementPoints.push(
      'Your signposting is solid; tighten your opening 15-second headline so the conclusion lands before the supporting detail.'
    );
  }

  if (!hasNumbers || numberMatches < 3) {
    improvementPoints.push(
      'Quantify assumptions and impact more consistently—include specific figures, percentages, or sanity-checked ranges to anchor your argument.'
    );
  } else {
    improvementPoints.push(
      'Good use of numbers; explicitly state the sensitivity or risk behind your largest numerical assumption.'
    );
  }

  if (avgWords < 30) {
    improvementPoints.push(
      'Expand your responses with concrete examples and cause-and-effect reasoning ("because...", "which impacts...") rather than brief one-liners.'
    );
  } else if (businessHits < 4) {
    improvementPoints.push(
      `Tie more points directly to commercial ${targetRole} drivers such as customer segments, revenue, cost structure, and execution trade-offs.`
    );
  } else {
    improvementPoints.push(
      `Strengthen your closing synthesis by prioritising the top 2 actions for a ${targetRole} leader and naming one key implementation risk.`
    );
  }

  return {
    id: `mock-${Date.now()}`,
    date: new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
    interviewType,
    targetRole,
    overallScore,
    structureScore,
    communicationScore,
    businessInsightScore,
    improvementPoints,
    transcript,
  };
}

export interface CVQuestionGroup {
  section: 'Education' | 'Work experience' | 'Projects' | 'Positions of responsibility';
  questions: string[];
}

export function generateCVQuestions(cvText: string): CVQuestionGroup[] {
  const lower = cvText.toLowerCase();

  const hasEngineering = /b\.?tech|engineering|mechanical|computer|ece|iit|nit/.test(lower);
  const hasCommerce = /b\.?com|finance|ca|cfa|economics|commerce/.test(lower);
  const hasAnalytics = /sql|python|analytics|dashboard|data|forecast|churn/.test(lower);
  const hasPricingOrMargin = /pricing|margin|revenue|profit|cost|sales|growth/.test(lower);
  const hasMarketing = /marketing|brand|campaign|loyalty|customer|kirana|retail|b2b/.test(lower);
  const hasEVOrOps = /ev|fleet|supply|operations|logistics|inventory|unit economics/.test(lower);
  const hasClubOrCase = /club|committee|coordinator|competition|volunteer|president|placement/.test(lower);

  const educationQuestions: string[] = [
    hasEngineering
      ? 'You transitioned from an engineering degree into an MBA—what analytical habits carried over, and what business muscles did you have to build?'
      : hasCommerce
        ? 'How did your undergraduate foundation in finance/commerce shape your choice of electives during your MBA?'
        : 'Which undergraduate or MBA course challenged your thinking the most, and how would you apply it on the job?',
    'Walk me through your academic trajectory on your CV—where did you push yourself beyond the classroom syllabus?',
  ];

  const workQuestions: string[] = [
    hasAnalytics
      ? 'You mention data and analytics tools (such as SQL/Python or dashboards) in your work experience. How did you translate a technical finding into a business decision for non-technical leaders?'
      : 'Pick the single highest-impact bullet from your work experience and walk me through the exact before-and-after metrics.',
    hasPricingOrMargin
      ? 'You highlight margin, revenue, or pricing impact—how did you isolate your initiative’s contribution from external market factors?'
      : 'Tell me about a time at work when a stakeholder pushed back on your recommendation. How did you respond?',
    hasMarketing
      ? 'In your customer or campaign work, how did you segment users and decide which retention lever to prioritise first?'
      : 'What was the toughest operational bottleneck you encountered in your previous role, and how did you resolve it?',
  ];

  const projectQuestions: string[] = [
    hasEVOrOps
      ? 'In your operations/unit-economics project, what were the top two cost drivers in your model, and how sensitive was the payback period?'
      : 'Walk me through the problem statement, methodology, and final recommendation of your flagship MBA or live project.',
    hasMarketing
      ? 'Your project mentions user interviews or onboarding redesign—what surprised you most when speaking directly with customers?'
      : 'If you had 4 more weeks and a real budget to implement your project, what would you change first?',
    'What assumption in your project analysis was hardest to validate, and how did you work around missing data?',
  ];

  const porQuestions: string[] = [
    hasClubOrCase
      ? 'In your club or committee role, how did you motivate volunteers who had competing academic and placement deadlines?'
      : 'Describe a leadership responsibility outside work where you had to organise a large group toward a tight deadline.',
    'What is one process you institutionalised in your position of responsibility so that the next batch could run it better?',
  ];

  return [
    { section: 'Education', questions: educationQuestions },
    { section: 'Work experience', questions: workQuestions },
    { section: 'Projects', questions: projectQuestions },
    { section: 'Positions of responsibility', questions: porQuestions },
  ];
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'into', 'across', 'using',
  'your', 'their', 'have', 'will', 'role', 'company', 'preferred', 'qualifications',
  'responsibilities', 'strong', 'prior', 'experience', 'through', 'candidate',
  'skills', 'key', 'build', 'conduct', 'prepare', 'work', 'working', 'ability',
  'such', 'within', 'about', 'other', 'more', 'than', 'also', 'must', 'good',
  'excellent', 'including', 'based', 'over', 'years', 'year', 'team', 'teams',
]);

const MULTI_WORD_KEYWORDS = [
  'pricing strategy',
  'market entry',
  'market sizing',
  'financial modelling',
  'product analytics',
  'unit economics',
  'customer retention',
  'stakeholder management',
  'go-to-market',
  'digital transformation',
  'cost reduction',
  'revenue growth',
  'cross-functional',
  'problem solving',
  'structured communication',
  'positions of responsibility',
  'business problems',
];

export interface ATSAnalysisResult {
  score: number;
  matchedKeywords: string[];
  missingKeywords: string[];
}

export function analyseATSMatch(cvText: string, jdText: string): ATSAnalysisResult {
  const cvLower = cvText.toLowerCase();
  const jdLower = jdText.toLowerCase();

  const keywords = new Set<string>();

  for (const phrase of MULTI_WORD_KEYWORDS) {
    if (jdLower.includes(phrase)) {
      keywords.add(phrase);
    }
  }

  const singleTokens = jdLower
    .replace(/[^a-z0-9+#/\-\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));

  for (const token of singleTokens) {
    // Avoid duplicating words already covered by a matched phrase if we have plenty
    const coveredByPhrase = Array.from(keywords).some((p) => p.includes(token));
    if (!coveredByPhrase) {
      keywords.add(token);
    }
  }

  const importantList = Array.from(keywords).slice(0, 24);
  if (importantList.length === 0) {
    return { score: 0, matchedKeywords: [], missingKeywords: [] };
  }

  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  for (const kw of importantList) {
    if (cvLower.includes(kw)) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  }

  const score = Math.round((matchedKeywords.length / importantList.length) * 100);
  return { score, matchedKeywords, missingKeywords };
}
