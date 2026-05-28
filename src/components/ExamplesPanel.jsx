import React, { useState } from 'react';
import { MdExpandMore, MdExpandLess } from 'react-icons/md';

const SAMPLES = [
  { label: 'PayPal Phishing', tag: 'Credential Theft', color: '#ef4444', content: `From: security@paypa1-support.com\nReply-To: noreply@paypa1-helpdesk.net\nSubject: URGENT: Your PayPal account has been limited\n\nDear Valued Customer,\n\nWe have noticed unusual activity on your PayPal account and have temporarily limited your access.\n\nTo restore full access, you must verify your information within 24 hours or your account will be permanently suspended.\n\nClick here to verify: http://paypa1-secure-login.com/verify?ref=8472\n\nYou will need to provide:\n- Full name and date of birth\n- Credit card number and CVV\n- Social Security Number\n- Current password\n\nPayPal Security Team` },
  { label: 'CEO Fraud', tag: 'Wire Fraud', color: '#f59e0b', content: `From: ceo.johnson@company-corp.net\nSubject: Urgent Wire Transfer Needed\n\nHi,\n\nI'm in a board meeting and need you to process an urgent wire transfer immediately. This is time-sensitive and confidential.\n\nTransfer $47,500 to:\nAccount Name: Global Trade Partners Ltd\nBank: HSBC International\nAccount: 8834729104\n\nI'll explain when out of the meeting.\n\nThanks,\nRobert Johnson\nCEO` },
  { label: 'Safe Newsletter', tag: 'Safe', color: '#22c55e', content: `From: newsletter@spotify.com\nReply-To: newsletter@spotify.com\nSubject: Your 2024 Wrapped is here\n\nHi there,\n\nYour 2024 Spotify Wrapped is ready.\n\nTop Artist: Arctic Monkeys\nMinutes Listened: 12,847\n\nView Your Wrapped → spotify.com/wrapped\n\nUnsubscribe | Privacy Policy\n© 2024 Spotify AB, Stockholm, Sweden` },
];

export default function ExamplesPanel({ onSelect }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-ps-card border border-ps-border rounded-2xl overflow-hidden">
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-2 px-5 py-4 text-sm text-ps-muted hover:text-ps-text transition-colors">
        <span className="font-medium">Try a pre-loaded example</span>
        <span className="ml-auto text-xs bg-ps-bg border border-ps-border px-2 py-0.5 rounded-full font-mono">
          {SAMPLES.length}
        </span>
        {open ? <MdExpandLess /> : <MdExpandMore />}
      </button>
      {open && (
        <div className="border-t border-ps-border p-2 space-y-1">
          {SAMPLES.map((s) => (
            <button key={s.label}
              onClick={() => { onSelect(s.content); setOpen(false); }}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-ps-bg transition-colors text-left">
              <span className="text-sm text-ps-text font-medium">{s.label}</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded border"
                style={{ color: s.color, borderColor: s.color + '30', background: s.color + '10' }}>
                {s.tag}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
