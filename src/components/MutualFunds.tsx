import { ChevronRight, TrendingUp, Lock } from 'lucide-react';
import type { Scenario, Fund } from '@/types';
import { formatINRFull, formatPnL } from '@/utils/format';
import { StatCard } from '@/components/ui';

interface MutualFundsProps {
  scenario: Scenario;
  onFundClick: (fund: Fund) => void;
}

export function MutualFunds({ scenario, onFundClick }: MutualFundsProps) {
  const tabs = ['Overview', 'Invested', 'SIPs', 'SWP', 'STP', 'Orders', 'Holdings'];
  const totalInvested = scenario.funds.reduce((sum, f) => sum + f.invested, 0);
  const totalValue = scenario.funds.reduce((sum, f) => sum + f.currentValue, 0);
  const totalPnL = totalValue - totalInvested;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Mutual Funds</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your mutual fund investments.</p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-gray-200 mb-6 overflow-x-auto">
        {tabs.map((tab, idx) => (
          <button
            key={tab}
            className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              idx === 0
                ? 'border-vault-600 text-vault-700'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Invested" value={formatINRFull(totalInvested)} />
        <StatCard label="Current Value" value={formatINRFull(totalValue)} />
        <StatCard
          label="Day P&L"
          value={formatPnL(scenario.dayPnL)}
          isPositive={scenario.dayPnL >= 0}
          change="0.05%"
        />
        <StatCard
          label="Total P&L"
          value={formatPnL(totalPnL)}
          isPositive={totalPnL >= 0}
          change={`${((totalPnL / totalInvested) * 100).toFixed(1)}%`}
        />
      </div>

      {/* Fund table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">Your Funds</h2>
          <span className="text-xs text-gray-400">{scenario.funds.length} funds</span>
        </div>

        {/* Table header */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-2.5 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wide">
          <div className="col-span-4">Fund Name</div>
          <div className="col-span-2 text-right">Invested</div>
          <div className="col-span-2 text-right">Current Value</div>
          <div className="col-span-2 text-right">P&L</div>
          <div className="col-span-2 text-right">Allocation</div>
        </div>

        {scenario.funds.map((fund) => {
          const pnl = fund.currentValue - fund.invested;
          const pnlPct = (pnl / fund.invested) * 100;
          const isRedeemFund = fund.id === scenario.redeemFundId;

          if (isRedeemFund) {
            return (
              <button
                key={fund.id}
                onClick={() => onFundClick(fund)}
                className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-5 py-4 border-b border-gray-50 last:border-b-0 transition-colors group hover:bg-vault-50/50 cursor-pointer"
              >
                <div className="col-span-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-vault-100">
                    <TrendingUp className="w-4 h-4 text-vault-600" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-gray-900 truncate group-hover:text-vault-700 transition-colors">
                      {fund.name}
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">{fund.category}</div>
                  </div>
                </div>
                <div className="col-span-2 md:text-right">
                  <div className="text-xs text-gray-400 md:hidden">Invested</div>
                  <div className="text-sm font-medium text-gray-700">{formatINRFull(fund.invested)}</div>
                </div>
                <div className="col-span-2 md:text-right">
                  <div className="text-xs text-gray-400 md:hidden">Current Value</div>
                  <div className="text-sm font-semibold text-gray-900">{formatINRFull(fund.currentValue)}</div>
                </div>
                <div className="col-span-2 md:text-right">
                  <div className="text-xs text-gray-400 md:hidden">P&L</div>
                  <div className={`text-sm font-semibold ${pnl >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {formatPnL(pnl)}
                    <span className="text-xs font-normal ml-1">({pnlPct.toFixed(1)}%)</span>
                  </div>
                </div>
                <div className="col-span-2 md:text-right flex items-center md:justify-end gap-1">
                  <span className="text-sm text-gray-600">{fund.allocation}%</span>
                  <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-vault-400 transition-colors" />
                </div>
              </button>
            );
          }

          return (
            <div
              key={fund.id}
              className="w-full grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-5 py-4 border-b border-gray-50 last:border-b-0 cursor-default"
            >
              <div className="col-span-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-gray-100">
                  <TrendingUp className="w-4 h-4 text-gray-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-gray-700 truncate">
                    {fund.name}
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5 flex items-center gap-1.5">
                    {fund.category}
                    <span className="inline-flex items-center gap-0.5 text-[10px] text-gray-300">
                      <Lock className="w-2.5 h-2.5" />
                      View only
                    </span>
                  </div>
                </div>
              </div>
              <div className="col-span-2 md:text-right">
                <div className="text-xs text-gray-400 md:hidden">Invested</div>
                <div className="text-sm font-medium text-gray-500">{formatINRFull(fund.invested)}</div>
              </div>
              <div className="col-span-2 md:text-right">
                <div className="text-xs text-gray-400 md:hidden">Current Value</div>
                <div className="text-sm font-semibold text-gray-600">{formatINRFull(fund.currentValue)}</div>
              </div>
              <div className="col-span-2 md:text-right">
                <div className="text-xs text-gray-400 md:hidden">P&L</div>
                <div className={`text-sm font-semibold ${pnl >= 0 ? 'text-green-600/70' : 'text-red-500/70'}`}>
                  {formatPnL(pnl)}
                  <span className="text-xs font-normal ml-1">({pnlPct.toFixed(1)}%)</span>
                </div>
              </div>
              <div className="col-span-2 md:text-right flex items-center md:justify-end gap-1">
                <span className="text-sm text-gray-400">{fund.allocation}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
