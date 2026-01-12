import React from 'react';
import { Section } from './Section';
import { Check, X, Minus } from 'lucide-react';
import { ComparisonPoint } from '../types';

const comparisons: ComparisonPoint[] = [
  { feature: 'Source Quality', traditional: '10th-gen MP3 rips', suite: '24-bit Original Transients' },
  { feature: 'Feel', traditional: 'Stiff, Robotic, "Stock"', suite: 'Natural Knock & Pocket' },
  { feature: 'Choice', traditional: '5,000 "Trash" Sounds', suite: '2000+ Master-Grade Essentials' },
  { feature: 'Result', traditional: 'Amateur "Internet" Beats', suite: 'Industry-Level Records' },
];

export const Comparison: React.FC = () => {
  return (
    <Section className="bg-transparent">
      <div className="text-center mb-12">
        <h2 className="text-2xl font-semibold text-white">The Quality Standard</h2>
        <p className="text-zinc-400 mt-2">Why we don't compete with "quantity".</p>
      </div>

      <div className="max-w-4xl mx-auto bg-zinc-900/80 backdrop-blur-sm rounded-2xl shadow-sm border border-zinc-800 overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-12 border-b border-zinc-800 bg-zinc-950/50">
          <div className="col-span-4 p-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider pl-6">Feature</div>
          <div className="col-span-4 p-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-center">Generic "Recycled" Kits</div>
          <div className="col-span-4 p-4 text-xs font-semibold text-[#007EFF] uppercase tracking-wider text-center bg-blue-500/5">Drum Mastery Suite</div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-zinc-800">
          {comparisons.map((item, idx) => (
            <div key={idx} className="grid grid-cols-12 items-center hover:bg-zinc-800/50 transition-colors">
              <div className="col-span-4 p-4 pl-6 font-medium text-white text-sm">
                {item.feature}
              </div>
              
              <div className="col-span-4 p-4 text-center">
                <div className="inline-flex items-center gap-2 text-zinc-500 text-sm">
                  <span>{item.traditional}</span>
                </div>
              </div>
              
              <div className="col-span-4 p-4 text-center bg-blue-500/5">
                <div className="inline-flex items-center gap-2 text-white font-medium text-sm">
                  <Check className="w-4 h-4 text-[#007EFF]" />
                  <span>{item.suite}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};