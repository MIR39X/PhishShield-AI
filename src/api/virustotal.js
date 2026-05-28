import axios from 'axios';

const VT_BASE = 'https://www.virustotal.com/api/v3';

function vtMaliciousToScore(malicious, total) {
  if (!total || malicious === 0) return 0;
  const ratio = malicious / total;
  if (ratio < 0.05) return 30;
  if (ratio < 0.15) return 60;
  if (ratio < 0.30) return 80;
  return 95;
}

export async function scanURL(url) {
  const headers = { 'x-apikey': process.env.REACT_APP_VT_KEY };

  // Step 1: Submit URL for scanning
  const submitRes = await axios.post(
    `${VT_BASE}/urls`,
    `url=${encodeURIComponent(url)}`,
    { headers: { ...headers, 'Content-Type': 'application/x-www-form-urlencoded' } }
  );

  const analysisId = submitRes.data.data.id;

  // Step 2: Poll for results (wait up to 15s)
  let stats = null;
  for (let i = 0; i < 5; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    const report = await axios.get(`${VT_BASE}/analyses/${analysisId}`, { headers });
    const status = report.data.data.attributes.status;
    if (status === 'completed') {
      stats = report.data.data.attributes.stats;
      break;
    }
  }

  if (!stats) throw new Error('VT scan timed out');

  const total = Object.values(stats).reduce((a, b) => a + b, 0);
  return {
    malicious: stats.malicious || 0,
    suspicious: stats.suspicious || 0,
    harmless: stats.harmless || 0,
    total,
    score: vtMaliciousToScore(stats.malicious || 0, total),
  };
}
