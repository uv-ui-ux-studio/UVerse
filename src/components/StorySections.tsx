import React from 'react';

export function StorySections() {
  return (
    <div className="absolute top-0 left-0 w-full h-[500vh] pointer-events-none z-20">
      
      {/* 1. Hero Concept - Left Bottom */}
      <div 
        className="absolute top-[60vh] left-[5%] sm:left-[8%] max-w-lg pointer-events-auto liquid-glass liquid-glass-noise rounded-[2rem] p-8 shadow-2xl border border-white/10 backdrop-blur-2xl transform scale-105 bg-black/40"
      >
        <h2 className="text-4xl sm:text-6xl text-white drop-shadow-md font-normal mb-4" style={{ fontFamily: "'Instrument Serif', serif" }}>
          Don’t scroll.<br/>Experience.
        </h2>
        <p className="text-white drop-shadow-sm text-sm font-bold">
          Start moving ↓
        </p>
      </div>

      {/* 2. Interaction Reveal - Right Aligned */}
      <div 
        className="absolute top-[140vh] right-[5%] sm:right-[15%] max-w-sm pointer-events-auto liquid-glass liquid-glass-noise rounded-3xl p-8 shadow-2xl border border-white/10 backdrop-blur-2xl transform scale-95 bg-black/40"
      >
        <h2 className="text-3xl sm:text-4xl text-white drop-shadow-md font-normal mb-3" style={{ fontFamily: "'Instrument Serif', serif" }}>
          You move.<br/>It responds.
        </h2>
        <p className="text-white drop-shadow-sm text-base font-bold">
          Every frame follows you.
        </p>
      </div>

      {/* 3. Concept - Left Aligned */}
      <div 
        className="absolute top-[240vh] left-[5%] sm:left-[12%] max-w-md pointer-events-auto liquid-glass liquid-glass-noise rounded-[2rem] p-10 shadow-2xl border border-white/10 backdrop-blur-2xl transform scale-100 bg-black/40"
      >
        <h2 className="text-4xl sm:text-5xl text-white drop-shadow-md font-normal mb-4" style={{ fontFamily: "'Instrument Serif', serif" }}>
          Scroll is the timeline.
        </h2>
        <p className="text-white drop-shadow-sm text-lg font-bold">
          You’re not watching.<br/>You’re driving.
        </p>
      </div>

      {/* 4. Craft / Thinking - Right Aligned */}
      <div 
        className="absolute top-[340vh] right-[8%] sm:right-[10%] max-w-sm pointer-events-auto liquid-glass liquid-glass-noise rounded-[1.5rem] p-8 shadow-2xl border border-white/10 backdrop-blur-2xl transform scale-105 bg-black/40"
      >
        <h2 className="text-3xl sm:text-4xl text-white drop-shadow-md font-normal mb-3" style={{ fontFamily: "'Instrument Serif', serif" }}>
          Built with intention.
        </h2>
        <p className="text-white drop-shadow-sm text-base font-bold">
          Every motion is designed, not animated.
        </p>
      </div>

      {/* 5. Closing - Center Bottom */}
      <div 
        className="absolute top-[440vh] left-[50%] -translate-x-[50%] w-[90%] max-w-xl pointer-events-auto liquid-glass liquid-glass-noise rounded-[2.5rem] p-10 text-center shadow-2xl border border-white/10 backdrop-blur-2xl transform scale-100 bg-black/40"
      >
        <h2 className="text-4xl sm:text-6xl text-white drop-shadow-md font-normal mb-6" style={{ fontFamily: "'Instrument Serif', serif" }}>
          This is just one way interaction can feel.
        </h2>
        <a href="#" className="inline-block px-8 py-4 liquid-glass rounded-full text-white font-bold bg-white/20 hover:bg-white/30 transition-colors uppercase tracking-widest text-sm cursor-pointer shadow-md border border-white/20">
          Explore more →
        </a>
      </div>

    </div>
  );
}
