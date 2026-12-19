import { CompanyProfile, HRQuestion, InterviewExperience, InterviewType, TargetRole } from '../types';

export const COMPANIES: CompanyProfile[] = [
  {
    id: 'northbridge-consulting',
    name: 'Northbridge Consulting',
    sector: 'Management Consulting',
    tagline: 'Strategy and operational transformation across South Asia.',
    overview:
      'Northbridge Consulting advises Fortune 500 enterprises and high-growth Indian conglomerates on market entry, profitability turnaround, and digital operating models. MBA hires work in 4–6 person case teams across Mumbai, Bengaluru, and Gurugram.',
    rolesOffered: ['Associate Consultant', 'Strategy Analyst', 'Operations Consulting Associate'],
    selectionProcess: [
      'CV Shortlist (academics, spikes, leadership)',
      'Round 1: 45-min Profitability / Market-Entry Case + Guesstimate',
      'Round 2: 45-min Partner Case + Behavioural Fit',
      'Final HR & Offer Discussion',
    ],
    ctcRangeLpa: '28 – 34 LPA',
    headquarters: 'Mumbai & Gurugram',
  },
  {
    id: 'arcadia-consumer-goods',
    name: 'Arcadia Consumer Goods',
    sector: 'FMCG & Consumer Brands',
    tagline: 'Household, personal care, and packaged foods across 1.2M+ outlets.',
    overview:
      'Arcadia Consumer Goods manages 18 everyday consumer brands spanning urban modern trade and rural kirana distribution. Its Management Trainee programme rotates MBA graduates across brand management, area sales, and shopper insights.',
    rolesOffered: ['Management Trainee – Marketing', 'Area Sales Manager (Trainee)', 'Consumer Insights Lead'],
    selectionProcess: [
      'Application & Case Competition / CV Shortlist',
      'Group Discussion on Brand & Distribution Strategy',
      'Round 1: Marketing & Sales Field Scenarios',
      'Round 2: Leadership Panel & HR Interview',
    ],
    ctcRangeLpa: '24 – 30 LPA',
    headquarters: 'Mumbai',
  },
  {
    id: 'veridian-bank',
    name: 'Veridian Bank',
    sector: 'Banking & Financial Services',
    tagline: 'Corporate banking, wealth advisory, and structured finance.',
    overview:
      'Veridian Bank is a full-service commercial and investment bank serving mid-market corporates, institutional investors, and affluent retail clients across India. Campus hires join rotational tracks in corporate coverage, credit risk, or product strategy.',
    rolesOffered: ['Investment Banking Associate', 'Corporate Banking Management Trainee', 'Credit & Risk Analyst'],
    selectionProcess: [
      'Online Financial Aptitude & Valuation Test',
      'Round 1: Technical Finance & Accounting Deep-Dive',
      'Round 2: Credit Case / Deal Structuring Discussion',
      'Round 3: Managing Director Fit & HR Round',
    ],
    ctcRangeLpa: '22 – 29 LPA',
    headquarters: 'Mumbai & Gift City',
  },
  {
    id: 'kestrel-tech',
    name: 'Kestrel Tech',
    sector: 'Enterprise SaaS & Consumer Tech',
    tagline: 'Cloud workflow automation and B2B commerce platforms.',
    overview:
      'Kestrel Tech builds modular SaaS tools for logistics, invoicing, and omnichannel commerce used by over 45,000 Indian SMBs. Product and strategy roles focus on user retention, monetisation experiments, and enterprise GTM.',
    rolesOffered: ['Product Manager', 'Product Marketing Manager', 'Strategy & BizOps Associate'],
    selectionProcess: [
      'Product Teardown Assignment (48-hour take-home)',
      'Round 1: Product Sense & Design Critique',
      'Round 2: Metrics, Root-Cause Analysis & GTM Case',
      'Round 3: Bar-Raiser & Culture Fit',
    ],
    ctcRangeLpa: '26 – 33 LPA',
    headquarters: 'Bengaluru',
  },
  {
    id: 'solace-healthcare',
    name: 'Solace Healthcare',
    sector: 'Healthcare & Diagnostics',
    tagline: 'Integrated specialty clinics and preventive diagnostics network.',
    overview:
      'Solace Healthcare operates 90+ specialty care centres and diagnostics labs across Tier-1 and Tier-2 Indian cities. MBA hires drive clinic expansion, payer partnerships, and patient-experience transformation.',
    rolesOffered: ['General Management Trainee', 'Healthcare Operations Manager', 'Corporate Strategy Associate'],
    selectionProcess: [
      'CV Shortlist & Statement of Purpose',
      'Round 1: Operations & Expansion Case Study',
      'Round 2: Cross-Functional Panel (Ops + Finance)',
      'Round 3: CXO & HR Conversation',
    ],
    ctcRangeLpa: '19 – 24 LPA',
    headquarters: 'Hyderabad & Pune',
  },
  {
    id: 'meridian-auto',
    name: 'Meridian Auto',
    sector: 'Automotive & EV Mobility',
    tagline: 'Electric two-wheelers, commercial EVs, and connected fleet services.',
    overview:
      'Meridian Auto designs and manufactures urban electric vehicles and battery-swapping infrastructure. Its General Management and Commercial Leadership tracks place MBA graduates across dealer growth, supply chain, and EV ecosystem partnerships.',
    rolesOffered: ['General Management Trainee', 'Commercial Strategy Manager', 'Supply Chain & EV Ops Lead'],
    selectionProcess: [
      'CV Shortlist & Psychometric Assessment',
      'Group Case Discussion (EV Adoption & Pricing)',
      'Round 1: Functional & Business Acumen Interview',
      'Round 2: Senior Leadership & HR Round',
    ],
    ctcRangeLpa: '20 – 26 LPA',
    headquarters: 'Pune & Chennai',
  },
];

