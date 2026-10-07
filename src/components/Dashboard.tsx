import { TrendingUp, Wallet, Target, ArrowUpRight, Home, PiggyBank, GraduationCap, Shield } from 'lucide-react';
import type { Scenario } from '@/types';
import { formatINRFull, formatINR, formatPnL } from '@/utils/format';
import { StatCard, AllocationBar } from '@/components/ui';

interface DashboardProps {
  scenario: Scenario;
  onNavigateToMF: () => void;
}

const GOAL_ICONS: Record<string, typeof Home> = {
  home: Home,
  'piggy-bank': PiggyBank,
  'graduation-cap': GraduationCap,
  shield: Shield,
};

export function Dashboard({ scenario, onNavigateToMF }: DashboardProps) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{greeting}, {scenario.greetingName}</h1>
        <p className="text-sm text-gray-500 mt-1">Here's a summary of your portfolio today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Total Portfolio Value"
          value={formatINRFull(scenario.totalPortfolio)}
          icon={Wallet}
          isPositive
        />
        <StatCard
          label="Invested"
          value={formatINRFull(scenario.invested)}
          subtitle={`Across ${scenario.funds.length} mutual funds`}
        />
        <StatCard
          label="Today's P&L"
          value={formatPnL(scenario.dayPnL)}
          change="0.05%"
          isPositive={scenario.dayPnL >= 0}
          icon={scenario.dayPnL >= 0 ? TrendingUp : TrendingUp}
        />
        <StatCard
          label="Total P&L"
          value={formatPnL(scenario.totalPnL)}
          change={`${((scenario.totalPnL / scenario.invested) * 100).toFixed(1)}%`}
          isPositive={scenario.totalPnL >= 0}
          icon={ArrowUpRight}
        />
      </div>

      {/* Allocation + Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Portfolio allocation */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-900">Portfolio Allocation</h2>
            <button
              onClick={onNavigateToMF}
              className="text-sm font-medium text-vault-600 hover:text-vault-700 flex items-center gap-1"
            >
              View Mutual Funds
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <AllocationBar segments={scenario.allocation} />

          <div className="mt-6 pt-5 border-t border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Quick Summary</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {scenario.portfolioSummary.map((item) => (
                <div key={item.label} className="text-center py-2 bg-gray-50 rounded-lg">
                  <div className="text-lg font-bold text-gray-900">{item.value}</div>
                  <div className="text-xs text-gray-500">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Goals */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-4.5 h-4.5 text-vault-600" />
            <h2 className="text-base font-semibold text-gray-900">Financial Goals</h2>
          </div>
          <div className="space-y-3">
            {scenario.goals.map((goal) => {
              const Icon = GOAL_ICONS[goal.icon] || Target;
              return (
                <div key={goal.id} className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 hover:border-vault-200 hover:bg-vault-50/30 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-vault-50 flex items-center justify-center shrink-0">
                    <Icon className="w-4.5 h-4.5 text-vault-600" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-gray-900">{goal.name}</div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {goal.target !== goal.horizon ? `Target ${goal.target} · ` : ''}{goal.horizon}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="text-xs text-gray-400">Risk Profile</div>
            <div className="text-sm font-semibold text-gray-700 mt-0.5">{scenario.riskProfile}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
