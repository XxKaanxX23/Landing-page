import React from 'react';
import { Section } from './Section';
import { Microscope, Hammer, Trophy } from 'lucide-react';

export const ForensicApproach: React.FC = () => {
  return (
    <Section className="bg-transparent" enableStagger={true}>
      <div className="text-center mb-16">
        <h2 className="text-3xl font-semibold text-white max-w-2xl mx-auto">
          We broke down the greatest beats ever made. Then we rebuilt them.
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Step 1 */}
        <div className="stagger-item p-8 bg-zinc-900/80 backdrop-blur-sm rounded-2xl border border-zinc-800 relative">
          <div className="absolute top-0 right-0 p-4 opacity-5">
             <Microscope className="w-24 h-24 text-white" />
          </div>
          <div className="w-12 h-12 bg-zinc-800 rounded-lg border border-zinc-700 flex items-center justify-center mb-6 shadow-sm">
            <Microscope className="w-6 h-6 text-zinc-300" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-3">The Study</h3>
          <p className="text-zinc-400 leading-relaxed">
            We analyzed the frequency weight, swing-timing, and transient peaks of the top 1% of records. We mapped exactly <em>why</em> they hit harder.
          </p>
        </div>

        {/* Step 2 */}
        <div className="stagger-item p-8 bg-zinc-900/80 backdrop-blur-sm rounded-2xl border border-zinc-800 relative">
           <div className="absolute top-0 right-0 p-4 opacity-5">
             <Hammer className="w-24 h-24 text-white" />
          </div>
          <div className="w-12 h-12 bg-zinc-800 rounded-lg border border-zinc-700 flex items-center justify-center mb-6 shadow-sm">
            <Hammer className="w-6 h-6 text-zinc-300" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-3">The Rebuild</h3>
          <p className="text-zinc-400 leading-relaxed">
            We didn't "find" these sounds. We built them from the transient up using analog synthesis and phase-aligned layering.
          </p>
        </div>

        {/* Step 3 */}
        <div className="stagger-item p-8 bg-[#007EFF]/90 backdrop-blur-sm rounded-2xl border border-blue-600 relative overflow-hidden text-white">
           <div className="absolute top-0 right-0 p-4 opacity-10">
             <Trophy className="w-24 h-24" />
          </div>
          <div className="w-12 h-12 bg-white/10 rounded-lg border border-white/20 flex items-center justify-center mb-6 backdrop-blur-sm">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-3">The Result</h3>
          <p className="text-blue-100 leading-relaxed">
            Drums that don't just "sound good"—they hit with the same mathematical precision as a Diamond-certified record.
          </p>
        </div>
      </div>
    </Section>
  );
};