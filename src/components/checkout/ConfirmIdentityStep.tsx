import { Icon } from '../ui';
import type { User, Branch } from '../../types';

interface ConfirmIdentityStepProps {
  user: User;
  branch?: Branch | null;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmIdentityStep({ user, branch, onConfirm, onCancel }: ConfirmIdentityStepProps) {
  return (
    <div className="flex flex-col h-full items-center justify-center animate-fade-in pt-4 sm:pt-8 overflow-y-auto">
      {/* Welcome Message */}
      <div className="text-center mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-800">
          Welcome to <span className="text-afos-blue">{branch?.name || 'AFOS'}</span>
        </h2>
        <p className="text-slate-400 text-sm mt-1">Please confirm your identity to continue</p>
      </div>

      <div className="bg-white p-6 sm:p-8 md:p-10 rounded-3xl shadow-card w-full max-w-md text-center space-y-6 sm:space-y-8 border border-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-linear-to-b from-blue-50 to-transparent opacity-50 pointer-events-none" />

        {/* User Photo */}
        <div className="relative mx-auto w-36 h-36 mt-4">
          <div className="absolute inset-0 bg-afos-blue rounded-full opacity-10 animate-ping" />
          <img
            src={user.photoUrl}
            alt={user.name}
            className="w-full h-full rounded-full object-cover border-4 border-white shadow-xl relative z-10"
          />
          <div className="absolute bottom-2 right-2 bg-afos-green text-white w-8 h-8 flex items-center justify-center rounded-full border-2 border-white z-20 shadow-md">
            <Icon name="check" className="text-sm" />
          </div>
        </div>

        {/* User Info */}
        <div>
          <h3 className="text-2xl font-bold text-slate-800 tracking-tight">{user.name}</h3>
          <div className="inline-block mt-2 px-3 py-1 bg-slate-100 rounded-lg">
            <p className="text-slate-500 font-semibold text-sm uppercase tracking-wider">{user.rank}</p>
          </div>
          <p className="text-slate-400 text-sm mt-3 font-mono">{user.serviceNumber}</p>
        </div>

        {/* Quota Balance */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex justify-between items-center">
          <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Quota Balance</p>
          <p className="text-xl font-bold text-afos-blue">{user.quotaRemaining.toLocaleString()} Rwf</p>
        </div>

        {/* Actions */}
        <div className="flex gap-4 pt-4">
          <button
            onClick={onCancel}
            className="flex-1 py-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold rounded-2xl transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-4 bg-afos-blue hover:bg-afos-dark-blue text-white font-bold rounded-2xl shadow-lg shadow-blue-900/20 transition-colors"
          >
            Start Scan
          </button>
        </div>
      </div>
    </div>
  );
}
