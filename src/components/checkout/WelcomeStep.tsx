import { Icon } from '../ui';

interface WelcomeStepProps {
  onStart: () => void;
}

export function WelcomeStep({ onStart }: WelcomeStepProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center py-4 sm:py-6 md:py-10 animate-fade-in relative z-10 px-4">
      {/* Floating Icon - Responsive sizing */}
      <div className="relative mb-6 sm:mb-8 md:mb-12 animate-float">
        <div className="absolute inset-0 bg-afos-blue opacity-5 blur-3xl rounded-full scale-150" />
        <div className="w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 lg:w-60 lg:h-60 bg-white rounded-3xl sm:rounded-4xl md:rounded-[2.5rem] flex items-center justify-center shadow-float border border-white z-10 relative rotate-3 transition-transform hover:rotate-0 duration-500">
          <span className="material-icons text-afos-blue" style={{ fontSize: 'clamp(4rem, 12vw, 8rem)' }}>shopping_cart</span>
        </div>
      </div>

      {/* Welcome Text - Responsive */}
      <div className="space-y-2 sm:space-y-3 md:space-y-4 max-w-lg mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 tracking-tight">Welcome to AFOS</h2>
        <p className="text-sm sm:text-base md:text-lg text-slate-500 font-light leading-relaxed">
          Fast, easy, and secure self-checkout for service members.
        </p>
      </div>

      {/* Start Button - Responsive */}
      <button
        onClick={onStart}
        className="mt-8 sm:mt-10 md:mt-12 lg:mt-16 group relative px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 bg-afos-blue text-white rounded-xl sm:rounded-2xl shadow-xl shadow-blue-900/20 overflow-hidden transition-all hover:scale-105 active:scale-95"
      >
        <div className="absolute inset-0 w-full h-full bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 relative z-10">
          <span className="text-base sm:text-lg md:text-xl font-semibold tracking-wide">Start Shopping</span>
          <Icon name="arrow_forward" className="group-hover:translate-x-1 transition-transform" />
        </div>
      </button>
    </div>
  );
}
