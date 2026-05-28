import React, { useState } from 'react';
import { MdArrowBack } from 'react-icons/md';
import InputTabs from './InputTabs';
import ResultsPanel from './ResultsPanel';
import ExamplesPanel from './ExamplesPanel';
import { analyzePhishing } from '../api/openrouter';
import { scanURL } from '../api/virustotal';
import { mergeScores } from '../utils/scoreCalculator';

export default function AnalyzerPage({ onBack }) {
  const [activeTab, setActiveTab] = useState('email');
  const [input, setInput]         = useState('');
  const [loading, setLoading]     = useState(false);
  const [result, setResult]       = useState(null);
  const [error, setError]         = useState(null);

  const handleAnalyze = async () => {
    if (!input.trim()) { setError('Paste an email or enter a URL first.'); return; }
    setLoading(true); setError(null); setResult(null);
    try {
      const aiResult = await analyzePhishing(input);
      let finalResult = { ...aiResult };
      if (activeTab === 'url') {
        try {
          const vtData = await scanURL(input.trim());
          finalResult.vtData = vtData;
          finalResult.threat_score = mergeScores(aiResult.threat_score, vtData.score);
        } catch { /* VT failed — AI score stands */ }
      }
      const history = JSON.parse(localStorage.getItem('phishshield_history') || '[]');
      localStorage.setItem('phishshield_history',
        JSON.stringify([{ id: Date.now(), inputType: activeTab, inputPreview: input.slice(0, 60), result: finalResult }, ...history].slice(0, 5)));
      console.log('AI Result:', finalResult);
      setResult(finalResult);
    } catch (err) {
      setError(err.message || 'Analysis failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ps-bg text-ps-text">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 sm:px-12 py-5 border-b border-ps-border">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-ps-amber rounded-sm" />
          <span className="font-black tracking-tight">PhishShield</span>
        </div>
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs text-ps-muted hover:text-ps-text transition-colors"
        >
          <MdArrowBack /> Back
        </button>
      </div>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-5">
        <div className="fade-up">
          <h2 className="text-2xl font-black mb-1">Analyze a Threat</h2>
          <p className="text-sm text-ps-muted">Paste an email or URL — get results in seconds.</p>
        </div>

        <div className="fade-up-1">
          <InputTabs
            activeTab={activeTab} setActiveTab={setActiveTab}
            input={input} setInput={setInput}
            onAnalyze={handleAnalyze} loading={loading}
          />
        </div>

        {error && (
          <div className="fade-up glass border border-red-500/30 text-red-400 rounded-xl p-4 text-sm">
            ⚠ {error}
          </div>
        )}

        {result && <ResultsPanel result={result} />}

        <div className="fade-up-2">
          <ExamplesPanel onSelect={(text) => { setInput(text); setActiveTab('email'); setResult(null); }} />
        </div>
      </main>
    </div>
  );
}
