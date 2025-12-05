import { Icon } from '../ui';

interface VirtualKeypadProps {
  onKeyPress: (key: string) => void;
  onDelete: () => void;
  onClear?: () => void;
}

export function VirtualKeypad({ onKeyPress, onDelete, onClear }: VirtualKeypadProps) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 max-w-xs sm:max-w-sm mx-auto p-1 sm:p-2">
      {keys.map((key) => (
        <button
          key={key}
          onClick={() => onKeyPress(key)}
          className="h-12 sm:h-14 md:h-16 w-full text-xl sm:text-2xl font-medium bg-white hover:bg-slate-50 active:bg-afos-blue active:text-white text-slate-700 rounded-xl sm:rounded-2xl shadow-soft border border-slate-100 transition-all transform active:scale-95 flex items-center justify-center"
        >
          {key}
        </button>
      ))}
      <button
        onClick={onClear}
        className="h-12 sm:h-14 md:h-16 w-full text-xs sm:text-sm font-semibold tracking-wide uppercase bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600 rounded-xl sm:rounded-2xl transition-colors"
      >
        Clear
      </button>
      <button
        onClick={() => onKeyPress('0')}
        className="h-12 sm:h-14 md:h-16 w-full text-xl sm:text-2xl font-medium bg-white hover:bg-slate-50 active:bg-afos-blue active:text-white text-slate-700 rounded-xl sm:rounded-2xl shadow-soft border border-slate-100 transition-all transform active:scale-95 flex items-center justify-center"
      >
        0
      </button>
      <button
        onClick={onDelete}
        className="h-12 sm:h-14 md:h-16 w-full flex items-center justify-center bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-500 active:bg-red-500 active:text-white rounded-xl sm:rounded-2xl transition-colors"
      >
        <Icon name="backspace" className="text-xl sm:text-2xl" />
      </button>
    </div>
  );
}