export const INTERVIEW_EXPERIENCES: InterviewExperience[] = [
  {
    id: 'exp-1',
    company: 'Northbridge Consulting',
    role: 'Consulting',
    round: 'Round 1 (Case)',
    date: 'Nov 2025',
    seniorLabel: 'Senior, PGDM 2026',
    summary: 'Focused on structuring a profitability decline for a regional hospital chain before doing a quick market-sizing check.',
    questions: [
      'A multi-specialty hospital chain in West India has seen EBITDA margin drop by 6 percentage points over 18 months. Diagnose why.',
      'Estimate the annual revenue of a mid-sized pathology lab in Pune.',
      'Walk me through one leadership initiative from your CV where you had to persuade skeptical stakeholders.',
    ],
  },
  {
    id: 'exp-2',
    company: 'Northbridge Consulting',
    role: 'Consulting',
    round: 'Partner Round',
    date: 'Nov 2025',
    seniorLabel: 'Senior, PGDM 2026',
    summary: 'Unstructured market-entry discussion with emphasis on synthesis and communication clarity.',
    questions: [
      'Should a legacy Indian tyre manufacturer enter the EV battery-swapping market? What are the top three risks?',
      'Tell me about a time your initial hypothesis in a project turned out to be wrong.',
      'Why consulting, and why Northbridge specifically?',
    ],
  },
  {
    id: 'exp-3',
    company: 'Arcadia Consumer Goods',
    role: 'Marketing',
    round: 'Round 1 (Functional)',
    date: 'Oct 2025',
    seniorLabel: 'Senior, PGDM 2026',
    summary: 'Heavy focus on kirana distribution, pricing tiers, and brand positioning in Tier-2 towns.',
    questions: [
      'How would you launch a Rs 10 sachet variant of a premium herbal shampoo in Uttar Pradesh?',
      'Pick a consumer brand you admire and explain what you would change in its digital campaign.',
      'Estimate the monthly biscuit consumption (in packets) in your college campus.',
    ],
  },
  {
    id: 'exp-4',
    company: 'Arcadia Consumer Goods',
    role: 'Marketing',
    round: 'Final HR',
    date: 'Oct 2025',
    seniorLabel: 'Senior, PGDM 2026',
    summary: 'Behavioural questions testing resilience during field sales stints and relocation readiness.',
    questions: [
      'Are you comfortable spending your first 12 months in a Tier-3 sales territory managing distributors?',
      'Describe a conflict inside a college committee and how you resolved it.',
      'What did you learn from your summer internship that changed how you view customers?',
    ],
  },
  {
    id: 'exp-5',
    company: 'Veridian Bank',
    role: 'Finance',
    round: 'Round 1 (Technical)',
    date: 'Nov 2025',
    seniorLabel: 'Senior, PGDM 2026',
    summary: 'Tested core corporate finance, working capital drivers, and credit risk evaluation.',
    questions: [
      'Walk me through how a Rs 50 crore increase in depreciation flows through all three financial statements.',
      'A textile exporter has growing revenue but shrinking cash flow from operations. What red flags would you check?',
      'How would you value a profitable mid-market diagnostics chain with high capex?',
    ],
  },
  {
    id: 'exp-6',
    company: 'Veridian Bank',
    role: 'Finance',
    round: 'Round 2 (Case)',
    date: 'Nov 2025',
    seniorLabel: 'Senior, PGDM 2026',
    summary: 'Credit underwriting case on lending working capital to an EV component supplier.',
    questions: [
      'Would you approve a Rs 120 crore term loan for an auto-ancillary shifting to EV motors? List your key covenants.',
      'What macroeconomic indicators in India would you monitor for a corporate loan book?',
      'Tell me about a time you worked under a tight deadline with incomplete data.',
    ],
  },
  {
    id: 'exp-7',
    company: 'Kestrel Tech',
    role: 'Product',
    round: 'Round 1 (Product Sense)',
    date: 'Dec 2025',
    seniorLabel: 'Senior, PGDM 2026',
    summary: 'Deep product design problem for small business invoicing plus prioritisation trade-offs.',
    questions: [
      'Design a WhatsApp-first payment reminder feature for small Indian wholesalers using Kestrel invoicing.',
      'How would you prioritise between improving onboarding completion and building an automated GST report?',
      'Which product on your phone has the best onboarding experience, and why?',
    ],
  },
  {
    id: 'exp-8',
    company: 'Kestrel Tech',
    role: 'Product',
    round: 'Round 2 (RCA & Metrics)',
    date: 'Dec 2025',
    seniorLabel: 'Senior, PGDM 2026',
    summary: 'Root-cause analysis of a sudden activation drop alongside North Star metric definition.',
    questions: [
      'Weekly active merchants on Kestrel dropped by 14% last Tuesday. How do you investigate?',
      'Define the North Star metric and three guardrail metrics for a B2B logistics booking platform.',
      'Estimate the number of UPI merchant transactions happening daily in Bengaluru.',
    ],
  },
  {
    id: 'exp-9',
    company: 'Solace Healthcare',
    role: 'General Management',
    round: 'Round 1 (Case)',
    date: 'Nov 2025',
    seniorLabel: 'Senior, PGDM 2026',
    summary: 'Focused on clinic unit economics, doctor utilisation, and patient wait times.',
    questions: [
      'One of our Bengaluru outpatient clinics has 45-minute average waiting times and declining repeat visits. How would you fix it?',
      'How would you decide which two Tier-2 cities Solace should expand into next year?',
      'Why healthcare after an engineering background?',
    ],
  },
  {
    id: 'exp-10',
    company: 'Solace Healthcare',
    role: 'General Management',
    round: 'Final HR',
    date: 'Nov 2025',
    seniorLabel: 'Senior, PGDM 2026',
    summary: 'Leadership maturity, empathy, and cross-functional stakeholder alignment.',
    questions: [
      'How do you influence senior specialists or doctors when you have no direct authority over them?',
      'Share an example of a failure that taught you an important lesson about teamwork.',
      'Where do you see yourself three years into a General Management rotational programme?',
    ],
  },
  {
    id: 'exp-11',
    company: 'Meridian Auto',
    role: 'General Management',
    round: 'Group Case & Round 1',
    date: 'Dec 2025',
    seniorLabel: 'Senior, PGDM 2026',
    summary: 'Commercial EV fleet economics and dealer network profitability.',
    questions: [
      'Estimate the total addressable market for electric three-wheelers in Delhi NCR over the next 3 years.',
      'A key dealership in Pune is losing sales to a rival EV brand despite similar pricing. What could be happening?',
      'Walk me through your most impactful operations or supply-chain project.',
    ],
  },
  {
    id: 'exp-12',
    company: 'Meridian Auto',
    role: 'Marketing',
    round: 'Round 2 (Leadership)',
    date: 'Dec 2025',
    seniorLabel: 'Senior, PGDM 2026',
    summary: 'Tested go-to-market positioning for battery-as-a-service and range-anxiety messaging.',
    questions: [
      'How would you design a launch campaign to overcome range anxiety among first-time EV scooter buyers in Tier-2 cities?',
      'How do you measure ROI on offline test-ride camps versus digital performance ads?',
      'Tell me about a time you took ownership of an ambiguous problem.',
    ],
  },
];

