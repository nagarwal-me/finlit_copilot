import { useState, useEffect } from 'react';
import { X, ChevronRight, ChevronLeft, Check, Scale, Target, Info, ChevronRight as ChevR, Shield, Home, PiggyBank, GraduationCap } from 'lucide-react';
import type { Scenario, FinLitStep } from '@/types';
import { Q1_OPTIONS, QUESTION_PATHS } from '@/types';
import { formatINRFull } from '@/utils/format';
import { PieChart, NumericCompare } from '@/components/ui';

interface FinLitModalProps {
  scenario: Scenario;
  redeemAmount: number;
  onClose: () => void;
}

const GOAL_ICONS: Record<string, typeof Target> = {
  home: Home,
  'piggy-bank': PiggyBank,
  'graduation-cap': GraduationCap,
  shield: Shield,
};

export function FinLitModal({ scenario, redeemAmount, onClose }: FinLitModalProps) {
  const [step, setStep] = useState<FinLitStep>('q1');
  const [q1Answer, setQ1Answer] = useState<string | null>(scenario.defaultQ1);
  const [pathAnswers, setPathAnswers] = useState<string[]>([...scenario.defaultPathAnswers]);
  const [analysisTab, setAnalysisTab] = useState<'overview' | 'portfolio' | 'goals'>('overview');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setStep('q1');
    setQ1Answer(scenario.defaultQ1);
    setPathAnswers([...scenario.defaultPathAnswers]);
    setAnalysisTab('overview');
    setConfirmed(false);
  }, [scenario.id]);

  const fund = scenario.funds.find((f) => f.id === scenario.redeemFundId)!;
  const redeemLabel = scenario.redeemAmountLabel;

  const pathSteps = q1Answer ? QUESTION_PATHS[q1Answer] || [] : [];
  const currentPathIdx = step === 'q2' ? 0 : step === 'q3' ? 1 : -1;

  const allSteps: FinLitStep[] = ['q1', 'analysis', 'confirm'];
  const currentIdx = allSteps.indexOf(step);
  const progress = step === 'confirmed' ? 100 : ((currentIdx + 1) / allSteps.length) * 100;

  const canProceedQ1 = q1Answer !== null;
  const canProceedPath = currentPathIdx >= 0 && pathAnswers[currentPathIdx] !== undefined;

  const handleQ1Next = () => {
    if (!q1Answer) return;
    const steps = QUESTION_PATHS[q1Answer] || [];
    if (steps.length > 0) {
      setStep('q2');
    } else {
      setStep('analysis');
    }
  };

  const handlePathNext = () => {
    if (currentPathIdx < 0) return;
    const nextIdx = currentPathIdx + 1;
    if (nextIdx < pathSteps.length) {
      setStep(nextIdx === 1 ? 'q3' : 'q2');
    } else {
      setStep('analysis');
    }
  };

  const handlePathBack = () => {
    if (currentPathIdx === 0) {
      setStep('q1');
    } else {
      setStep('q2');
    }
  };

  const handleAnalysisBack = () => {
    const pathStepsCount = q1Answer ? (QUESTION_PATHS[q1Answer] || []).length : 0;
    if (pathStepsCount === 0) {
      setStep('q1');
    } else if (pathStepsCount === 1) {
      setStep('q2');
    } else {
      setStep('q3');
    }
  };

  const displayDestination = scenario.analysis.destination;
  const displayReason = scenario.analysis.reason;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col animate-modalIn">
        {/* FinLit branded header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center overflow-hidden">
              <img
                src="/assets/ChatGPT_Image_Oct_7,_2026,_09_34_31_PM.png"
                alt="FinLit"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900 tracking-tight">FinLit</div>
              <div className="text-[10px] text-gray-400 font-medium">Decision Support · Embedded in VAULT</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {step !== 'confirmed' && (
              <div className="flex items-center gap-1.5">
                {allSteps.map((s, i) => (
                  <div
                    key={s}
                    className={`w-1.5 h-1.5 rounded-full transition-colors ${
                      i <= currentIdx ? 'bg-finlit-500' : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <X className="w-4.5 h-4.5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 px-6 py-5">
          {/* STEP: Q1 */}
          {step === 'q1' && (
            <div className="animate-fadeIn">
              <h2 className="text-xl font-bold text-gray-900 tracking-tight">
                Before you confirm this redemption, what are you planning to do with the money?
              </h2>

              <div className="mt-6 space-y-2">
                {Q1_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setQ1Answer(opt)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border-2 transition-all text-left ${
                      q1Answer === opt
                        ? 'border-finlit-400 bg-finlit-50'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <span className={`text-sm font-medium ${q1Answer === opt ? 'text-finlit-700' : 'text-gray-700'}`}>
                      {opt}
                    </span>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      q1Answer === opt ? 'border-finlit-500 bg-finlit-500' : 'border-gray-300'
                    }`}>
                      {q1Answer === opt && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP: Q2 / Q3 — path-specific questions */}
          {(step === 'q2' || step === 'q3') && currentPathIdx >= 0 && pathSteps[currentPathIdx] && (
            <div className="animate-fadeIn">
              <button
                onClick={handlePathBack}
                className="flex items-center gap-1 text-xs font-medium text-gray-400 hover:text-gray-600 mb-4 transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Back
              </button>

              {q1Answer && (
                <div className="mb-3">
                  <div className="px-2.5 py-1 bg-gray-100 rounded-md text-xs font-medium text-gray-600 inline-block">
                    Q1: {q1Answer}
                  </div>
                </div>
              )}

              {currentPathIdx === 1 && pathAnswers[0] && (
                <div className="mb-3">
                  <div className="px-2.5 py-1 bg-gray-100 rounded-md text-xs font-medium text-gray-600 inline-block">
                    Previous: {pathAnswers[0]}
                  </div>
                </div>
              )}

              <div className="text-sm font-semibold text-gray-700 mb-3 mt-4">
                {pathSteps[currentPathIdx].prompt}
              </div>
              <div className="space-y-2">
                {pathSteps[currentPathIdx].options.map((opt) => {
                  const selected = pathAnswers[currentPathIdx] === opt;
                  return (
                    <button
                      key={opt}
                      onClick={() => {
                        const newAnswers = [...pathAnswers];
                        newAnswers[currentPathIdx] = opt;
                        setPathAnswers(newAnswers);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border-2 transition-all text-left ${
                        selected
                          ? 'border-finlit-400 bg-finlit-50'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <span className={`text-sm font-medium ${selected ? 'text-finlit-700' : 'text-gray-700'}`}>
                        {opt}
                      </span>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        selected ? 'border-finlit-500 bg-finlit-500' : 'border-gray-300'
                      }`}>
                        {selected && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP: ANALYSIS */}
          {step === 'analysis' && (
            <div className="animate-fadeIn">
              <div className="text-xs font-bold text-finlit-500 uppercase tracking-wide">Your Decision</div>
              <h2 className="text-xl font-bold text-gray-900 tracking-tight mt-1">
                Here's what this redemption changes.
              </h2>
              <p className="text-sm text-gray-500 mt-1.5">
                FinLit doesn't tell you what to do. It shows you what your decision will change — before you make it.
              </p>

              {/* Tab bar */}
              <div className="flex items-center gap-1 mt-5 border-b border-gray-200">
                {([
                  { id: 'overview', label: 'Overview' },
                  { id: 'portfolio', label: 'Portfolio Impact' },
                  { id: 'goals', label: 'Goals & Risk' },
                ] as const).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setAnalysisTab(tab.id)}
                    className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                      analysisTab === tab.id
                        ? 'border-finlit-500 text-finlit-700'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Overview tab */}
              {analysisTab === 'overview' && (
                <div className="mt-4 animate-fadeIn">
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2.5">
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <div className="text-xs text-gray-400">Decision</div>
                        <div className="text-sm font-semibold text-gray-900">Redeem {formatINRFull(redeemAmount)}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">From</div>
                        <div className="text-sm font-semibold text-gray-900">{fund.name}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">Destination</div>
                        <div className="text-sm font-semibold text-gray-900">{displayDestination}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">Reason</div>
                        <div className="text-sm font-semibold text-gray-900">{displayReason}</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    <div>
                      <div className="flex items-center gap-1.5 mb-2">
                        <Check className="w-4 h-4 text-green-500" />
                        <h3 className="text-sm font-semibold text-gray-700">What supports your decision</h3>
                      </div>
                      <ul className="space-y-1.5">
                        {scenario.analysis.supportsDecision.map((item) => (
                          <li key={item} className="text-sm text-gray-600 flex items-start gap-2">
                            <span className="w-1 h-1 rounded-full bg-green-400 mt-2 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 mb-2">
                        <Scale className="w-4 h-4 text-amber-500" />
                        <h3 className="text-sm font-semibold text-gray-700">Trade-offs</h3>
                      </div>
                      <ul className="space-y-1.5">
                        {scenario.analysis.tradeOffs.map((item) => (
                          <li key={item} className="text-sm text-gray-600 flex items-start gap-2">
                            <span className="w-1 h-1 rounded-full bg-amber-400 mt-2 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Portfolio Impact tab */}
              {analysisTab === 'portfolio' && (
                <div className="mt-4 animate-fadeIn">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-center text-sm font-semibold text-gray-700 mb-3">Before redemption</div>
                      <PieChart segments={scenario.allocation} size={170} />
                    </div>
                    <div>
                      <div className="text-center text-sm font-semibold text-gray-700 mb-3">After redemption</div>
                      <PieChart segments={scenario.analysis.afterAllocation} size={170} />
                    </div>
                  </div>

                  <div className="mt-5">
                    <NumericCompare
                      items={[
                        { label: 'Equity exposure', before: scenario.analysis.beforeAfter.equityExposure.before, after: scenario.analysis.beforeAfter.equityExposure.after, unit: '%' },
                        { label: 'Mid-cap exposure', before: scenario.analysis.beforeAfter.midCapExposure.before, after: scenario.analysis.beforeAfter.midCapExposure.after, unit: '%' },
                        { label: 'Cash allocation', before: scenario.analysis.beforeAfter.cashAllocation.before, after: scenario.analysis.beforeAfter.cashAllocation.after, unit: '%' },
                      ]}
                      diversification={scenario.analysis.beforeAfter.diversification}
                    />
                  </div>
                </div>
              )}

              {/* Goals & Risk tab */}
              {analysisTab === 'goals' && (
                <div className="mt-4 animate-fadeIn">
                  <div className="space-y-3 mb-4">
                    {scenario.goals.map((goal) => {
                      const Icon = GOAL_ICONS[goal.icon] || Target;
                      return (
                        <div key={goal.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <div className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center shrink-0">
                            <Icon className="w-4.5 h-4.5 text-gray-500" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-gray-900">{goal.name}</div>
                            <div className="text-xs text-gray-500 mt-0.5">
                              {goal.target !== goal.horizon ? `Target ${goal.target} · ` : ''}{goal.horizon}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-vault-50 rounded-lg mb-4">
                    <Shield className="w-4.5 h-4.5 text-vault-600 shrink-0" />
                    <div>
                      <div className="text-sm font-semibold text-vault-800">Risk Profile: {scenario.riskProfile}</div>
                    </div>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {scenario.analysis.goalsContext}
                    </p>
                  </div>
                </div>
              )}

              {/* Why am I seeing this */}
              <div className="mt-5 pt-4 border-t border-gray-100">
                <details className="group">
                  <summary className="flex items-center gap-1.5 cursor-pointer text-sm font-semibold text-gray-600 hover:text-gray-800">
                    <Info className="w-4 h-4 text-gray-400" />
                    Why am I seeing this?
                    <ChevR className="w-3.5 h-3.5 text-gray-400 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="mt-3 pl-1 space-y-3">
                    <div>
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Inputs Used</div>
                      <div className="grid grid-cols-2 gap-1.5 text-xs text-gray-600">
                        <div>• Redemption amount: {formatINRFull(redeemAmount)}</div>
                        <div>• Portfolio: {scenario.funds.length} funds</div>
                        <div>• Stated reason: {displayReason}</div>
                        <div>• Goals: {scenario.goals.length} active</div>
                        <div>• Investment horizon: varies by goal</div>
                        <div>• Risk profile: {scenario.riskProfile}</div>
                        <div>• Fund allocation: {fund.allocation}% of MF</div>
                        <div>• Fund category: {fund.category}</div>
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Reasoning Chain</div>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs">
                        {['User intent', 'Portfolio change', 'Goal impact', 'Risk/diversification', 'Trade-offs'].map((item, i, arr) => (
                          <span key={item} className="flex items-center gap-1.5">
                            <span className="px-2 py-1 bg-finlit-50 text-finlit-700 rounded font-medium">{item}</span>
                            {i < arr.length - 1 && <ChevR className="w-3 h-3 text-gray-300" />}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </details>
              </div>
            </div>
          )}

          {/* STEP: CONFIRM */}
          {step === 'confirm' && (
            <div className="animate-fadeIn">
              <h2 className="text-xl font-bold text-gray-900 tracking-tight">Confirm your redemption?</h2>
              <p className="text-sm text-gray-500 mt-1.5">
                You're about to redeem {formatINRFull(redeemAmount)} from {fund.name}.
              </p>

              <div className="bg-gray-50 rounded-lg p-4 mt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Redemption amount</span>
                  <span className="text-sm font-semibold text-gray-900">{formatINRFull(redeemAmount)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Fund</span>
                  <span className="text-sm font-semibold text-gray-900">{fund.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Destination</span>
                  <span className="text-sm font-semibold text-gray-900">{displayDestination}</span>
                </div>
              </div>

              <div className="bg-finlit-50 border border-finlit-100 rounded-lg p-4 mt-4">
                <p className="text-sm text-gray-700 leading-relaxed">
                  FinLit has shown you how this decision affects your portfolio, goals and risk profile.
                </p>
                <p className="text-sm font-semibold text-gray-900 mt-2">
                  You're in control.
                </p>
              </div>

              <div className="flex gap-3 mt-5">
                <button
                  onClick={() => setStep('analysis')}
                  className="flex-1 py-3 bg-white border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 py-3 bg-white border border-gray-200 text-gray-700 text-sm font-semibold rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => { setConfirmed(true); setStep('confirmed'); }}
                  className="flex-1 py-3 bg-vault-700 text-white text-sm font-semibold rounded-lg hover:bg-vault-800 transition-colors"
                >
                  Confirm redemption
                </button>
              </div>
            </div>
          )}

          {/* STEP: CONFIRMED */}
          {step === 'confirmed' && (
            <div className="animate-fadeIn text-center py-8">
              <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                <Check className="w-7 h-7 text-green-500" strokeWidth={2.5} />
              </div>
              <h2 className="text-lg font-bold text-gray-900">Redemption request submitted</h2>
              <div className="mt-5 max-w-sm mx-auto bg-gray-50 rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Amount</span>
                  <span className="text-sm font-semibold text-gray-900">{formatINRFull(redeemAmount)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Fund</span>
                  <span className="text-sm font-semibold text-gray-900">{fund.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Status</span>
                  <span className="text-sm font-semibold text-green-600">Request submitted</span>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-4">
                Prototype demonstration — no real financial transaction has been executed.
              </p>
              <button
                onClick={onClose}
                className="mt-6 px-6 py-2.5 bg-vault-700 text-white text-sm font-semibold rounded-lg hover:bg-vault-800 transition-colors"
              >
                Back to Mutual Funds
              </button>
            </div>
          )}
        </div>

        {/* Footer — contextual action buttons */}
        {step === 'q1' && (
          <div className="px-6 py-4 border-t border-gray-100 flex justify-end shrink-0">
            <button
              onClick={handleQ1Next}
              disabled={!canProceedQ1}
              className="px-5 py-2.5 bg-finlit-500 text-white text-sm font-semibold rounded-lg hover:bg-finlit-600 transition-colors flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {(step === 'q2' || step === 'q3') && (
          <div className="px-6 py-4 border-t border-gray-100 flex justify-between shrink-0">
            <button
              onClick={handlePathBack}
              className="px-4 py-2.5 text-gray-500 text-sm font-medium hover:text-gray-700 transition-colors"
            >
              Back
            </button>
            <button
              onClick={handlePathNext}
              disabled={!canProceedPath}
              className="px-5 py-2.5 bg-finlit-500 text-white text-sm font-semibold rounded-lg hover:bg-finlit-600 transition-colors flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {step === 'analysis' && (
          <div className="px-6 py-4 border-t border-gray-100 flex justify-between shrink-0">
            <button
              onClick={handleAnalysisBack}
              className="px-4 py-2.5 text-gray-500 text-sm font-medium hover:text-gray-700 transition-colors flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>
            <button
              onClick={() => setStep('confirm')}
              className="px-5 py-2.5 bg-finlit-500 text-white text-sm font-semibold rounded-lg hover:bg-finlit-600 transition-colors flex items-center gap-1.5"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
