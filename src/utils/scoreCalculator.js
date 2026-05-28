export function mergeScores(aiScore, vtScore) {
  const merged = Math.round(aiScore * 0.7 + vtScore * 0.3);
  // If VT flags strongly malicious, enforce minimum
  if (vtScore >= 80 && merged < 75) return 75;
  return Math.min(100, merged);
}

export function getScoreColor(score) {
  if (score <= 40) return { text: 'text-cyber-green', bg: 'bg-green-900/30', border: 'border-cyber-green' };
  if (score <= 70) return { text: 'text-cyber-yellow', bg: 'bg-yellow-900/30', border: 'border-cyber-yellow' };
  return { text: 'text-cyber-red', bg: 'bg-red-900/30', border: 'border-cyber-red' };
}

export function getVerdictColor(verdict) {
  if (verdict === 'Safe') return 'bg-green-900/40 text-cyber-green border-cyber-green';
  if (verdict === 'Suspicious') return 'bg-yellow-900/40 text-cyber-yellow border-cyber-yellow';
  return 'bg-red-900/40 text-cyber-red border-cyber-red';
}