export const HR_QUESTIONS: HRQuestion[] = [
  { id: 'hr-1', category: 'Introduction', question: 'Tell me about yourself and why you chose to pursue an MBA now.' },
  { id: 'hr-2', category: 'Leadership', question: 'Describe a time you led a team through an ambiguous or high-pressure situation.' },
  { id: 'hr-3', category: 'Conflict', question: 'Tell me about a disagreement with a teammate or manager and how you resolved it.' },
  { id: 'hr-4', category: 'Failure', question: 'Share a significant professional or academic setback and what you changed afterward.' },
  { id: 'hr-5', category: 'Influence', question: 'Give an example of persuading stakeholders when you had no formal authority.' },
  { id: 'hr-6', category: 'Problem Solving', question: 'Describe a time you had to make a fast decision with incomplete data.' },
  { id: 'hr-7', category: 'Initiative', question: 'Tell me about a process or project you improved without being asked.' },
  { id: 'hr-8', category: 'Customer Focus', question: 'Share an instance where you uncovered an unspoken customer or user need.' },
  { id: 'hr-9', category: 'Prioritisation', question: 'Describe a week when everything felt urgent—how did you decide what to drop or delegate?' },
  { id: 'hr-10', category: 'Adaptability', question: 'Tell me about a sudden change in project scope or goals and how you adapted.' },
  { id: 'hr-11', category: 'Strengths & Growth', question: 'What is a piece of constructive feedback you received recently, and how did you act on it?' },
  { id: 'hr-12', category: 'Ethics', question: 'Describe a time you stood up for quality or integrity even though it was inconvenient.' },
  { id: 'hr-13', category: 'Motivation', question: 'Why this target role, and what kind of impact do you want to create in your first year?' },
];

