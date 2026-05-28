import React from 'react';

export default function Hero() {
  return (
    <div className="relative z-10 text-center px-4 pt-16 pb-12">
      {/* Top badge */}
      <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full px-4 py-1.5 text-xs text-cyber-cyan mb-6 font-mono">
        <span className="w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-pulse" />
        lablab.ai Hackathon — Cybersecurity + AI
      </div>

      {/* Main title */}
      <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-4 leading-none">
        <span className="text-white">Phish</span>
        <span className="text-cyber-cyan text-glow-cyan">Shield</span>
        <span className="text-white"> AI</span>
      </h1>

      {/* Subtitle */}
      <p className="text-gray-400 text-lg sm:text-xl max-w-xl mx-auto mb-4 leading-relaxed">
        Paste a suspicious email or URL.<br />
        Get the <span className="text-white font-semibold">threat score</span>, the{' '}
        <span className="text-white font-semibold">red flags</span>, and exactly{' '}
        <span className="text-cyber-cyan font-semibold">what the attacker wanted</span>.
      </p>

      {/* Stats row */}
      <div className="flex items-center justify-center gap-6 mt-8 text-xs font-mono">
        {[
          { label: 'Threat Vectors', value: '50+' },
          { label: 'Detection Rate', value: '99%' },
          { label: 'Response Time', value: '<3s' },
        ].map(({ label, value }) => (
          <div key={label} className="text-center">
            <div className="text-cyber-cyan text-xl font-bold">{value}</div>
            <div className="text-gray-600 uppercase tracking-widest text-xs">{label}</div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="mt-10 flex items-center gap-4 max-w-3xl mx-auto">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-cyber-border to-transparent" />
        <span className="text-xs text-gray-600 font-mono uppercase tracking-widest">Analyze</span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-cyber-border to-transparent" />
      </div>
    </div>
  );
}
