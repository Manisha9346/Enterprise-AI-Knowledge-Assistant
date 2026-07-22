import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const ConfidenceBadge = ({ score = 95.0 }) => {
  const rounded = Math.round(score * 10) / 10;
  
  let colorClass = "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
  let label = "High Confidence";
  
  if (rounded < 75) {
    colorClass = "bg-amber-500/10 text-amber-400 border-amber-500/30";
    label = "Moderate Confidence";
  }

  return (
    <div className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold ${colorClass}`}>
      <ShieldCheck className="w-3.5 h-3.5" />
      <span>{rounded}% {label}</span>
    </div>
  );
};
