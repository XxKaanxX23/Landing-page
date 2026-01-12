
import React from 'react';
import { ArrowRight, Shield, RefreshCw, Infinity } from 'lucide-react';
import { Button } from './Button';
import { AudioPreview } from './AudioPreview';
import { ScrollReveal } from './ScrollReveal';

export const Hero: React.FC = () => {
  return (
    <ScrollReveal className="hero-reveal relative pt-4 pb-12 md:pt-20 md:pb-24 px-6 border-b border-white/5 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 lg:gap-16">
          
          {/* LEFT COLUMN: Visual Authority & Value Stack */}
          <div className="hero-left w-full md:w-1/2 flex flex-col items-center justify-center mb-4 md:mb-0">
            <div className="relative w-full max-w-[220px] sm:max-w-[280px] md:max-w-[400px] flex flex-col items-center">
               
               {/* 3D Value Stack (Background Cards) */}
               <div className="absolute top-0 w-full aspect-square z-0 pointer-events-none">
                  <div className="absolute top-[-8px] left-[-8px] w-full h-full border border-zinc-800 bg-zinc-900/80 rounded-xl transform -rotate-6 scale-90 flex items-start justify-center pt-3 shadow-2xl opacity-40 md:opacity-60">
                     <span className="font-mono text-[7px] md:text-[9px] text-zinc-500 tracking-widest uppercase">Midi Pocket Library</span>
                  </div>
                  <div className="absolute top-[-16px] right-[-16px] w-full h-full border border-blue-900/30 bg-blue-950/20 rounded-xl transform rotate-6 scale-90 flex items-start justify-center pt-3 shadow-2xl opacity-40 md:opacity-60">
                     <span className="font-mono text-[7px] md:text-[9px] text-blue-400/50 tracking-widest uppercase">Genre Stems</span>
                  </div>
                   <div className="absolute bottom-[-8px] left-0 w-full h-full border border-cyan-900/30 bg-cyan-950/20 rounded-xl transform -rotate-2 scale-95 flex items-end justify-center pb-3 shadow-2xl opacity-40 md:opacity-60">
                     <span className="font-mono text-[7px] md:text-[9px] text-cyan-400/50 tracking-widest uppercase">Lifetime License</span>
                  </div>
               </div>

               {/* Main Product Box */}
               <div className="relative z-10 perspective-[1000px] group w-full">
                  <img 
                    src="https://cdn.shopify.com/s/files/1/0759/0920/2149/files/real_box.png?v=1768004547" 
                    alt="Drum Mastery Suite Product Box" 
                    className="relative w-full h-auto object-cover rounded-md shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform transition-transform duration-700 group-hover:scale-[1.02] group-hover:rotate-y-2"
                  />
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[90%] h-6 bg-blue-600/20 blur-xl rounded-full"></div>
               </div>

               {/* Proof Badge */}
               <div className="mt-3 md:mt-6 font-mono text-[7px] md:text-[10px] text-zinc-500 text-center bg-zinc-950 border border-zinc-800 rounded-lg py-1 px-2 md:py-1.5 md:px-3 inline-block w-full max-w-sm tracking-tight shadow-sm">
                  <span className="text-zinc-400">SYSTEM_CONTENTS:</span> 2k+ FILES <span className="text-zinc-700 mx-1">//</span> 3.4GB
               </div>
            </div>
          </div>


          {/* RIGHT COLUMN: Conversion Engine */}
          <div className="hero-right w-full md:w-1/2 text-left">
            
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-2 md:mb-4">
              The Secret to Industry-Level Drums
            </h1>
            
            <p className="text-xs sm:text-base md:text-lg text-zinc-400 leading-relaxed mb-4 md:mb-6 max-w-xl font-light">
              A 5-Phase System <span className="text-white font-medium">Rebuilt from the Transient Up</span>.
            </p>

            {/* Social Proof Strip */}
            <div className="flex flex-col items-start gap-2 mb-4 pb-4 border-b border-white/5">
               <span className="font-mono text-[7px] md:text-[9px] text-zinc-500 uppercase tracking-wide">
                 Trusted by 1,200+ Producers globally
               </span>
               <div className="flex items-center -space-x-3">
                  {[
                    "https://cdn.shopify.com/s/files/1/0759/0920/2149/files/441206735_452440577186346_4576558507636121971_n.jpg?v=1768195470",
                    "https://cdn.shopify.com/s/files/1/0759/0920/2149/files/277113537_1915016285352492_5842349011265266079_n.jpg?v=1768195469",
                    "https://cdn.shopify.com/s/files/1/0759/0920/2149/files/4y0q0sWG_400x400_9c61f518-0db2-40fc-9afd-039f11fdbe35.jpg?v=1768195470",
                    "https://cdn.shopify.com/s/files/1/0759/0920/2149/files/Gemini_Generated_Image_qi08u3qi08u3qi08.png?v=1768195470"
                  ].map((src, i) => (
                    <img 
                      key={i}
                      src={src} 
                      alt={`Producer ${i+1}`} 
                      className="h-8 w-8 md:h-10 md:w-10 rounded-full border-2 border-zinc-950 object-cover hover:scale-110 hover:z-10 transition-transform duration-200"
                    />
                  ))}
                  <div className="h-8 w-8 md:h-10 md:w-10 rounded-full border-2 border-zinc-950 bg-zinc-800 flex items-center justify-center z-0">
                     <span className="text-[9px] font-bold text-zinc-400">+1.1k</span>
                  </div>
               </div>
            </div>
            
            {/* Audio Component */}
            <div className="mb-4 max-w-lg">
                <AudioPreview 
                  playerClassName="bg-zinc-900/80 shadow-[0_0_20px_rgba(6,182,212,0.1)] border-zinc-800 py-1 md:py-2"
                  label="[▶] HEAR THE PURE TRANSIENT (RAW)"
                />
            </div>

            <div className="flex flex-col items-start gap-4">
              <Button 
                className="!bg-[#007BFF] hover:!bg-[#0069d9] shadow-[0_0_20px_rgba(0,123,255,0.15)] border border-blue-400/20 text-sm md:text-lg px-6 md:px-8 py-2.5 md:py-3.5 w-full sm:w-auto min-w-[180px] group transition-all duration-300"
              >
                Secure the Suite — $67
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              {/* Anti-Risk Micro-Copy */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                 <div className="flex items-center gap-1 group cursor-default">
                    <Shield className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 text-[#007EFF]" />
                    <span className="font-mono text-[7px] md:text-[9px] text-zinc-500 uppercase tracking-wider">Secure Checkout</span>
                 </div>
                 <div className="flex items-center gap-1 group cursor-default">
                    <RefreshCw className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 text-[#007EFF]" />
                    <span className="font-mono text-[7px] md:text-[9px] text-zinc-500 uppercase tracking-wider">14-Day Guarantee</span>
                 </div>
                 <div className="flex items-center gap-1 group cursor-default">
                    <Infinity className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 text-[#007EFF]" />
                    <span className="font-mono text-[7px] md:text-[9px] text-zinc-500 uppercase tracking-wider">Lifetime Access</span>
                 </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </ScrollReveal>
  );
};
