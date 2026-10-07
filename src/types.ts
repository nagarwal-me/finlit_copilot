export interface Fund {
  id: string;
  name: string;
  category: string;
  currentValue: number;
  invested: number;
  nav: number;
  units: number;
  exitLoad: string;
  redemptionDays: string;
  allocation: number;
  equityPct: number;
  midCapPct: number;
}

export interface Goal {
  id: string;
  name: string;
  target: string;
  horizon: string;
  icon: string;
}

export interface QuestionStep {
  prompt: string;
  options: string[];
}

export interface Alternative {
  title: string;
  desc: string;
}

export interface AnalysisData {
  destination: string;
  reason: string;
  supportsDecision: string[];
  tradeOffs: string[];
  beforeAfter: {
    equityExposure: { before: number; after: number };
    midCapExposure: { before: number; after: number };
    cashAllocation: { before: number; after: number };
    diversification: { before: string; after: string };
  };
  afterAllocation: { label: string; pct: number; color: string }[];
  goalsContext: string;
}

export interface Scenario {
  id: string;
  label: string;
  investorName: string;
  investorAge: number;
  investorRole: string;
  greetingName: string;
  totalPortfolio: number;
  mfPortfolio: number;
  invested: number;
  totalPnL: number;
  dayPnL: number;
  riskProfile: string;
  goals: Goal[];
  funds: Fund[];
  redeemFundId: string;
  redeemAmount: number;
  redeemAmountLabel: string;
  destination: string;
  reason: string;
  defaultQ1: string;
  defaultPathAnswers: string[];
  analysis: AnalysisData;
  alternatives: Alternative[];
  allocation: { label: string; pct: number; color: string }[];
  portfolioSummary: { label: string; value: string }[];
}

export type Screen =
  | 'dashboard'
  | 'mutual-funds'
  | 'fund-detail'
  | 'other';

export type FinLitStep =
  | 'q1'
  | 'q2'
  | 'q3'
  | 'analysis'
  | 'confirm'
  | 'confirmed';

export const Q1_OPTIONS = [
  'Financial need',
  'Move to another mutual fund',
  'Move to another investment',
  'Hold as cash',
];

export const QUESTION_PATHS: Record<string, QuestionStep[]> = {
  'Hold as cash': [
    {
      prompt: 'Why do you want to hold the money as cash?',
      options: ['Concerned about market conditions', 'Unhappy with fund performance', 'Want lower risk'],
    },
  ],
  'Financial need': [
    {
      prompt: 'What is the money needed for?',
      options: ['Home / property', 'Education', 'Medical / emergency', 'Major purchase', 'Other'],
    },
    {
      prompt: 'When will you need the money?',
      options: ['Within 3 months', '3–6 months', '6–12 months', '1–2 years', 'More than 2 years'],
    },
  ],
  'Move to another investment': [
    {
      prompt: 'Where are you moving the money?',
      options: ['Gold', 'Stocks', 'ETF', 'Fixed Deposit', 'Bonds', 'Other'],
    },
    {
      prompt: 'Why are you moving the money there?',
      options: ['Diversify my portfolio', 'Lower my risk', 'Expect better returns', 'Prepare for a financial goal', 'Other'],
    },
  ],
  'Move to another mutual fund': [
    {
      prompt: 'Which mutual fund are you switching to?',
      options: ['Large-Cap Index Fund', 'Flexi-Cap Fund', 'Balanced Advantage Fund', 'Other'],
    },
    {
      prompt: 'Why are you switching?',
      options: ['Reduce volatility', 'Concerned about fund performance', 'Lower concentration', 'Expect better returns', 'Other'],
    },
  ],
};

