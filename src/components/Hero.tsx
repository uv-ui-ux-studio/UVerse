import React from 'react';
import { Button } from '@/components/ui/button';

export const Hero: React.FC = () => {
  return (
    <section className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-32 pb-40 py-[90px] min-h-[80vh]">
      <div className="liquid-glass rounded-[2.5rem] p-8 sm:p-14 md:p-16 flex flex-col items-center max-w-5xl shadow-2xl border border-white/10 backdrop-blur-md">
        <h1 
          className="text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] max-w-7xl font-normal text-white drop-shadow-lg animate-fade-rise"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Where <em className="not-italic text-white/90">dreams</em> rise <em className="not-italic text-white/90">through the silence.</em>
        </h1>
        
        <p className="text-white/80 text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay font-medium drop-shadow-md">
          We're designing tools for deep thinkers, bold creators, and quiet rebels. 
          Amid the chaos, we build digital spaces for sharp focus and inspired work.
        </p>
        
        <Button 
          variant="ghost"
          className="liquid-glass rounded-full px-14 py-8 text-base font-semibold text-white mt-12 hover:scale-[1.03] hover:text-white cursor-pointer transition-all animate-fade-rise-delay-2 h-auto border border-white/20 shadow-xl"
        >
          Begin Journey
        </Button>
      </div>
    </section>
  );
};
