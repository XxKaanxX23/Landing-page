import React from 'react';
import { Section } from './Section';
import { ShieldCheck } from 'lucide-react';

export const Guarantee: React.FC = () => {
  return (
    <Section className="bg-transparent">
      <div className="max-w-2xl mx-auto p-8 border border-zinc-800 rounded-2xl text-center bg-zinc-900/80 backdrop-blur-sm shadow-sm">
        <ShieldCheck className="w-10 h-10 text-[#007EFF] mx-auto mb-4" strokeWidth={1.5} />
        <h3 className="text-xl font-medium text-white mb-4">The 14-Day Workflow Guarantee</h3>
        <p className="text-zinc-400 text-base leading-relaxed max-w-lg mx-auto">
          If you use this system for 14 days and you aren't finishing beats faster than you were before, we don't want your money. Email us, show us you tried the workflow, and we will refund you 100%. No explanation required.
        </p>
      </div>
    </Section>
  );
};