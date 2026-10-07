import { useState } from 'react';
import { ArrowLeft, TrendingUp, Info, Clock, Percent } from 'lucide-react';
import type { Scenario, Fund } from '@/types';
import { formatINRFull, formatPnL, formatNAV, formatUnits } from '@/utils/format';
import { StatCard } from '@/components/ui';

interface FundDetailProps {
  fund: Fund;
  scenario: Scenario;
  onBack: () => void;
  onRedeem: (amount: number) => void;
}

// Generate a simple performance chart from the fund's current value
function generateChartData(fund: Fund): number[] {
  const base = fund.invested;
  const current = fund.currentValue;
  const points: number[] = [];
  for (let i = 0; i < 12; i++) {
    const progress = i / 11;
    const trend = base + (current - base) * progress;
    const noise = Math.sin(i * 1.3) * (current - base) * 0.08;
    points.push(trend + noise);
  }
  points[points.length - 1] = current;
  return points;
}

function MiniChart({ data }: { data: number[] }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 600;
  const height = 180;
  const stepX = width / (data.length - 1);

  const points = data.map((d, i) => {
    const x = i * stepX;
    const y = height - ((d - min) / range) * (height - 20) - 10;
    return `${x},${y}`;
  });

  const areaPoints = `0,${height} ${points.join(' ')} ${width},${height}`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4878bc" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#4878bc" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill="url(#chartGrad)" />
      <polyline
        points={points.join(' ')}
        fill="none"
        stroke="#345ea0"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FundDetail({ fund, scenario, onBack, onRedeem }: FundDetailProps) {
  const [redeemAmount, setRedeemAmount] = useState(scenario.redeemAmount);
  const pnl = fund.currentValue - fund.invested;
  const pnlPct = (pnl / fund.invested) * 100;
  const remaining = fund.currentValue - redeemAmount;
  const chartData = generateChartData(fund);

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Back */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-700 mb-4 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Mutual Funds
      </button>

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-vault-100 flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5 text-vault-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{fund.name}</h1>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-sm text-gray-500">{fund.category}</span>
              <span className="text-xs text-gray-300">•</span>
              <span className="text-xs text-gray-400">Direct · Growth</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Current Value" value={formatINRFull(fund.currentValue)} />
        <StatCard label="Invested" value={formatINRFull(fund.invested)} />
        <StatCard
          label="Total P&L"
          value={formatPnL(pnl)}
          isPositive={pnl >= 0}
          change={`${pnlPct.toFixed(1)}%`}
        />
        <StatCard label="Units" value={formatUnits(fund.units)} subtitle={`NAV: ${formatNAV(fund.nav)}`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Performance chart */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-900">Performance</h2>
            <span className="text-xs text-gray-400">Last 12 months · Illustrative</span>
          </div>
          <MiniChart data={chartData} />
          <div className="flex justify-between mt-2">
            {months.map((m) => (
              <span key={m} className="text-[10px] text-gray-400">{m}</span>
            ))}
          </div>

          {/* Fund info */}
          <div className="mt-5 pt-5 border-t border-gray-100 grid grid-cols-3 gap-4">
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
              <div>
                <div className="text-xs text-gray-400">Redemption Time</div>
                <div className="text-sm font-medium text-gray-700 mt-0.5">{fund.redemptionDays}</div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Percent className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
              <div>
                <div className="text-xs text-gray-400">Exit Load</div>
                <div className="text-sm font-medium text-gray-700 mt-0.5">{fund.exitLoad}</div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
              <div>
                <div className="text-xs text-gray-400">Current NAV</div>
                <div className="text-sm font-medium text-gray-700 mt-0.5">{formatNAV(fund.nav)}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Redemption panel */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-1">Redeem</h2>
          <p className="text-xs text-gray-400 mb-4">Withdraw from this mutual fund</p>

          <label className="block text-sm font-medium text-gray-700 mb-2">
            How much do you want to redeem?
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₹</span>
            <input
              type="number"
              value={redeemAmount}
              onChange={(e) => {
                const val = Math.max(0, Math.min(fund.currentValue, Number(e.target.value) || 0));
                setRedeemAmount(val);
              }}
              className="w-full pl-8 pr-3 py-2.5 text-lg font-semibold text-gray-900 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-vault-200 focus:border-transparent"
            />
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Available</span>
              <span className="font-medium text-gray-700">{formatINRFull(fund.currentValue)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Remaining after redemption</span>
              <span className="font-semibold text-gray-900">{formatINRFull(remaining)}</span>
            </div>
          </div>

          {/* Quick amounts */}
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setRedeemAmount(Math.round(fund.currentValue * 0.25))}
              className="flex-1 py-1.5 text-xs font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-md hover:bg-gray-100 transition-colors"
            >
              25%
            </button>
            <button
              onClick={() => setRedeemAmount(Math.round(fund.currentValue * 0.5))}
              className="flex-1 py-1.5 text-xs font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-md hover:bg-gray-100 transition-colors"
            >
              50%
            </button>
            <button
              onClick={() => setRedeemAmount(fund.currentValue)}
              className="flex-1 py-1.5 text-xs font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-md hover:bg-gray-100 transition-colors"
            >
              100%
            </button>
          </div>

          <button
            onClick={() => onRedeem(redeemAmount)}
            disabled={redeemAmount <= 0}
            className="w-full mt-5 py-3 bg-vault-700 text-white text-sm font-semibold rounded-lg hover:bg-vault-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Redeem {formatINRFull(redeemAmount)}
          </button>
          <p className="text-[10px] text-gray-400 text-center mt-2">
            Clicking redeem will open FinLit analysis before confirmation.
          </p>
        </div>
      </div>
    </div>
  );
}
