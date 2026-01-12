import React from 'react';
import { Section } from './Section';
import { Waves, Zap, Filter } from 'lucide-react';

export const WhatsInside: React.FC = () => {
  return (
    <Section className="border-t border-white/5 bg-transparent text-white" enableStagger={true}>
      <div className="mb-16 text-center">
          <h2 className="text-3xl font-semibold text-white mb-4">The "Anti-Recycled" Features List</h2>
          <p className="text-zinc-400">Engineering features you won't find in a $30 sample pack.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {/* Feature 1 */}
        <div className="stagger-item space-y-4">
          <div className="w-12 h-12 bg-zinc-900/80 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-zinc-800">
            <Waves className="w-6 h-6 text-[#007EFF]" />
          </div>
          <h3 className="text-xl font-medium text-white">Phase-Aligned Engineering</h3>
          <p className="text-zinc-400 leading-relaxed">
            No more weak low-end caused by clashing frequencies. Every kick and snare layer is aligned to the sample level for maximum punch.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="stagger-item space-y-4">
          <div className="w-12 h-12 bg-zinc-900/80 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-zinc-800">
            <Zap className="w-6 h-6 text-[#007EFF]" />
          </div>
          <h3 className="text-xl font-medium text-white">Transient-First Processing</h3>
          <p className="text-zinc-400 leading-relaxed">
            We preserved the "initial hit" dynamically. Your drums will pierce through even the densest melodies without needing heavy compression.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="stagger-item space-y-4">
          <div className="w-12 h-12 bg-zinc-900/80 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-zinc-800">
            <Filter className="w-6 h-6 text-[#007EFF]" />
          </div>
          <h3 className="text-xl font-medium text-white">Zero-Guesswork Curation</h3>
          <p className="text-zinc-400 leading-relaxed">
            If it’s in the suite, it’s a "winner." We scrapped 90% of what we built to leave you with only the top 10% that actually works.
          </p>
        </div>
      </div>
    </Section>
  );
};