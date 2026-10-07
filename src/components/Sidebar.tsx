import { LayoutDashboard, TrendingUp, PieChart, Wallet, Target, FileBarChart, User, Settings, Landmark, Coins, BarChart3, Gem } from 'lucide-react';
import type { Screen } from '@/types';

interface SidebarProps {
  active: Screen;
  onNavigate: (screen: Screen) => void;
  investorName: string;
}

const NAV_ITEMS: { id: Screen; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'mutual-funds', label: 'Mutual Funds', icon: PieChart },
  { id: 'other', label: 'Stocks', icon: TrendingUp },
  { id: 'other', label: 'ETFs', icon: BarChart3 },
  { id: 'other', label: 'Gold', icon: Gem },
  { id: 'other', label: 'Fixed Income', icon: Landmark },
  { id: 'other', label: 'Portfolio', icon: Wallet },
  { id: 'other', label: 'Goals', icon: Target },
  { id: 'other', label: 'Reports', icon: FileBarChart },
  { id: 'other', label: 'Profile', icon: User },
  { id: 'other', label: 'Settings', icon: Settings },
];

export function Sidebar({ active, onNavigate, investorName }: SidebarProps) {
  return (
    <aside className="w-60 shrink-0 bg-white border-r border-gray-200 flex flex-col h-screen sticky top-0">
      <div className="px-5 py-5 border-b border-gray-200 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-vault-700 flex items-center justify-center">
          <Landmark className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
        </div>
        <div>
          <div className="text-base font-bold text-gray-900 tracking-tight">VAULT</div>
          <div className="text-[10px] text-gray-400 font-medium tracking-wide uppercase">Brokerage Platform</div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {NAV_ITEMS.map((item, idx) => {
          const isActive = active === item.id && item.id !== 'other';
          const isClickable = item.id !== 'other' || item.label === 'Stocks' || item.label === 'ETFs';
          return (
            <button
              key={`${item.label}-${idx}`}
              onClick={() => isClickable && onNavigate(item.id)}
              disabled={!isClickable}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium mb-0.5 transition-colors ${
                isActive
                  ? 'bg-vault-50 text-vault-700'
                  : isClickable
                    ? 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    : 'text-gray-400 cursor-not-allowed'
              }`}
            >
              <item.icon className="w-4.5 h-4.5" strokeWidth={2} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="px-4 py-3 border-t border-gray-200">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-vault-100 flex items-center justify-center text-xs font-semibold text-vault-700">
            {investorName.split(' ').map((n) => n[0]).join('').slice(0, 2)}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-gray-900 truncate">{investorName}</div>
            <div className="text-[11px] text-gray-400 truncate">Investor · Self-directed</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
