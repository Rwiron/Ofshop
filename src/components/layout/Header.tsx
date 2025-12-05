import { Icon } from '../ui';
import type { User, Branch } from '../../types';
import { CheckoutStep } from '../../types';
import afosLogo from '../../assets/logos/afos.png';

interface HeaderProps {
  step: number;
  selectedBranch: Branch | null;
  currentUser: User | null;
  onCancel: () => void;
}

export function Header({ step, selectedBranch, currentUser, onCancel }: HeaderProps) {
  return (
    <div className="flex justify-between items-center mb-4 sm:mb-6 md:mb-8 lg:mb-10 px-1 sm:px-2">
      {/* Logo - Responsive */}
      <div className="flex items-center gap-2 sm:gap-3 md:gap-4 lg:gap-5">
        <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center overflow-hidden shadow-lg shadow-blue-900/10">
          <img src={afosLogo} alt="AFOS Logo" className="w-full h-full object-contain" />
        </div>
        <div>
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-afos-blue tracking-tight">AFOS</h1>
          <div className="flex items-center gap-1 sm:gap-2">
            <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-afos-green" />
            <p className="text-[9px] sm:text-[10px] md:text-[11px] text-slate-400 font-semibold tracking-widest uppercase truncate max-w-[100px] sm:max-w-[150px] md:max-w-none">
              {selectedBranch ? selectedBranch.name : 'Armed Forces Shop'}
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Responsive */}
      {step === CheckoutStep.WELCOME ? (
        <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-2.5 bg-slate-50 rounded-full border border-slate-100">
          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-afos-green animate-pulse" />
          <span className="text-[10px] sm:text-xs text-slate-500 font-semibold tracking-wide hidden sm:inline">SYSTEM ONLINE</span>
          <span className="text-[10px] text-slate-500 font-semibold sm:hidden">ONLINE</span>
        </div>
      ) : (
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
          <button
            onClick={onCancel}
            className="px-2 sm:px-3 md:px-5 py-1.5 sm:py-2 md:py-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-1 sm:gap-2 transition-all"
          >
            <Icon name="close" className="text-base sm:text-lg" /> 
            <span className="hidden sm:inline">Cancel</span>
          </button>
          {currentUser && (
            <div className="flex items-center gap-2 sm:gap-3 bg-white pl-1 sm:pl-1.5 pr-2 sm:pr-3 md:pr-5 py-1 sm:py-1.5 rounded-full shadow-soft border border-slate-100">
              <div className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
                {currentUser.photoUrl ? (
                  <img src={currentUser.photoUrl} alt="User" className="w-full h-full object-cover" />
                ) : (
                  <Icon name="person" className="text-slate-400 text-xs sm:text-sm" />
                )}
              </div>
              <div className="hidden sm:flex flex-col leading-tight">
                <span className="text-[9px] sm:text-[10px] md:text-xs text-slate-400 font-medium uppercase tracking-wider">Logged in</span>
                <span className="text-xs sm:text-sm font-bold text-afos-blue truncate max-w-[80px] md:max-w-none">{currentUser.name}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
