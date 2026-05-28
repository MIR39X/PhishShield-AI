import React from 'react';
import { MdSecurity } from 'react-icons/md';

export default function Header() {
  return (
    <header className="border-b border-cyber-border bg-cyber-card">
      <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
        <MdSecurity className="text-cyber-cyan text-3xl" />
        <div>
          <h1 className="text-xl font-bold text-cyber-cyan tracking-widest">PHISHSHIELD AI</h1>
          <p className="text-xs text-gray-500">Real-time phishing intelligence</p>
        </div>
      </div>
    </header>
  );
}
