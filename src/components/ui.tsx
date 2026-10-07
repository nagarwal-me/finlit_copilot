import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, ArrowRight } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  isPositive?: boolean;
  icon?: typeof TrendingUp;
  subtitle?: string;
}

export function StatCard({ label, value, change, isPositive = true, icon: Icon, subtitle }: StatCardProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-gray-500 font-medium">{label}</div>
          <div className="text-2xl font-bold text-gray-900 mt-1.5 tracking-tight">{value}</div>
          {subtitle && <div className="text-xs text-gray-400 mt-1">{subtitle}</div>}
        </div>
        {Icon && (
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${isPositive ? 'bg-green-50' : 'bg-red-50'}`}>
            <Icon className={`w-4.5 h-4.5 ${isPositive ? 'text-green-600' : 'text-red-500'}`} />
          </div>
        )}
      </div>
      {change && (
        <div className={`flex items-center gap-1 mt-3 text-sm font-medium ${isPositive ? 'text-green-600' : 'text-red-500'}`}>
          {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          {change}
        </div>
      )}
    </div>
  );
}

interface AllocationBarProps {
  segments: { label: string; pct: number; color: string }[];
}

export function AllocationBar({ segments }: AllocationBarProps) {
  return (
    <div>
      <div className="flex h-6 rounded-lg overflow-hidden gap-0.5">
        {segments.map((seg) => (
          <div
            key={seg.label}
            style={{ width: `${seg.pct}%`, backgroundColor: seg.color }}
            className="transition-all"
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: seg.color }} />
            <span className="text-xs text-gray-600 font-medium">{seg.label}</span>
            <span className="text-xs text-gray-400">{seg.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface PieChartProps {
  segments: { label: string; pct: number; color: string }[];
  size?: number;
}

export function PieChart({ segments, size = 180 }: PieChartProps) {
  const radius = size / 2 - 2;
  const cx = size / 2;
  const cy = size / 2;
  const innerRadius = radius * 0.55;

  let cumulativeAngle = -90;

  const arcs = segments.map((seg) => {
    const angle = (seg.pct / 100) * 360;
    const startAngle = cumulativeAngle;
    const endAngle = cumulativeAngle + angle;
    cumulativeAngle = endAngle;

    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const x1 = cx + radius * Math.cos(startRad);
    const y1 = cy + radius * Math.sin(startRad);
    const x2 = cx + radius * Math.cos(endRad);
    const y2 = cy + radius * Math.sin(endRad);

    const xi1 = cx + innerRadius * Math.cos(startRad);
    const yi1 = cy + innerRadius * Math.sin(startRad);
    const xi2 = cx + innerRadius * Math.cos(endRad);
    const yi2 = cy + innerRadius * Math.sin(endRad);

    const largeArc = angle > 180 ? 1 : 0;

    const path = [
      `M ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
      `L ${xi2} ${yi2}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${xi1} ${yi1}`,
      'Z',
    ].join(' ');

    return { path, color: seg.color, label: seg.label, pct: seg.pct };
  });

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {arcs.map((arc) => (
          <path
            key={arc.label}
            d={arc.path}
            fill={arc.color}
            stroke="white"
            strokeWidth="1.5"
          />
        ))}
      </svg>
      <div className="flex flex-col gap-1 mt-3 w-full">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center gap-1.5 text-xs">
            <div className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: seg.color }} />
            <span className="text-gray-600 font-medium">{seg.label}</span>
            <span className="text-gray-400 ml-auto">{seg.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface NumericCompareProps {
  items: { label: string; before: string | number; after: string | number; unit?: string }[];
  diversification: { before: string; after: string };
}

export function NumericCompare({ items, diversification }: NumericCompareProps) {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <div className="grid grid-cols-3 gap-2 px-4 py-2.5 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wide">
        <div>Metric</div>
        <div className="text-center">Before</div>
        <div className="text-center">After</div>
      </div>
      {items.map((item, i) => (
        <div key={i} className="grid grid-cols-3 gap-2 px-4 py-2.5 border-b border-gray-50 last:border-b-0 items-center">
          <div className="text-sm font-medium text-gray-700">{item.label}</div>
          <div className="text-center text-sm text-gray-600">{item.before}{item.unit || ''}</div>
          <div className="text-center text-sm font-semibold text-gray-900">{item.after}{item.unit || ''}</div>
        </div>
      ))}
      <div className="grid grid-cols-3 gap-2 px-4 py-2.5 items-center bg-gray-50/50">
        <div className="text-sm font-medium text-gray-700">Diversification</div>
        <div className="text-center text-xs text-gray-500">{diversification.before}</div>
        <div className="text-center text-xs text-gray-500 flex items-center justify-center gap-1">
          <ArrowRight className="w-3 h-3 text-gray-400" />
          {diversification.after}
        </div>
      </div>
    </div>
  );
}
