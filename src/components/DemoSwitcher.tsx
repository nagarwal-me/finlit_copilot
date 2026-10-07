import { useState, useRef, useEffect } from 'react';
import { ChevronDown, FlaskConical } from 'lucide-react';
import type { Scenario } from '@/types';

interface DemoSwitcherProps {
  scenarios: Scenario[];
  currentId: string;
  onSelect: (id: string) => void;
}

export function DemoSwitcher({ scenarios, currentId, onSelect }: DemoSwitcherProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = scenarios.find((s) => s.id === currentId);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-amber-300 bg-amber-50 text-amber-800 text-xs font-semibold hover:bg-amber-100 transition-colors"
      >
        <FlaskConical className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">DEMO ONLY ·</span> Scenario
        <span className="text-amber-900">{current?.label}</span>
        <ChevronDown className="w-3.5 h-3.5" />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50 py-1 animate-modalIn">
          <div className="px-3 py-2 border-b border-gray-100">
            <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
              Demo Scenario Switcher
            </div>
            <div className="text-[11px] text-gray-400 mt-0.5">
              For judges — not a VAULT feature
            </div>
          </div>
          {scenarios.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                onSelect(s.id);
                setOpen(false);
              }}
              className={`w-full text-left px-3 py-2.5 hover:bg-gray-50 transition-colors flex items-center justify-between ${
                s.id === currentId ? 'bg-amber-50' : ''
              }`}
            >
              <div>
                <div className="text-sm font-medium text-gray-800">{s.label}</div>
                <div className="text-[11px] text-gray-400">{s.investorName} · Redeem {s.redeemAmountLabel}</div>
              </div>
              {s.id === currentId && (
                <div className="w-2 h-2 rounded-full bg-amber-400" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
