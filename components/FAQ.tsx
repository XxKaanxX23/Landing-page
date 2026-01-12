import React, { useState } from 'react';
import { Section } from './Section';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    q: "Is this just another drum kit?",
    a: "No. It’s a decision-making framework. The sounds are the fuel, but the folders are the engine. You are paying for the system that eliminates option paralysis."
  },
  {
    q: "Will this work in FL Studio / Ableton / Logic?",
    a: "Yes. It is a standard file-based system (WAV & MIDI) compatible with every DAW on the market."
  },
  {
    q: "I already have thousands of sounds. Why do I need this?",
    a: "That's exactly why you need it. You are drowning in noise. DMS provides the signal. Most producers fail because they treat drums as a search problem. We treat it as a construction problem."
  },
  {
    q: "What if I don't like it?",
    a: "We offer a 14-day workflow guarantee. If you don't finish more music in your first two weeks, we'll refund you 100%."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section className="bg-transparent">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-semibold text-white mb-8 text-center">Frequently Asked Questions</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-zinc-800 rounded-lg overflow-hidden backdrop-blur-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left bg-zinc-900/80 hover:bg-zinc-800/80 transition-colors"
              >
                <span className="font-medium text-white">{faq.q}</span>
                {openIndex === idx ? (
                  <ChevronUp className="w-4 h-4 text-zinc-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-zinc-500" />
                )}
              </button>
              
              {openIndex === idx && (
                <div className="p-5 pt-2 text-zinc-400 text-sm leading-relaxed bg-zinc-950/80 border-t border-zinc-800">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};