export const SCENARIOS: Scenario[] = [
  {
    id: 'hold-as-cash',
    label: 'Hold as Cash',
    investorName: 'Rahul Mehta',
    investorAge: 42,
    investorRole: 'Senior Product Manager',
    greetingName: 'Rahul',
    totalPortfolio: 3800000,
    mfPortfolio: 2400000,
    invested: 3200000,
    totalPnL: 600000,
    dayPnL: 1840,
    riskProfile: 'Moderate-high',
    goals: [
      { id: 'home', name: 'Home Down Payment', target: '₹12L', horizon: '~2 years', icon: 'home' },
      { id: 'retire', name: 'Retirement', target: '~15 years', horizon: '~15 years', icon: 'piggy-bank' },
    ],
    funds: [
      { id: 'ppfas', name: 'Parag Parikh Flexi Cap Fund', category: 'Flexi Cap', currentValue: 900000, invested: 700000, nav: 78.42, units: 11477.87, exitLoad: '1% (Illustrative)', redemptionDays: '2 working days', allocation: 33.8, equityPct: 90, midCapPct: 20 },
      { id: 'hdfc-midcap', name: 'HDFC Mid-Cap Opportunities Fund', category: 'Mid-Cap', currentValue: 810000, invested: 700000, nav: 168.35, units: 4811.41, exitLoad: '1% (Illustrative)', redemptionDays: '2 working days', allocation: 30.4, equityPct: 95, midCapPct: 75 },
      { id: 'hdfc-balanced', name: 'HDFC Balanced Advantage Fund', category: 'Balanced Advantage', currentValue: 500000, invested: 460000, nav: 412.18, units: 1213.04, exitLoad: 'Nil', redemptionDays: '2 working days', allocation: 18.8, equityPct: 60, midCapPct: 10 },
      { id: 'nippon-smallcap', name: 'Nippon India Small Cap Fund', category: 'Small Cap', currentValue: 360000, invested: 300000, nav: 142.67, units: 2523.29, exitLoad: '1% (Illustrative)', redemptionDays: '3 working days', allocation: 13.5, equityPct: 98, midCapPct: 5 },
    ],
    redeemFundId: 'hdfc-midcap',
    redeemAmount: 500000,
    redeemAmountLabel: '₹5L',
    destination: 'Cash',
    reason: 'Concerned about market conditions',
    defaultQ1: 'Hold as cash',
    defaultPathAnswers: ['Concerned about market conditions'],
    analysis: {
      destination: 'Cash',
      reason: 'Concerned about market conditions',
      supportsDecision: [
        'Reduces equity exposure by ~8%',
        'Reduces mid-cap exposure by ~10%',
        'Increases liquidity — ₹5L available immediately',
      ],
      tradeOffs: [
        '₹5L leaves the invested portfolio',
        'Cash is no longer invested — potential opportunity cost',
        'Portfolio allocation changes materially',
      ],
      beforeAfter: {
        equityExposure: { before: 80, after: 67 },
        midCapExposure: { before: 28, after: 15 },
        cashAllocation: { before: 5, after: 18 },
        diversification: { before: '4 funds across 4 categories', after: '4 funds, reduced mid-cap weight' },
      },
      afterAllocation: [
        { label: 'Equity — Large Cap', pct: 38, color: '#1e40af' },
        { label: 'Equity — Mid Cap', pct: 15, color: '#3b82f6' },
        { label: 'Equity — Small Cap', pct: 14, color: '#60a5fa' },
        { label: 'Hybrid', pct: 13, color: '#93c5fd' },
        { label: 'Cash & Equivalents', pct: 18, color: '#cbd5e1' },
        { label: 'Other', pct: 2, color: '#e2e8f0' },
      ],
      goalsContext:
        'Your Home Down Payment goal is ~2 years away. Moving ₹5L to cash reduces the growth-oriented portion of your portfolio. Your retirement horizon of ~15 years is longer, but the redemption still shifts your overall risk profile. Consider whether the short-term reduction in equity exposure aligns with both your near-term liquidity need and long-term growth objectives.',
    },
    alternatives: [
      { title: 'Redeem ₹5L', desc: 'Largest reduction in equity exposure' },
      { title: 'Redeem ₹2.5L', desc: 'Partial reduction while keeping more invested' },
      { title: 'Stay invested', desc: 'Maintain current allocation' },
    ],
    allocation: [
      { label: 'Equity — Large Cap', pct: 38, color: '#1e40af' },
      { label: 'Equity — Mid Cap', pct: 28, color: '#3b82f6' },
      { label: 'Equity — Small Cap', pct: 14, color: '#60a5fa' },
      { label: 'Hybrid', pct: 13, color: '#93c5fd' },
      { label: 'Cash & Equivalents', pct: 5, color: '#cbd5e1' },
      { label: 'Other', pct: 2, color: '#e2e8f0' },
    ],
    portfolioSummary: [
      { label: 'Equity', value: '80%' },
      { label: 'Hybrid', value: '13%' },
      { label: 'Cash', value: '5%' },
      { label: 'Other', value: '2%' },
    ],
  },
  {
    id: 'financial-need',
    label: 'Financial Need',
    investorName: 'Ananya Sharma',
    investorAge: 39,
    investorRole: 'Senior Marketing Manager',
    greetingName: 'Ananya',
    totalPortfolio: 3200000,
    mfPortfolio: 2100000,
    invested: 2800000,
    totalPnL: 400000,
    dayPnL: 980,
    riskProfile: 'Moderate',
    goals: [
      { id: 'reno', name: 'Home Renovation', target: '₹4L', horizon: '~8 months', icon: 'home' },
      { id: 'edu', name: "Child's Education", target: '₹10L', horizon: '~7 years', icon: 'graduation-cap' },
      { id: 'retire', name: 'Retirement', target: '~18 years', horizon: '~18 years', icon: 'piggy-bank' },
    ],
    funds: [
      { id: 'ppfas', name: 'Parag Parikh Flexi Cap Fund', category: 'Flexi Cap', currentValue: 720000, invested: 600000, nav: 78.42, units: 9182.30, exitLoad: '1% (Illustrative)', redemptionDays: '2 working days', allocation: 34.3, equityPct: 90, midCapPct: 20 },
      { id: 'hdfc-midcap', name: 'HDFC Mid-Cap Opportunities Fund', category: 'Mid-Cap', currentValue: 630000, invested: 550000, nav: 168.35, units: 3742.50, exitLoad: '1% (Illustrative)', redemptionDays: '2 working days', allocation: 30, equityPct: 95, midCapPct: 75 },
      { id: 'hdfc-balanced', name: 'HDFC Balanced Advantage Fund', category: 'Balanced Advantage', currentValue: 420000, invested: 380000, nav: 412.18, units: 1018.87, exitLoad: 'Nil', redemptionDays: '2 working days', allocation: 20, equityPct: 60, midCapPct: 10 },
      { id: 'nippon-smallcap', name: 'Nippon India Small Cap Fund', category: 'Small Cap', currentValue: 330000, invested: 280000, nav: 142.67, units: 2313.29, exitLoad: '1% (Illustrative)', redemptionDays: '3 working days', allocation: 15.7, equityPct: 98, midCapPct: 5 },
    ],
    redeemFundId: 'hdfc-midcap',
    redeemAmount: 400000,
    redeemAmountLabel: '₹4L',
    destination: 'Home renovation',
    reason: 'Home renovation in ~8 months',
    defaultQ1: 'Financial need',
    defaultPathAnswers: ['Home / property', '6–12 months'],
    analysis: {
      destination: 'Home renovation',
      reason: 'Home renovation in ~8 months',
      supportsDecision: [
        'Funds a specific near-term goal (~8 months)',
        'Reduces equity exposure by ~6%',
        'Increases liquidity for the renovation timeline',
      ],
      tradeOffs: [
        '₹4L leaves the invested portfolio',
        'Reduces compounding base for long-term goals',
        'Lower equity allocation may affect long-term growth trajectory',
      ],
      beforeAfter: {
        equityExposure: { before: 76, after: 64 },
        midCapExposure: { before: 25, after: 13 },
        cashAllocation: { before: 8, after: 20 },
        diversification: { before: '4 funds across 4 categories', after: '4 funds, reduced mid-cap weight' },
      },
      afterAllocation: [
        { label: 'Equity — Large Cap', pct: 35, color: '#1e40af' },
        { label: 'Equity — Mid Cap', pct: 13, color: '#3b82f6' },
        { label: 'Equity — Small Cap', pct: 16, color: '#60a5fa' },
        { label: 'Hybrid', pct: 16, color: '#93c5fd' },
        { label: 'Cash & Equivalents', pct: 20, color: '#cbd5e1' },
      ],
      goalsContext:
        "Your Home Renovation goal of ₹4L is ~8 months away — a short horizon where capital preservation matters. The redemption aligns with this near-term need. However, your Child's Education (₹10L, ~7 years) and Retirement (~18 years) goals rely on long-term equity growth. Withdrawing ₹4L reduces the compounding base for those longer horizons. Consider whether the withdrawal size is calibrated to the renovation cost.",
    },
    alternatives: [
      { title: 'Redeem ₹4L', desc: 'Funds the full renovation amount' },
      { title: 'Redeem a smaller amount', desc: 'Partial withdrawal, keeping more invested' },
      { title: 'Stay invested', desc: 'Maintain current allocation' },
    ],
    allocation: [
      { label: 'Equity — Large Cap', pct: 35, color: '#1e40af' },
      { label: 'Equity — Mid Cap', pct: 25, color: '#3b82f6' },
      { label: 'Equity — Small Cap', pct: 16, color: '#60a5fa' },
      { label: 'Hybrid', pct: 16, color: '#93c5fd' },
      { label: 'Cash & Equivalents', pct: 8, color: '#cbd5e1' },
    ],
    portfolioSummary: [
      { label: 'Equity', value: '76%' },
      { label: 'Hybrid', value: '16%' },
      { label: 'Cash', value: '8%' },
    ],
  },
  {
    id: 'another-investment',
    label: 'Move to Another Investment',
    investorName: 'Vikram Shah',
    investorAge: 47,
    investorRole: 'Business Owner',
    greetingName: 'Vikram',
    totalPortfolio: 5500000,
    mfPortfolio: 3000000,
    invested: 4800000,
    totalPnL: 700000,
    dayPnL: 2400,
    riskProfile: 'Moderate-high',
    goals: [
      { id: 'edu', name: "Children's Education", target: '₹15L', horizon: '~5 years', icon: 'graduation-cap' },
      { id: 'retire', name: 'Retirement', target: '~12 years', horizon: '~12 years', icon: 'piggy-bank' },
    ],
    funds: [
      { id: 'ppfas', name: 'Parag Parikh Flexi Cap Fund', category: 'Flexi Cap', currentValue: 1080000, invested: 900000, nav: 78.42, units: 13771.48, exitLoad: '1% (Illustrative)', redemptionDays: '2 working days', allocation: 36, equityPct: 90, midCapPct: 20 },
      { id: 'hdfc-midcap', name: 'HDFC Mid-Cap Opportunities Fund', category: 'Mid-Cap', currentValue: 900000, invested: 750000, nav: 168.35, units: 5346.26, exitLoad: '1% (Illustrative)', redemptionDays: '2 working days', allocation: 30, equityPct: 95, midCapPct: 75 },
      { id: 'hdfc-balanced', name: 'HDFC Balanced Advantage Fund', category: 'Balanced Advantage', currentValue: 600000, invested: 520000, nav: 412.18, units: 1455.65, exitLoad: 'Nil', redemptionDays: '2 working days', allocation: 20, equityPct: 60, midCapPct: 10 },
      { id: 'nippon-smallcap', name: 'Nippon India Small Cap Fund', category: 'Small Cap', currentValue: 420000, invested: 350000, nav: 142.67, units: 2943.69, exitLoad: '1% (Illustrative)', redemptionDays: '3 working days', allocation: 14, equityPct: 98, midCapPct: 5 },
    ],
    redeemFundId: 'hdfc-midcap',
    redeemAmount: 600000,
    redeemAmountLabel: '₹6L',
    destination: 'Gold',
    reason: 'Diversify my portfolio',
    defaultQ1: 'Move to another investment',
    defaultPathAnswers: ['Gold', 'Diversify my portfolio'],
    analysis: {
      destination: 'Gold',
      reason: 'Diversify my portfolio',
      supportsDecision: [
        'Adds a non-correlated asset class to the portfolio',
        'Reduces concentration in mid-cap equity',
        'May improve overall portfolio diversification',
      ],
      tradeOffs: [
        '₹6L shifts from equity to gold — different risk/return profile',
        'Gold does not generate income (no dividends/interest)',
        'Exit load of 1% applies on the redemption (Illustrative)',
      ],
      beforeAfter: {
        equityExposure: { before: 84, after: 73 },
        midCapExposure: { before: 30, after: 19 },
        cashAllocation: { before: 4, after: 4 },
        diversification: { before: '4 funds, equity-heavy', after: '4 funds + gold — broader asset mix' },
      },
      afterAllocation: [
        { label: 'Equity — Large Cap', pct: 40, color: '#1e40af' },
        { label: 'Equity — Mid Cap', pct: 19, color: '#3b82f6' },
        { label: 'Equity — Small Cap', pct: 14, color: '#60a5fa' },
        { label: 'Hybrid', pct: 12, color: '#93c5fd' },
        { label: 'Cash & Equivalents', pct: 4, color: '#cbd5e1' },
        { label: 'Gold', pct: 11, color: '#d4a017' },
      ],
      goalsContext:
        "Your Children's Education goal (₹15L, ~5 years) and Retirement (~12 years) both benefit from a diversified portfolio. Adding gold may reduce overall portfolio volatility, as gold often has low correlation with equities. However, moving ₹6L from mid-cap equity to gold shifts the risk profile meaningfully — mid-cap equity offers growth potential over your 12-year retirement horizon, while gold primarily serves as a hedge. Consider whether the allocation size and your time horizon justify the shift.",
    },
    alternatives: [
      { title: 'Move ₹6L to Gold', desc: 'Full allocation shift as planned' },
      { title: 'Move a smaller amount to Gold', desc: 'Partial shift, keeping more in equity' },
      { title: 'Stay invested', desc: 'Maintain current allocation' },
    ],
    allocation: [
      { label: 'Equity — Large Cap', pct: 40, color: '#1e40af' },
      { label: 'Equity — Mid Cap', pct: 30, color: '#3b82f6' },
      { label: 'Equity — Small Cap', pct: 14, color: '#60a5fa' },
      { label: 'Hybrid', pct: 12, color: '#93c5fd' },
      { label: 'Cash & Equivalents', pct: 4, color: '#cbd5e1' },
    ],
    portfolioSummary: [
      { label: 'Equity', value: '84%' },
      { label: 'Hybrid', value: '12%' },
      { label: 'Cash', value: '4%' },
    ],
  },
  {
    id: 'another-mutual-fund',
    label: 'Switch to Another Mutual Fund',
    investorName: 'Neha Kapoor',
    investorAge: 44,
    investorRole: 'Senior HR Manager',
    greetingName: 'Neha',
    totalPortfolio: 4600000,
    mfPortfolio: 2800000,
    invested: 4000000,
    totalPnL: 600000,
    dayPnL: 1500,
    riskProfile: 'Moderate',
    goals: [
      { id: 'edu', name: 'Child Education', target: '₹12L', horizon: '~5 years', icon: 'graduation-cap' },
      { id: 'retire', name: 'Retirement', target: '~13 years', horizon: '~13 years', icon: 'piggy-bank' },
      { id: 'emergency', name: 'Emergency Fund', target: '₹7L', horizon: 'Liquid', icon: 'shield' },
    ],
    funds: [
      { id: 'ppfas', name: 'Parag Parikh Flexi Cap Fund', category: 'Flexi Cap', currentValue: 980000, invested: 800000, nav: 78.42, units: 12495.53, exitLoad: '1% (Illustrative)', redemptionDays: '2 working days', allocation: 35, equityPct: 90, midCapPct: 20 },
      { id: 'hdfc-midcap', name: 'HDFC Mid-Cap Opportunities Fund', category: 'Mid-Cap', currentValue: 840000, invested: 700000, nav: 168.35, units: 4991.39, exitLoad: '1% (Illustrative)', redemptionDays: '2 working days', allocation: 30, equityPct: 95, midCapPct: 75 },
      { id: 'hdfc-balanced', name: 'HDFC Balanced Advantage Fund', category: 'Balanced Advantage', currentValue: 560000, invested: 500000, nav: 412.18, units: 1358.68, exitLoad: 'Nil', redemptionDays: '2 working days', allocation: 20, equityPct: 60, midCapPct: 10 },
      { id: 'nippon-smallcap', name: 'Nippon India Small Cap Fund', category: 'Small Cap', currentValue: 420000, invested: 360000, nav: 142.67, units: 2943.69, exitLoad: '1% (Illustrative)', redemptionDays: '3 working days', allocation: 15, equityPct: 98, midCapPct: 5 },
    ],
    redeemFundId: 'hdfc-midcap',
    redeemAmount: 500000,
    redeemAmountLabel: '₹5L',
    destination: 'Large-Cap Index Fund',
    reason: 'Reduce volatility',
    defaultQ1: 'Move to another mutual fund',
    defaultPathAnswers: ['Large-Cap Index Fund', 'Reduce volatility'],
    analysis: {
      destination: 'Large-Cap Index Fund',
      reason: 'Reduce volatility',
      supportsDecision: [
        'Reduces mid-cap exposure by ~12%',
        'Moves to large-cap — typically lower volatility',
        'Stays invested in equity — maintains growth potential',
      ],
      tradeOffs: [
        'Exit load of 1% on redemption (Illustrative)',
        'Large-cap may have different return profile than mid-cap',
        'Switch involves transaction cost and tax implications',
      ],
      beforeAfter: {
        equityExposure: { before: 76, after: 76 },
        midCapExposure: { before: 28, after: 17 },
        cashAllocation: { before: 6, after: 6 },
        diversification: { before: '4 funds, significant mid-cap weight', after: '4 funds, shifted toward large-cap' },
      },
      afterAllocation: [
        { label: 'Equity — Large Cap', pct: 44, color: '#1e40af' },
        { label: 'Equity — Mid Cap', pct: 17, color: '#3b82f6' },
        { label: 'Equity — Small Cap', pct: 15, color: '#60a5fa' },
        { label: 'Hybrid', pct: 18, color: '#93c5fd' },
        { label: 'Cash & Equivalents', pct: 6, color: '#cbd5e1' },
      ],
      goalsContext:
        "Your Child Education goal (₹12L, ~5 years) has a moderate horizon. Reducing mid-cap volatility by switching to a large-cap index fund may align with a more conservative approach as the goal approaches. Your Retirement (~13 years) has a longer horizon where mid-cap growth potential could matter. Your Emergency Fund (₹7L) is separate and unaffected. Consider whether reducing volatility now aligns with both your 5-year and 13-year horizons, or whether a partial switch might serve both goals.",
    },
    alternatives: [
      { title: 'Switch ₹5L to Large-Cap Index Fund', desc: 'Full switch as planned' },
      { title: 'Switch a smaller amount', desc: 'Partial switch, keeping some mid-cap exposure' },
      { title: 'Stay invested in HDFC Mid-Cap', desc: 'Maintain current allocation' },
    ],
    allocation: [
      { label: 'Equity — Large Cap', pct: 33, color: '#1e40af' },
      { label: 'Equity — Mid Cap', pct: 28, color: '#3b82f6' },
      { label: 'Equity — Small Cap', pct: 15, color: '#60a5fa' },
      { label: 'Hybrid', pct: 18, color: '#93c5fd' },
      { label: 'Cash & Equivalents', pct: 6, color: '#cbd5e1' },
    ],
    portfolioSummary: [
      { label: 'Equity', value: '76%' },
      { label: 'Hybrid', value: '18%' },
      { label: 'Cash', value: '6%' },
    ],
  },
];

export const DEFAULT_SCENARIO_ID = 'hold-as-cash';
