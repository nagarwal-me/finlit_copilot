import { useState } from 'react';
import { Construction } from 'lucide-react';
import { SCENARIOS, DEFAULT_SCENARIO_ID } from '@/types';
import type { Scenario, Screen, Fund } from '@/types';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { Dashboard } from '@/components/Dashboard';
import { MutualFunds } from '@/components/MutualFunds';
import { FundDetail } from '@/components/FundDetail';
import { FinLitModal } from '@/components/FinLitModal';

function App() {
  const [scenarioId, setScenarioId] = useState(DEFAULT_SCENARIO_ID);
  const [screen, setScreen] = useState<Screen>('dashboard');
  const [selectedFund, setSelectedFund] = useState<Fund | null>(null);
  const [finLitOpen, setFinLitOpen] = useState(false);
  const [redeemAmount, setRedeemAmount] = useState(0);

  const scenario: Scenario = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0];

  const handleScenarioChange = (id: string) => {
    setScenarioId(id);
    setScreen('dashboard');
    setSelectedFund(null);
    setFinLitOpen(false);
  };

  const handleNavigate = (target: Screen) => {
    if (target === 'other') return;
    setScreen(target);
    setSelectedFund(null);
  };

  const handleFundClick = (fund: Fund) => {
    setSelectedFund(fund);
    setScreen('fund-detail');
  };

  const handleRedeem = (amount: number) => {
    setRedeemAmount(amount);
    setFinLitOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar active={screen} onNavigate={handleNavigate} investorName={scenario.investorName} />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          scenarios={SCENARIOS}
          currentScenarioId={scenarioId}
          onScenarioSelect={handleScenarioChange}
          investorName={scenario.investorName}
        />

        <main className="flex-1 overflow-y-auto">
          {screen === 'dashboard' && (
            <Dashboard scenario={scenario} onNavigateToMF={() => setScreen('mutual-funds')} />
          )}

          {screen === 'mutual-funds' && (
            <MutualFunds scenario={scenario} onFundClick={handleFundClick} />
          )}

          {screen === 'fund-detail' && selectedFund && (
            <FundDetail
              fund={selectedFund}
              scenario={scenario}
              onBack={() => setScreen('mutual-funds')}
              onRedeem={handleRedeem}
            />
          )}

          {screen === 'other' && (
            <div className="p-6 max-w-6xl mx-auto">
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-14 h-14 rounded-xl bg-gray-100 flex items-center justify-center mb-4">
                  <Construction className="w-6 h-6 text-gray-400" />
                </div>
                <h2 className="text-lg font-semibold text-gray-700">This section is part of the VAULT prototype shell</h2>
                <p className="text-sm text-gray-400 mt-1 max-w-md">
                  This demo focuses on the Dashboard → Mutual Funds → Fund Detail → FinLit redemption flow.
                  Use the sidebar to navigate to Mutual Funds to explore the FinLit intervention.
                </p>
                <button
                  onClick={() => setScreen('mutual-funds')}
                  className="mt-5 px-4 py-2 bg-vault-700 text-white text-sm font-semibold rounded-lg hover:bg-vault-800 transition-colors"
                >
                  Go to Mutual Funds
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {finLitOpen && (
        <FinLitModal
          scenario={scenario}
          redeemAmount={redeemAmount}
          onClose={() => setFinLitOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
