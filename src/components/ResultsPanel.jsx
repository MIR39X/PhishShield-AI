import React from 'react';
import ThreatGauge from './ThreatGauge';
import VerdictBadge from './VerdictBadge';
import IndicatorCards from './IndicatorCards';
import AttackerGoalBox from './AttackerGoalBox';
import UserActionPanel from './UserActionPanel';

export default function ResultsPanel({ result }) {
  return (
    <div className="space-y-4 fade-up">
      <div className="flex flex-col sm:flex-row gap-4">
        <ThreatGauge score={result.threat_score} />
        <div className="flex-1 flex flex-col gap-3">
          <VerdictBadge verdict={result.verdict} />
          {result.attack_technique && (
            <div className="bg-ps-card border border-ps-border rounded-2xl p-4 flex-1">
              <p className="text-xs text-ps-muted uppercase tracking-widest font-mono mb-1.5">Attack Technique</p>
              <p className="text-ps-text font-semibold text-sm">{result.attack_technique}</p>
            </div>
          )}
        </div>
      </div>

      {result.indicators?.length > 0 && <IndicatorCards indicators={result.indicators} />}
      {result.attackers_goal && <AttackerGoalBox goal={result.attackers_goal} />}
      {result.user_action && <UserActionPanel action={result.user_action} />}

      {result.vtData && (
        <div className="bg-ps-card border border-ps-border rounded-2xl p-5">
          <p className="text-xs text-ps-muted uppercase tracking-widest font-mono mb-4">
            VirusTotal · {result.vtData.total} engines
          </p>
          <div className="flex gap-8">
            {[
              { val: result.vtData.malicious,  label: 'Malicious',  color: '#ef4444' },
              { val: result.vtData.suspicious, label: 'Suspicious', color: '#f59e0b' },
              { val: result.vtData.harmless,   label: 'Harmless',   color: '#22c55e' },
            ].map(({ val, label, color }) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-black" style={{ color }}>{val}</div>
                <div className="text-xs text-ps-muted font-mono">{label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
