import React from 'react';
import { Download, Printer } from 'lucide-react';

export const Footer: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <footer className="border-t border-white/5 py-12 text-center bg-zinc-950/80 backdrop-blur-md">
      <div className="text-zinc-500 text-sm mb-6">
        &copy; {new Date().getFullYear()} Drum Mastery Suite. All rights reserved.
      </div>
      
      <div className="flex justify-center gap-6 mb-6">
         <button 
           onClick={handlePrint}
           className="no-print flex items-center gap-2 text-xs font-mono text-zinc-600 hover:text-[#007EFF] transition-colors uppercase tracking-widest"
         >
            <Download className="w-3 h-3" />
            <span>Download Brochure (PDF)</span>
         </button>
      </div>

      <div className="mt-2 text-zinc-600 text-xs">
        Reliability Engine v1.0
      </div>
    </footer>
  );
};