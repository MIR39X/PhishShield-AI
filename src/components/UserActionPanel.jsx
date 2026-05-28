import React, { useState } from 'react';
import { MdContentCopy, MdCheck } from 'react-icons/md';

export default function UserActionPanel({ action }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { navigator.clipboard.writeText(action); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="bg-ps-card border border-ps-border rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs text-ps-muted uppercase tracking-widest font-mono">What to do</p>
        <button onClick={copy}
          className="flex items-center gap-1.5 text-xs text-ps-muted hover:text-ps-text transition-colors border border-ps-border px-3 py-1 rounded-lg">
          {copied ? <><MdCheck className="text-green-400" /> Copied</> : <><MdContentCopy /> Copy</>}
        </button>
      </div>
      <p className="text-ps-text leading-relaxed text-[15px]">{action}</p>
    </div>
  );
}
