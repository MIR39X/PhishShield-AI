import React, { useEffect } from 'react';
import { MdArrowForward, MdShield, MdPsychology, MdSpeed, MdLink } from 'react-icons/md';

const features = [
  { icon: MdShield,     title: 'Threat Score',     desc: 'A 0–100 risk rating that tells you exactly how dangerous something is.' },
  { icon: MdPsychology, title: "Attacker's Goal",  desc: 'We explain what the attacker wanted — your money, credentials, or data.' },
  { icon: MdLink,       title: 'Live URL Scan',     desc: 'Every URL is scanned against VirusTotal\'s 70+ engine database in real time.' },
  { icon: MdSpeed,      title: 'Instant Results',  desc: 'Analysis in under 3 seconds. Powered by AI.' },
];

// Hook: reveal elements when they scroll into view
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('revealed'); }),
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function LandingPage({ onEnter }) {
  useReveal();

  return (
    <div className="min-h-screen bg-ps-bg text-ps-text overflow-x-hidden">

      {/* ── Nav ── */}
      <nav className="flex items-center justify-between px-5 sm:px-10 py-5 border-b border-ps-border sticky top-0 z-50 bg-ps-bg/90 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-ps-amber rounded-sm" />
          <span className="font-black text-base tracking-tight">PhishShield</span>
        </div>
        <button
          onClick={onEnter}
          className="text-sm text-ps-muted hover:text-ps-text transition-colors duration-200 flex items-center gap-1 group"
        >
          Launch App
          <MdArrowForward className="group-hover:translate-x-0.5 transition-transform duration-200" />
        </button>
      </nav>

      {/* ── Hero ── */}
      <section className="max-w-5xl mx-auto px-5 sm:px-10 pt-16 sm:pt-24 pb-16">

        {/* Headline — scales with viewport, stays on one line */}
        <h1 className="fade-up-1 font-black leading-none tracking-tighter mb-6 whitespace-nowrap"
          style={{ fontSize: 'clamp(2.8rem, 10vw, 8.5rem)' }}>
          <span className="text-ps-text">Phish</span>
          <span className="text-amber-gradient">Shield</span>
          <span className="text-ps-text"> AI</span>
        </h1>

        {/* Tagline */}
        <p className="fade-up-2 font-semibold text-ps-muted leading-snug mb-3"
          style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)' }}>
          Know the threat.{' '}
          <span className="text-ps-text">Know the attacker.</span>
        </p>

        {/* Subtext */}
        <p className="fade-up-3 text-sm sm:text-base text-ps-muted max-w-md leading-relaxed mb-10">
          Paste any suspicious email or URL — get the threat score, red flags,
          attack technique, and exactly what the attacker was trying to steal.
        </p>

        {/* CTA */}
        <div className="fade-up-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button
            onClick={onEnter}
            className="cta-btn group flex items-center gap-3 bg-ps-amber text-ps-bg font-bold px-7 py-3.5 rounded-xl text-sm tracking-wide transition-all duration-300 hover:bg-ps-amber-light hover:scale-[1.03] active:scale-95"
            style={{ boxShadow: '0 4px 24px rgba(245,158,11,0.25)' }}
          >
            Analyze a Threat
            <MdArrowForward className="group-hover:translate-x-1 transition-transform duration-200" />
          </button>
          <span className="text-xs text-ps-muted font-mono">Free · No account needed</span>
        </div>

        <div className="fade-up-5 mt-16 sm:mt-20 border-t border-ps-border" />
      </section>

      {/* ── Features ── */}
      <section className="max-w-5xl mx-auto px-5 sm:px-10 pb-16">
        <p data-reveal className="reveal-text text-xs text-ps-muted uppercase tracking-widest font-mono mb-6">What you get</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} data-reveal
              className="reveal-card glass rounded-2xl p-5 sm:p-6 border border-ps-border hover:border-ps-border2 hover:-translate-y-1 transition-all duration-300 cursor-default">
              <div className="w-8 h-8 bg-amber-500/10 border border-amber-500/20 rounded-lg flex items-center justify-center mb-4">
                <Icon className="text-ps-amber" />
              </div>
              <h3 className="font-bold text-ps-text mb-1.5 text-sm sm:text-base">{title}</h3>
              <p className="text-xs sm:text-sm text-ps-muted leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="max-w-5xl mx-auto px-5 sm:px-10 pb-16">
        <div data-reveal className="reveal-card border border-ps-border rounded-2xl p-6 sm:p-8">
          <p className="text-xs text-ps-muted uppercase tracking-widest font-mono mb-6 sm:mb-8">How it works</p>
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-0">
            {[
              { n: '01', label: 'Paste',   desc: 'Drop in the suspicious email or URL' },
              { n: '02', label: 'Analyze', desc: 'AI + VirusTotal scan in under 3s'    },
              { n: '03', label: 'Decide',  desc: 'Get the score, motive, and next step' },
            ].map(({ n, label, desc }) => (
              <div key={n}
                className="flex-1 flex items-start gap-4 sm:px-6 first:pl-0 last:pr-0 border-l-0 sm:border-l border-ps-border first:border-l-0">
                <span className="text-xl sm:text-2xl font-black text-amber-gradient font-mono flex-shrink-0">{n}</span>
                <div>
                  <p className="font-bold text-ps-text text-sm sm:text-base mb-1">{label}</p>
                  <p className="text-xs text-ps-muted leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section data-reveal className="reveal-card max-w-5xl mx-auto px-5 sm:px-10 pb-20 text-center">
        <h2 className="font-black mb-3 leading-tight" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.5rem)' }}>
          Don't click that link.
        </h2>
        <p className="text-ps-muted mb-7 text-sm">Let the AI tell you if it's safe first.</p>
        <button
          onClick={onEnter}
          className="inline-flex items-center gap-2 bg-ps-amber text-ps-bg font-bold px-8 py-3.5 rounded-xl text-sm tracking-wide hover:bg-ps-amber-light hover:scale-[1.03] active:scale-95 transition-all duration-300"
          style={{ boxShadow: '0 4px 24px rgba(245,158,11,0.2)' }}
        >
          Analyze Now <MdArrowForward />
        </button>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-ps-border px-5 sm:px-10 py-5 flex flex-col sm:flex-row items-center gap-2 justify-between text-xs text-ps-muted font-mono">
        <span>PhishShield AI · Built by Arsal · FAST NUCES</span>
        <span>lablab.ai Hackathon 2026</span>
      </footer>
    </div>
  );
}
