import React from 'react';
import { ShieldCheck, CircleDot } from 'lucide-react';
import { NeonButton } from './NeonButton';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="container mx-auto px-4 text-center z-10 relative">
        
        {/* Live Status Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-green-500/30 backdrop-blur-md shadow-[0_0_15px_rgba(34,197,94,0.2)] mb-8 animate-float">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span className="text-green-400 text-xs font-mono font-bold tracking-wider uppercase">
            Status: Undetected
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black italic tracking-tighter mb-6 text-white leading-[0.9]">
          DOMINATE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-400 neon-text">
            THE GAME
          </span>
        </h1>

        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Unlock the full potential of your gameplay with <span className="text-white font-semibold">Ultimate Script v2.4</span>. 
          The safest, fastest, and most powerful executor on the market.
        </p>

        {/* Game Placeholder */}
        <div className="relative max-w-4xl mx-auto mb-12 group perspective-1000">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-cyan-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative rounded-xl overflow-hidden border border-slate-700 bg-slate-900 aspect-video shadow-2xl">
             <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10 opacity-60"></div>
             
             {/* Tech Overlay UI */}
             <div className="absolute top-4 left-4 z-20 flex gap-2">
                <div className="bg-black/60 backdrop-blur px-2 py-1 rounded border border-white/10 text-[10px] font-mono text-cyan-400">FPS: 144</div>
                <div className="bg-black/60 backdrop-blur px-2 py-1 rounded border border-white/10 text-[10px] font-mono text-indigo-400">PING: 12ms</div>
             </div>

             <div className="absolute bottom-4 right-4 z-20">
                <div className="flex items-center gap-2 text-white/80 font-mono text-xs">
                    <ShieldCheck className="w-4 h-4 text-green-400" />
                    <span>PROTECTION ACTIVE</span>
                </div>
             </div>

             <img 
               src="https://picsum.photos/seed/robloxtech/1280/720" 
               alt="Gameplay Preview" 
               className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out"
             />
             
             {/* Center Play Button Overlay */}
             <div className="absolute inset-0 z-20 flex items-center justify-center">
                 <div className="w-16 h-16 md:w-20 md:h-20 bg-indigo-600/90 rounded-full flex items-center justify-center backdrop-blur shadow-[0_0_30px_rgba(79,70,229,0.5)] cursor-pointer hover:scale-110 transition-transform">
                     <CircleDot className="w-8 h-8 md:w-10 md:h-10 text-white" />
                 </div>
             </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center justify-center gap-4">
          <NeonButton text="GET SCRIPT NOW" subtext="Version 2.4 • 9.8MB" />
          <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500"></span> 
            1,240 Users Online
          </p>
        </div>
      </div>
    </section>
  );
};