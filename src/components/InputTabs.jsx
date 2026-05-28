import React from 'react';
import { MdEmail, MdLink, MdShield } from 'react-icons/md';

export default function InputTabs({ activeTab, setActiveTab, input, setInput, onAnalyze, loading }) {
  return (
    <div className="bg-ps-card border border-ps-border rounded-2xl overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-ps-border">
        {[
          { id: 'email', label: 'Email', icon: MdEmail },
          { id: 'url',   label: 'URL',   icon: MdLink  },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => { setActiveTab(id); setInput(''); }}
            className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium transition-colors ${
              activeTab === id
                ? 'text-ps-amber border-b-2 border-ps-amber'
                : 'text-ps-muted hover:text-ps-text'
            }`}
          >
            <Icon className="text-base" /> {label}
          </button>
        ))}
      </div>

      <div className="p-4 space-y-3">
        {activeTab === 'email' ? (
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste the suspicious email here — headers + body..."
            rows={7}
            className="w-full bg-ps-bg border border-ps-border rounded-xl p-4 text-sm text-ps-text placeholder-ps-dim focus:outline-none focus:border-ps-border2 resize-none transition-colors font-mono leading-relaxed"
          />
        ) : (
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="https://suspicious-link.com/verify?..."
            className="w-full bg-ps-bg border border-ps-border rounded-xl p-4 text-sm text-ps-text placeholder-ps-dim focus:outline-none focus:border-ps-border2 transition-colors font-mono"
          />
        )}

        <button
          onClick={onAnalyze}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background: loading ? 'transparent' : '#f59e0b',
            color: loading ? '#f59e0b' : '#080808',
            border: loading ? '1px solid rgba(245,158,11,0.3)' : 'none',
            boxShadow: loading ? 'none' : '0 0 24px rgba(245,158,11,0.25)',
          }}
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-ps-amber border-t-transparent rounded-full animate-spin" />
              Analyzing...
            </>
          ) : (
            <><MdShield /> Analyze</>
          )}
        </button>
      </div>
    </div>
  );
}
