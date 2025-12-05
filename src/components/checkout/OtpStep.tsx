import { Icon } from '../ui';
import { VirtualKeypad } from './VirtualKeypad';

interface OtpStepProps {
  otp: string;
  onKeyPress: (key: string) => void;
  onDelete: () => void;
  onClear: () => void;
  onSubmit: () => void;
  onBack: () => void;
}

export function OtpStep({ otp, onKeyPress, onDelete, onClear, onSubmit, onBack }: OtpStepProps) {
  return (
    <div className="flex flex-col h-full animate-fade-in max-w-lg mx-auto w-full overflow-y-auto">
      <div className="flex-1 flex flex-col py-4 sm:py-6 md:py-8 px-2">
        <div className="text-center mb-6 sm:mb-8 md:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2 sm:mb-3">Security Check</h2>
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-50 rounded-full text-afos-blue text-xs sm:text-sm font-medium">
            <Icon name="sms" className="text-sm sm:text-base" />
            <span>Code sent to linked mobile</span>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center space-y-6 sm:space-y-8 md:space-y-10">
          {/* OTP Display */}
          <div className="flex justify-center gap-3 sm:gap-4 md:gap-6">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-12 h-14 sm:w-14 sm:h-18 md:w-16 md:h-20 rounded-xl sm:rounded-2xl border-2 flex items-center justify-center text-2xl sm:text-3xl md:text-4xl font-bold transition-all ${
                  otp[i]
                    ? 'border-afos-blue bg-white text-afos-blue shadow-lg shadow-blue-900/5 scale-105'
                    : 'border-slate-100 bg-slate-50 text-slate-300'
                }`}
              >
                {otp[i] || ''}
              </div>
            ))}
          </div>

          <VirtualKeypad onKeyPress={onKeyPress} onDelete={onDelete} onClear={onClear} />

          <div className="flex gap-3 sm:gap-4 w-full max-w-sm pb-4">
            <button
              onClick={onBack}
              className="flex-1 py-3 sm:py-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold rounded-xl sm:rounded-2xl transition-all active:scale-95 text-sm sm:text-base"
            >
              Back
            </button>
            <button
              onClick={onSubmit}
              disabled={otp.length < 4}
              className="flex-2 py-3 sm:py-4 bg-afos-green disabled:opacity-50 disabled:cursor-not-allowed hover:bg-emerald-600 text-white font-bold rounded-xl sm:rounded-2xl shadow-lg shadow-green-900/10 transition-all active:scale-95 text-sm sm:text-base"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
