import { VirtualKeypad } from './VirtualKeypad';
import type { IdentifyMethod } from '../../types';

interface IdentifyStepProps {
  method: IdentifyMethod;
  input: string;
  onMethodChange: (method: IdentifyMethod) => void;
  onKeyPress: (key: string) => void;
  onDelete: () => void;
  onClear: () => void;
  onSubmit: () => void;
  onBack: () => void;
}

export function IdentifyStep({
  method,
  input,
  onMethodChange,
  onKeyPress,
  onDelete,
  onClear,
  onSubmit,
  onBack,
}: IdentifyStepProps) {
  const isValid = method === 'ID' ? input.length === 16 : input.length >= 4;

  return (
    <div className="flex flex-col h-full animate-fade-in max-w-lg mx-auto w-full overflow-y-auto">
      <div className="flex-1 flex flex-col py-4 px-2">
        <div className="text-center mb-4 sm:mb-6 md:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-1 sm:mb-2">Identification</h2>
          <p className="text-slate-400 font-medium text-sm sm:text-base">Select your method</p>
        </div>

        {/* Toggle Tabs */}
        <div className="flex p-1 bg-slate-100 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 md:mb-8">
          <button
            onClick={() => onMethodChange('SERVICE')}
            className={`flex-1 py-2 sm:py-3 text-xs sm:text-sm font-bold rounded-lg sm:rounded-xl transition-all ${
              method === 'SERVICE'
                ? 'bg-white text-afos-blue shadow-sm'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Service Number
          </button>
          <button
            onClick={() => onMethodChange('ID')}
            className={`flex-1 py-2 sm:py-3 text-xs sm:text-sm font-bold rounded-lg sm:rounded-xl transition-all ${
              method === 'ID'
                ? 'bg-white text-afos-blue shadow-sm'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            National ID
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center space-y-4 sm:space-y-6 md:space-y-8">
          {/* Input Display */}
          <div className="w-full">
            {method === 'SERVICE' ? (
              <div className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl sm:rounded-2xl h-14 sm:h-16 md:h-20 flex items-center justify-center relative overflow-hidden focus-within:border-afos-blue focus-within:bg-white transition-all">
                <span className="text-2xl sm:text-3xl font-mono font-bold text-afos-blue tracking-widest">
                  {input || (
                    <span className="text-slate-300 text-sm sm:text-lg tracking-normal font-sans">
                      Enter 4-6 digits
                    </span>
                  )}
                </span>
              </div>
            ) : (
              <div className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl sm:rounded-2xl h-14 sm:h-16 md:h-20 flex items-center justify-center relative overflow-hidden focus-within:border-afos-blue focus-within:bg-white transition-all px-4">
                <span
                  className={`font-mono font-bold text-afos-blue tracking-widest ${
                    input.length > 12 ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
                  }`}
                >
                  {input || (
                    <span className="text-slate-300 text-sm sm:text-lg tracking-normal font-sans">
                      Enter 16 digits
                    </span>
                  )}
                </span>
                <span className="absolute bottom-1 sm:bottom-2 right-3 sm:right-4 text-[9px] sm:text-[10px] font-bold text-slate-300">
                  {input.length}/16
                </span>
              </div>
            )}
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
              disabled={!isValid}
              className="flex-2 py-3 sm:py-4 bg-afos-blue disabled:opacity-50 disabled:bg-slate-200 disabled:text-slate-400 hover:bg-afos-dark-blue text-white text-base sm:text-lg font-bold rounded-xl sm:rounded-2xl shadow-lg shadow-blue-900/10 transition-all active:scale-95"
            >
              Verify ID
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
