import React from 'react';
import { Section } from './Section';
import { AlertTriangle } from 'lucide-react';

export const BeliefCrack: React.FC = () => {
  return (
    <Section className="border-b border-white/5 bg-transparent">
      <div className="max-w-3xl mx-auto text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-900/20 text-red-400 border border-red-900/30 mb-6">
          <AlertTriangle className="w-3 h-3" />
          <span className="text-xs font-semibold uppercase tracking-wider">The Reality Check</span>
        </div>

        <h2 className="text-3xl md:text-4xl font-semibold text-white mb-8">We are in a Drum Crisis.</h2>
        
        <div className="space-y-6 text-lg text-zinc-400 leading-relaxed">
          <p>
            Every year, millions of beats are uploaded. Most of them fail. Why? Because most producers are building on a foundation of <strong className="text-white">Recycled Waste</strong>.
          </p>
          <p>
            You’ve been buying kits that are just "re-skins" of the same sounds from 2016. They’ve been compressed, clipped, and degraded so many times they’ve lost their knock. 
          </p>
          <div className="p-6 bg-zinc-900/50 backdrop-blur-sm border-l-4 border-[#007EFF] shadow-sm my-8 rounded-r-lg">
            <p className="text-zinc-200 italic font-medium">
              "You’re trying to build a modern career on overused, exhausted transients."
            </p>
          </div>
          <p>
            That ends today.
          </p>
        </div>
      </div>
    </Section>
  );
};