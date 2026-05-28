import React from 'react';

function cfg(score) {
  if (score <= 40) return { color: '#22c55e', label: 'LOW RISK' };
  if (score <= 70) return { color: '#f59e0b', label: 'MEDIUM RISK' };
  return              { color: '#ef4444', label: 'HIGH RISK' };
}

export default function ThreatGauge({ score }) {
  const { color, label } = cfg(score);
  const pct = Math.min(100, Math.max(0, score));
  const C = 2 * Math.PI * 38;

  return (
    <div className="bg-ps-card border border-ps-border rounded-2xl p-6 flex flex-col items-center min-w-[152px]">
      <p className="text-xs text-ps-muted uppercase tracking-widest mb-4 font-mono">Score</p>

      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="7" />
          <circle
            cx="50" cy="50" r="38" fill="none"
            stroke={color}
            strokeWidth="7"
            strokeDasharray={`${(pct / 100) * C} ${C}`}
            strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 0.8s ease' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-black" style={{ color, textShadow: 'none' }}>{score}</span>
        </div>
      </div>

      <span className="mt-4 text-xs font-bold font-mono px-3 py-1 rounded-full border"
        style={{ color, borderColor: color + '40', background: color + '12' }}>
        {label}
      </span>
    </div>
  );
}
