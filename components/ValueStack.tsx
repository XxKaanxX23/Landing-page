import React from 'react';
import { Section } from './Section';
import { Check, ShieldCheck, Activity, Folder, Infinity } from 'lucide-react';

export const ValueStack: React.FC = () => {
  return (
    <Section className="bg-transparent border-t border-white/5 overflow-hidden !py-12 md:!py-24">
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
        
        {/* Left Side: Copy & Bullets */}
        <div className="flex-1 text-center lg:text-left z-10 order-2 lg:order-1">
          <div className="inline-block px-3 py-1 mb-4 text-[9px] md:text-[10px] font-bold tracking-widest text-[#007EFF] uppercase bg-blue-900/10 border border-blue-900/30 rounded-full">
            Technical Specification
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">THE FINAL PAYLOAD</h2>
          <p className="text-zinc-400 text-base md:text-lg mb-6 md:mb-8">Everything you need to end the Drum Crisis.</p>
          
          <ul className="space-y-3 md:space-y-4 max-w-md mx-auto lg:mx-0 text-left">
            {[
              { icon: Activity, title: "Complete 5-Phase System", sub: "The core reliability engine" },
              { icon: Check, title: "450+ Original Transients", sub: "Phase-aligned & mix-ready" },
              { icon: ShieldCheck, title: "Royalty-Free License", sub: "100% Rights clearance" },
              { icon: Infinity, title: "Lifetime Update Pass", sub: "Future-proof your sound" }
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 p-2.5 md:p-3 rounded-xl bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 shadow-sm transition-transform hover:translate-x-1">
                <div className="p-1.5 md:p-2 bg-zinc-950/80 rounded-lg border border-zinc-800">
                  <item.icon className="w-4 h-4 md:w-5 md:h-5 text-[#007EFF]" />
                </div>
                <div>
                  <span className="block font-semibold text-white text-xs md:text-sm">{item.title}</span>
                  <span className="block text-[10px] md:text-xs text-zinc-500">{item.sub}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
             <div className="inline-flex items-center gap-3 bg-white text-black px-5 py-2.5 md:px-6 md:py-3 rounded-full text-xs md:text-sm font-medium shadow-xl">
                <span className="text-zinc-400 line-through">TOTAL: $938</span>
                <span className="w-px h-4 bg-zinc-300"></span>
                <span className="text-[#007EFF] font-bold">ONLY: $67</span>
             </div>
          </div>
        </div>

        {/* Right Side: The Visual Stack */}
        <div className="flex-1 relative w-full h-[320px] sm:h-[400px] md:h-[500px] flex items-center justify-center perspective-[2000px] order-1 lg:order-2">
          
          {/* 1. The System Box (Back/Center) */}
          <div className="absolute w-48 h-64 md:w-64 md:h-80 bg-zinc-900/90 backdrop-blur-md rounded-2xl shadow-2xl transform translate-x-8 -translate-y-4 md:translate-x-12 md:-translate-y-8 rotate-y-[-10deg] border border-zinc-700 flex flex-col items-center justify-between p-4 md:p-6 text-center z-10">
             <div className="w-full flex justify-end">
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-700"></div>
             </div>
             <div className="flex flex-col items-center">
               <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center mb-4 md:mb-6">
                  <Activity className="w-6 h-6 md:w-8 md:h-8 text-[#007EFF]" />
               </div>
               <h3 className="text-white font-black text-lg md:text-2xl leading-none tracking-tighter uppercase">DRUM<br/>MASTERY<br/>SUITE</h3>
             </div>
             <div className="w-full pt-3 border-t border-zinc-800">
               <div className="text-[8px] md:text-[10px] text-zinc-500 uppercase tracking-widest">v2.1 LIVE</div>
             </div>
          </div>

          {/* 2. The Folder Logic UI (Left, Floating) */}
          <div className="absolute w-48 h-64 md:w-64 md:h-80 bg-zinc-900/95 backdrop-blur-md rounded-2xl shadow-2xl transform -translate-x-8 translate-y-2 md:-translate-x-12 md:translate-y-0 rotate-y-[5deg] border border-zinc-700 z-20 overflow-hidden flex flex-col">
             <div className="h-6 md:h-8 bg-zinc-950 border-b border-zinc-800 flex items-center px-2 md:px-3 gap-1 md:gap-1.5">
                <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
                <div className="w-2 h-2 rounded-full bg-zinc-700"></div>
             </div>
             <div className="p-2 md:p-3 space-y-0.5 md:space-y-1 overflow-hidden">
                {['01_BUILD_KIT', '02_PATTERN_DNA', '03_MOVEMENT', '04_TEXTURES', '05_STEMS', '06_MIDIS'].map((f, i) => (
                  <div key={i} className="flex items-center gap-1.5 md:gap-2 text-[8px] md:text-[10px] text-zinc-400 p-1 md:p-1.5 rounded hover:bg-blue-500/10 transition-colors border border-transparent">
                    <Folder className="w-2.5 h-2.5 md:w-3 md:h-3 text-[#007EFF] flex-shrink-0" />
                    <span className="font-mono truncate">{f}</span>
                  </div>
                ))}
             </div>
          </div>

          {/* 3. The License Document (Right, Bottom) */}
          <div className="absolute w-40 h-48 md:w-56 md:h-64 bg-zinc-900/95 backdrop-blur-md rounded-xl shadow-2xl transform translate-x-16 translate-y-16 md:translate-x-24 md:translate-y-24 rotate-z-[-2deg] border border-zinc-700 z-30 p-4 md:p-6 flex flex-col">
             <div className="flex justify-between items-start mb-4 md:mb-6">
                <div className="text-[7px] md:text-[8px] text-zinc-500 font-mono">2026_AUTH</div>
                <div className="w-3 h-3 md:w-4 md:h-4 bg-zinc-800 rounded-full"></div>
             </div>
             <div className="text-center my-auto">
                <ShieldCheck className="w-10 h-10 md:w-14 md:h-14 text-[#007EFF] mx-auto opacity-80" />
                <div className="text-[8px] md:text-[9px] font-bold text-white uppercase mt-2">Verified</div>
             </div>
          </div>

        </div>
      </div>
    </Section>
  );
};