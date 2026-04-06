import React from 'react';
import { Button } from '@/components/ui/button';

export const Navbar: React.FC = () => {
  return (
    <nav className="relative z-10 flex flex-row justify-between items-center px-8 py-5 max-w-5xl mx-auto w-full liquid-glass liquid-glass-noise rounded-full mt-6 shadow-2xl border border-white/10 backdrop-blur-2xl bg-black/40">
      <div className="text-3xl tracking-tight text-white drop-shadow-md" style={{ fontFamily: "'Instrument Serif', serif" }}>
        UVerse<sup className="text-xs">®</sup>
      </div>
      
      <div className="hidden md:flex items-center gap-8">
        <a href="#" className="text-sm font-bold text-white transition-colors hover:text-white/70">Home</a>
        <a href="#" className="text-sm font-bold text-white transition-colors hover:text-white/70">Studio</a>
        <a href="#" className="text-sm font-bold text-white transition-colors hover:text-white/70">About</a>
        <a href="#" className="text-sm font-bold text-white transition-colors hover:text-white/70">Journal</a>
        <a href="#" className="text-sm font-bold text-white transition-colors hover:text-white/70">Reach Us</a>
      </div>
      
      <Button variant="ghost" className="liquid-glass rounded-full px-6 py-2.5 text-sm font-bold text-white hover:scale-[1.03] hover:bg-white/10 transition-transform border-white/10 border shadow-md">
        Begin Journey
      </Button>
    </nav>
  );
};
