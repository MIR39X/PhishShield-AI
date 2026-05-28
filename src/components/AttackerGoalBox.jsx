import React from 'react';
import { MdPsychology } from 'react-icons/md';

export default function AttackerGoalBox({ goal }) {
  return (
    <div className="rounded-2xl p-6 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(245,158,11,0.03))',
        border: '1px solid rgba(245,158,11,0.2)',
      }}>
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-7 h-7 bg-amber-500/15 border border-amber-500/25 rounded-lg flex items-center justify-center">
          <MdPsychology className="text-ps-amber text-sm" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest font-mono text-ps-amber">Attacker's Goal</p>
      </div>
      <p className="text-ps-text leading-relaxed text-[15px]">{goal}</p>
    </div>
  );
}