export function getMockQuestions(type: InterviewType, role: TargetRole): string[] {
  const roleContext: Record<TargetRole, string> = {
    Consulting: 'as a management consultant advising the CEO',
    Product: 'as a Product Manager owning growth and user experience',
    Marketing: 'as a Brand & Marketing Manager in India',
    Finance: 'as a Corporate Finance & Strategy Associate',
    'General Management': 'as a General Management Trainee leading business operations',
  };

  const ctx = roleContext[role];

  if (type === 'Case') {
    return [
      `To kick off, ${ctx}: a mid-sized Indian consumer business has seen profits fall by 18% over the past two quarters despite flat revenue. How would you structure your approach to diagnose the issue?`,
      `Digging deeper into this ${role} case: suppose customer acquisition costs rose 25% while repeat purchase rate dipped slightly. What hypotheses would you test first, and what data would you ask for?`,
      `Now consider pricing and channel mix ${ctx}: our digital channel has lower margins than offline retail due to discounting. What levers would you evaluate to restore healthy unit economics?`,
      `Imagine the leadership team is considering entering Tier-2 cities to offset metro saturation. What three criteria would you use to decide whether this expansion makes business sense for a ${role} mandate?`,
      `Let's wrap up the case. Synthesise your top recommendation, expected financial or customer impact, and the two biggest execution risks you would flag to the board.`,
    ];
  }

  if (type === 'Guesstimate') {
    return [
      `Let's start with a sizing question tailored to ${role}: estimate the annual revenue of a popular mid-sized coffee shop located inside a Tier-1 Indian airport terminal. Walk me through your structure first.`,
      `Great. Now apply your ${role} lens to this: estimate the number of daily online grocery orders placed across Bengaluru on a typical weekday.`,
      `Let's try a B2B/market-entry sizing question ${ctx}: estimate the total annual spend on digital accounting software by small retailers across India.`,
      `Suppose you are evaluating a new product line ${ctx}: estimate the number of electric two-wheelers sold in Pune over the next 12 months.`,
      `Final question: looking back at your assumptions in these estimates, which single assumption carries the highest sensitivity, and how would you sanity-check it in a real ${role} project?`,
    ];
  }

  // HR
  return [
    `Welcome! To begin our ${role} HR round, walk me through your background and explain what specifically draws you toward a ${role} career post-MBA.`,
    `Tell me about a time you took ownership of a difficult project or team challenge. What was the situation, what actions did you take, and what measurable result did you achieve?`,
    `In ${role} roles, cross-functional disagreement is common. Describe a time you had to align stakeholders with competing priorities—how did you handle it?`,
    `Share a moment when a plan you championed did not go as expected. What did you learn, and how did you apply that lesson later?`,
    `Finally, why should a ${role} hiring panel bet on you for their upcoming cohort, and what do you want to learn in your first 12 months?`,
  ];
}

