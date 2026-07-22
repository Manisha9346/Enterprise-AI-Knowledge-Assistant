import React, { useState } from 'react';
import { Cpu, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';

export const ReasoningTimeline = ({ steps }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (!steps || steps.length === 0) return null;

  return (
    <div className="mb-4 rounded-xl border border-purple-500/20 bg-purple-950/10 overflow-hidden transition-all">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-purple-300 hover:bg-purple-900/20 transition-colors"
      >
        <div className="flex items-center space-x-2">
          <Cpu className="w-4 h-4 text-purple-400 animate-pulse" />
          <span>AI Reasoning & Retrieval Process Timeline ({steps.length} Steps)</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="text-[11px] text-purple-400/80">{isOpen ? "Hide Steps" : "Show Steps"}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {isOpen && (
        <div className="px-4 py-3 border-t border-purple-500/10 space-y-2 bg-slate-950/40">
          {steps.map((step, idx) => (
            <div key={idx} className="flex items-start space-x-3 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span className="font-mono text-slate-300">{step}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
