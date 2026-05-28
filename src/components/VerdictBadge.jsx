import React from 'react';
import { MdCheckCircle, MdWarningAmber, MdGppBad } from 'react-icons/md';

const cfg = {
  Safe:       { icon: MdCheckCircle,  color: '#22c55e' },
  Suspicious: { icon: MdWarningAmber, color: '#f59e0b' },
  Dangerous:  { icon: MdGppBad,       color: '#ef4444' },
};

export default function VerdictBadge({ verdict }) {
  const { icon: Icon, color } = cfg[verdict] || cfg.Suspicious;
  return (
    <div className="bg-ps-card border rounded-2xl p-5 flex items-center gap-4 flex-1"
      style={{ borderColor: color + '30', background: color + '08' }}>
      <Icon className="text-4xl flex-shrink-0" style={{ color, filter: 'none' }} />
      <div>
        <p className="text-xs text-ps-muted uppercase tracking-widest font-mono mb-1">Verdict</p>
        <p className="text-2xl font-black" style={{ color }}>{verdict}</p>
      </div>
    </div>
  );
}