export const FOLLOW_UP_PROMPTS: Record<InterviewType, string[]> = {
  Case: [
    'Good starting structure. Let us test that hypothesis with a sharper commercial lens in the next question.',
    'Thanks for laying out your reasoning—helpful to see which drivers you prioritised. Moving on:',
    'Clear point on trade-offs. Let us broaden the scope to growth options next.',
    'Solid set of criteria. Now let us bring everything together into an executive recommendation.',
    'Thank you for the concise synthesis! That completes our 5-question Case mock interview.',
  ],
  Guesstimate: [
    'Appreciate you stating your breakdown upfront. Let us move to a slightly different demand-side estimate.',
    'Good use of segmentation. Let us shift to a B2B market-sizing prompt next.',
    'Helpful top-down framing. Here is one more sizing question focused on category adoption:',
    'Clear assumptions on adoption rate. One final reflection question to close out:',
    'Well done—sanity-checking assumptions is what interviewers love to see. That completes our 5-question Guesstimate mock.',
  ],
  HR: [
    'Thank you for sharing your story clearly. Let us dive into a concrete leadership example next.',
    'Helpful context on your role in the team. Now let us explore stakeholder management:',
    'Good reflection on how you navigated differing views. Next, let us talk about resilience:',
    'Appreciate the candid takeaway. One final question to wrap up our conversation:',
    'Thank you for the thoughtful responses! That wraps up our 5-question HR mock interview.',
  ],
};

export const SAMPLE_CV_TEXT = `DEMO STUDENT
PGDM 2027 | Indian Institute of Management (Sample Campus)
Email: demo.student@placemate.example | Phone: +91-98XXXXXX10

EDUCATION
- PGDM (MBA), General Management & Strategy, 2025–2027 | CGPA: 8.4/10
- B.Tech in Mechanical Engineering, NIT Surathkal, 2019–2023 | CGPA: 8.7/10

WORK EXPERIENCE
Business Analyst, QuantEdge Analytics (Bengaluru) | Jul 2023 – May 2025
- Led pricing and retention analytics for a 12-person retail client engagement, lifting quarterly gross margin by 3.2% (Rs 14 Cr annualised impact).
- Built SQL and Python forecasting dashboards tracking weekly customer churn, revenue per user, and inventory turnover across 8 regions.
- Coordinated with product and sales teams to launch a tiered loyalty campaign that improved 90-day repeat orders by 18%.

PROJECTS
- EV Fleet Total Cost of Ownership Study (Academic Live Project): Modelled 5-year unit economics, battery-swapping capex, and financing options for 200 last-mile delivery vehicles in Pune.
- Kirana B2B Onboarding Redesign: Interviewed 35 retail shop owners and proposed a simplified WhatsApp checkout flow reducing drop-off by 22%.

POSITIONS OF RESPONSIBILITY
- Senior Coordinator, Consulting & Strategy Club: Organised national case competition with 420+ participating MBA teams and 14 corporate judges.
- Placement Committee Volunteer: Managed recruiter outreach and student mock-interview schedules for a batch of 280 students.

SKILLS
Financial Modelling, SQL, Python, Excel, PowerPoint, Market Sizing, Pricing Strategy, Stakeholder Management, Product Analytics, Go-to-Market Strategy`;

export const SAMPLE_JD_TEXT = `Role: Associate Consultant / Strategy & Growth Analyst
Company: Northbridge Consulting

Key Responsibilities:
- Structure ambiguous business problems across profitability, market entry, pricing strategy, and digital transformation.
- Conduct quantitative analysis using Excel, SQL, and financial modelling to identify revenue growth and cost reduction levers.
- Interview customers and internal stakeholders to build actionable go-to-market recommendations.
- Prepare executive-ready PowerPoint presentations and collaborate in cross-functional teams.

Preferred Qualifications:
- MBA / PGDM candidate with strong problem solving, market sizing, and structured communication skills.
- Prior experience in analytics, consulting, product analytics, customer retention, or unit economics.
- Demonstrated leadership through positions of responsibility and stakeholder management.`;
