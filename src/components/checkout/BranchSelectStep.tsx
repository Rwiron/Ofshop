import { Icon } from '../ui';
import { BRANCHES } from '../../constants';
import type { Branch } from '../../types';

interface BranchSelectStepProps {
  onSelect: (branch: Branch) => void;
  onBack: () => void;
}

export function BranchSelectStep({ onSelect, onBack }: BranchSelectStepProps) {
  return (
    <div className="flex flex-col h-full animate-fade-in pt-4 max-w-5xl mx-auto w-full">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Select Branch</h2>
        <p className="text-slate-500">Choose your current location to proceed</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {BRANCHES.map((branch) => (
          <button
            key={branch.id}
            onClick={() => onSelect(branch)}
            className="bg-white p-6 rounded-3xl border border-slate-100 hover:border-afos-blue/30 hover:shadow-float transition-all group flex flex-col items-center text-center gap-4"
          >
            <div className="w-16 h-16 rounded-2xl bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-afos-blue flex items-center justify-center transition-colors duration-300">
              <Icon name={branch.icon} className="text-3xl" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800 group-hover:text-afos-blue transition-colors">
                {branch.name}
              </h3>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wide mt-1">
                {branch.type}
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-auto flex justify-center pb-8">
        <button
          onClick={onBack}
          className="text-slate-400 hover:text-slate-600 font-medium flex items-center gap-2 transition-colors"
        >
          <Icon name="arrow_back" /> Back to Home
        </button>
      </div>
    </div>
  );
}
