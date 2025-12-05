import type { ReactNode } from 'react';

interface KioskContainerProps {
  children: ReactNode;
}

export function KioskContainer({ children }: KioskContainerProps) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-0 sm:p-2 md:p-4 lg:p-6 xl:p-10 font-sans">
      {/* 
        Responsive for POS screens:
        - 5.5" handheld: full screen, no rounded corners
        - 10-15": contained with smaller padding
        - 15-22": standard kiosk view
        - 22-32": larger container with more padding
      */}
      <div className="w-full h-screen sm:h-[98vh] md:h-[95vh] lg:h-[92vh] xl:h-[90vh] 
        sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl 
        bg-white rounded-none sm:rounded-2xl md:rounded-3xl lg:rounded-[3rem] 
        shadow-none sm:shadow-2xl overflow-hidden flex flex-col relative 
        border-0 sm:border-4 border-white sm:ring-1 ring-slate-900/5">
        <div className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 overflow-hidden relative flex flex-col z-10">
          {children}
        </div>
      </div>
    </div>
  );
}
