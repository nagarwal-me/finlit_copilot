import { Search, Bell, ChevronDown } from 'lucide-react';
import { DemoSwitcher } from './DemoSwitcher';
import type { Scenario } from '@/types';

interface TopBarProps {
  scenarios: Scenario[];
  currentScenarioId: string;
  onScenarioSelect: (id: string) => void;
  investorName: string;
}

export function TopBar({ scenarios, currentScenarioId, onScenarioSelect, investorName }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search investments, funds, stocks…"
            className="w-64 pl-9 pr-3 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-vault-200 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <DemoSwitcher
          scenarios={scenarios}
          currentId={currentScenarioId}
          onSelect={onScenarioSelect}
        />
        <button className="relative p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
          <Bell className="w-5 h-5 text-gray-500" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-400 rounded-full" />
        </button>
        <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
          <div className="w-8 h-8 rounded-full bg-vault-100 flex items-center justify-center text-xs font-semibold text-vault-700">
            {investorName.split(' ').map((n) => n[0]).join('').slice(0, 2)}
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </header>
  );
}
