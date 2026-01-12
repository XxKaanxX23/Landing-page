import React from 'react';
import { Hero } from './components/Hero';
import { BeliefCrack } from './components/BeliefCrack';
import { ForensicApproach } from './components/ForensicApproach';
import { WorkflowUI } from './components/WorkflowUI';
import { Comparison } from './components/Comparison';
import { WhatsInside } from './components/WhatsInside';
import { ValueStack } from './components/ValueStack';
import { FAQ } from './components/FAQ';
import { Guarantee } from './components/Guarantee';
import { Footer } from './components/Footer';
import { Button } from './components/Button';
import { Background } from './components/Background';
import { ScrollReveal } from './components/ScrollReveal';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-transparent selection:bg-[#007EFF] selection:text-white">
      <Background />
      {/* Sticky Top Navigation */}
      <div className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/5 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center">
             <img 
               src="https://cdn.shopify.com/s/files/1/0759/0920/2149/files/SOUNDEV_7_1.png?v=1767986224" 
               alt="Soundev Logo" 
               className="h-6 md:h-8 w-auto object-contain"
             />
          </div>
          <div className="flex items-center gap-3">
             <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-brand-cyan/5 border border-brand-cyan/10 rounded-full">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-pulse-fast absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-brand-cyan"></span>
                </span>
                <span className="font-mono text-[9px] text-brand-cyan tracking-wider">
                  SYSTEM_STATUS: UPDATED JAN 2026 // V2.1 LIVE
                </span>
             </div>
             <a href="#purchase" className="md:hidden text-sm font-medium text-[#007EFF] hover:text-blue-500">
               Secure Access
             </a>
          </div>
        </div>
      </div>

      <main>
        <Hero />
        <BeliefCrack />
        <ForensicApproach />
        <WorkflowUI />
        <Comparison />
        <WhatsInside />
        <ValueStack />
        <FAQ />
        
        {/* Purchase Section */}
        <ScrollReveal id="purchase" className="max-w-4xl mx-auto px-6 py-24 text-center">
          <div className="bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 text-white rounded-2xl p-8 md:p-16 shadow-2xl relative overflow-hidden">
             {/* Abstract BG Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#007EFF] opacity-10 rounded-full blur-3xl -mr-16 -mt-16"></div>
            
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 relative z-10">End the Crisis.</h2>
            <p className="text-zinc-400 mb-10 max-w-lg mx-auto text-lg relative z-10">
              Stop building on recycled waste. Start building on a foundation of engineering excellence.
            </p>
            
            <div className="relative z-10 flex justify-center">
              <Button className="w-full md:w-auto text-lg px-8 py-4 bg-[#007EFF] hover:bg-blue-600 border-none">
                Secure the Suite — $67
              </Button>
            </div>
            
            <div className="mt-8 text-xs text-zinc-500 uppercase tracking-widest relative z-10">
              Secure 256-bit Encrypted Checkout
            </div>
          </div>
        </ScrollReveal>

        <Guarantee />
      </main>
      
      <Footer />
    </div>
  );
};

export default App;