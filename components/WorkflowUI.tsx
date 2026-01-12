import React from 'react';
import { Circle, ArrowDown } from 'lucide-react';
import { Section } from './Section';
import { AudioPreview } from './AudioPreview';
import { ScrollReveal } from './ScrollReveal';

interface Phase {
  id: number;
  label: string;
  title: string;
  description: string[];
}

const phases: Phase[] = [
  {
    id: 1,
    label: "Phase 1",
    title: "START HERE",
    description: [
      "The first step is about the shift: Why your current drum process is killing your creativity.",
      "The Core Issue: We identify the \"Drum Crisis\" and the recycled trash holding you back.",
      "Two Paths to Momentum: We break down the only two things that matter: Speed and Quality."
    ]
  },
  {
    id: 2,
    label: "Phase 2",
    title: "BUILD THE KIT",
    description: [
      "The Foundation: Access high-fidelity kicks, snares, and hats designed to pierce the mix without clipping.",
      "Sonic Architecture: Replacement of \"guesswork\" with engineered reliability. Phase-aligned hits.",
      "Efficiency: Stop scrolling. We give you the top 1% that work instantly."
    ]
  },
  {
    id: 3,
    label: "Phase 3",
    title: "CREATE THE PATTERN",
    description: [
      "Escape the Grid: Groove templates and MIDI maps derived from top 1% records. Humanize your bounce.",
      "Rhythm DNA: Understand the mathematical relationships between kick and bass placement.",
      "Velocity Dynamics: Advanced techniques to breathe life into static patterns."
    ]
  },
  {
    id: 4,
    label: "Phase 4",
    title: "ADD MOVEMENT",
    description: [
      "Texture & Flow: Percussive loops and top-end textures that add the \"human\" feel.",
      "Polyrhythmic Layers: Simple techniques to add complexity and depth without clutter.",
      "The Glue: Hi-hat variation and percussion fills that bridge the gap."
    ]
  },
  {
    id: 5,
    label: "Phase 5",
    title: "ENERGY & TEXTURE",
    description: [
      "Transitions: Risers, impacts, and atmosphere. Control the listener's adrenaline.",
      "Stereo Width: Spatial enhancements that make your drums sound huge on any system.",
      "Final Polish: Saturation and bus processing chains to glue the kit together."
    ]
  }
];

export const WorkflowUI: React.FC = () => {
  return (
    <Section className="bg-transparent max-w-5xl !py-12 md:!py-24" id="blueprint">
      {/* Header */}
      <div className="text-center mb-10 md:mb-16">
        <div className="inline-block px-3 py-1 mb-4 text-[9px] md:text-[10px] font-bold tracking-widest text-[#007EFF] uppercase bg-blue-900/10 border border-blue-900/30 rounded-full">
          THE BLUEPRINT
        </div>
        <h2 className="text-2xl md:text-5xl font-semibold text-white mb-4 md:mb-6 tracking-tight">Inside the Drum Mastery Suite.</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto text-base md:text-lg px-4">A 5-Phase System designed to end the drum struggle.</p>
      </div>

      {/* Vertical Stack */}
      <div className="relative w-full mx-auto space-y-8 md:space-y-12">
        
        {phases.map((phase, index) => {
          const isAlternate = index % 2 !== 0;

          return (
            <div key={phase.id} className="relative group">
              
              {/* Connector Line (except for last item) */}
              {index !== phases.length - 1 && (
                 <div className="absolute left-1/2 -translate-x-1/2 bottom-[-40px] md:bottom-[-48px] h-[40px] md:h-[48px] w-px bg-zinc-800 hidden md:block z-0 opacity-50"></div>
              )}

              <ScrollReveal>
                <div className={`bg-zinc-950 border border-zinc-800 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl flex flex-col ${isAlternate ? 'md:flex-row-reverse' : 'md:flex-row'} min-h-0 md:min-h-[420px] relative z-10 transition-transform duration-500 hover:border-zinc-700`}>
                  
                  {/* Image/Visual Placeholder */}
                  <div className={`w-full md:w-1/2 bg-zinc-900/30 relative border-b md:border-b-0 ${isAlternate ? 'md:border-l' : 'md:border-r'} border-zinc-800 p-6 md:p-8 flex items-center justify-center overflow-hidden`}>
                     <div className="relative w-full aspect-video md:aspect-square max-w-[200px] md:max-w-[280px] bg-zinc-900/80 rounded-xl flex items-center justify-center border border-zinc-800 shadow-inner">
                        <span className="text-zinc-700 font-mono text-5xl md:text-7xl font-bold opacity-10 md:opacity-20 select-none">
                          {phase.id.toString().padStart(2, '0')}
                        </span>
                        
                        <div className="absolute top-4 left-4 flex gap-1.5 opacity-20">
                          <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-zinc-500"></div>
                          <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-zinc-500"></div>
                        </div>
                     </div>
                  </div>

                  {/* Content */}
                  <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-center bg-zinc-950">
                     <div className="mb-4 md:mb-6">
                        <div className="flex items-center gap-2 md:gap-3 mb-1.5">
                            <Circle className="w-2 h-2 fill-[#007EFF] text-[#007EFF]" />
                            <span className="text-[#007EFF] font-bold text-[10px] md:text-xs tracking-widest uppercase">{phase.label}</span>
                        </div>
                        <h3 className="text-xl md:text-3xl font-bold text-white tracking-tight">{phase.title}</h3>
                     </div>

                     <div className="space-y-3 md:space-y-4 text-zinc-400 leading-relaxed text-xs md:text-base mb-6 md:mb-8">
                        {phase.description.map((paragraph, idx) => (
                            <p key={idx} className={idx === 0 ? "text-zinc-200 font-medium" : ""}>
                                {paragraph}
                            </p>
                        ))}
                     </div>

                     {/* Audio Samples Grid */}
                     <div className="grid grid-cols-2 gap-2 md:gap-3 pt-4 md:pt-6 border-t border-white/5">
                        <AudioPreview label={`PHS_${phase.id}_1.WAV`} className="col-span-1" />
                        <AudioPreview label={`PHS_${phase.id}_2.WAV`} className="col-span-1" />
                        <AudioPreview label={`PHS_${phase.id}_3.WAV`} className="col-span-1 hidden sm:block" />
                        <AudioPreview label={`PHS_${phase.id}_4.WAV`} className="col-span-1 hidden sm:block" />
                     </div>
                  </div>

                </div>
              </ScrollReveal>
              
              {/* Mobile-only Down Arrow for flow */}
              {index !== phases.length - 1 && (
                  <div className="flex justify-center py-4 md:hidden">
                      <ArrowDown className="text-zinc-800 w-5 h-5 animate-bounce" />
                  </div>
              )}

            </div>
          );
        })}
      </div>
      
      {/* Bottom CTA Connector */}
      <div className="flex flex-col items-center mt-8">
          <div className="h-12 w-px bg-gradient-to-b from-zinc-800 to-transparent"></div>
      </div>

    </Section>
  );
};