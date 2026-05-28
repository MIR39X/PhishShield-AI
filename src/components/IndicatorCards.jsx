import React from 'react';

export default function IndicatorCards({ indicators }) {
  return (
    <div className="bg-ps-card border border-ps-border rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs text-ps-muted uppercase tracking-widest font-mono">Red Flags</p>
        <span className="text-xs font-mono font-bold text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded-full">
          {indicators.length} found
        </span>
      </div>
      <div className="space-y-2">
        {indicators.map((flag, i) => (
          <div key={i} className="flex items-start gap-3 py-2.5 px-3 rounded-xl bg-ps-bg border border-ps-border text-sm text-ps-text">
            <span className="text-xs font-mono text-red-400 font-bold flex-shrink-0 mt-0.5">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="text-ps-text leading-relaxed">{flag}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
