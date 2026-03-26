'use client';

import { useState } from 'react';

function JoinModal({ onClose }: { onClose: () => void }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (firstName.trim() && lastName.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overlay-backdrop"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="animate-fade-in bg-white rounded-lg shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        {/* Modal Header */}
        <div
          className="px-6 py-5 text-center"
          style={{ background: 'linear-gradient(135deg, #156a31 0%, #0e4d23 100%)' }}
        >
          {/* Crest */}
          <div className="mx-auto mb-3 w-16 h-16 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.3)' }}
          >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 2L20 8H24L20 14L24 20H20L16 26L12 20H8L12 14L8 8H12L16 2Z" fill="#C5A34D" />
              <path d="M16 8L18 12H20L18 16L20 20H18L16 24L14 20H12L14 16L12 12H14L16 8Z" fill="white" fillOpacity="0.3" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-white" style={{ fontFamily: 'var(--font-serif)' }}>
            Join the Association
          </h2>
          <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.8)' }}>
            Toujours Pr&#234;t &mdash; Always Ready
          </p>
        </div>

        {/* Modal Body */}
        <div className="px-6 py-6">
          {!submitted ? (
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-cavalry-text)' }}>
                  First Name
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Enter your first name"
                  required
                  className="w-full px-4 py-3 rounded-md text-sm outline-none transition-all"
                  style={{
                    border: '1px solid #ccc',
                    color: 'var(--color-cavalry-text)',
                    background: '#fafafa',
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#156a31'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#ccc'}
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-cavalry-text)' }}>
                  Last Name
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Enter your last name"
                  required
                  className="w-full px-4 py-3 rounded-md text-sm outline-none transition-all"
                  style={{
                    border: '1px solid #ccc',
                    color: 'var(--color-cavalry-text)',
                    background: '#fafafa',
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = '#156a31'}
                  onBlur={(e) => e.currentTarget.style.borderColor = '#ccc'}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-md text-white font-semibold text-sm tracking-wide transition-all cursor-pointer"
                style={{ background: '#156a31' }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#0e4d23'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#156a31'}
              >
                JOIN
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full mt-3 py-2 text-sm cursor-pointer"
                style={{ color: '#999' }}
              >
                Cancel
              </button>
            </form>
          ) : (
            /* ── Welcome Message ── */
            <div className="text-center py-4 animate-fade-in">
              <div className="mx-auto mb-4 w-20 h-20 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(21,106,49,0.1)' }}
              >
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="20" cy="20" r="18" stroke="#156a31" strokeWidth="2" fill="none" />
                  <path d="M12 20L18 26L28 14" stroke="#156a31" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-serif)', color: '#156a31' }}>
                Welcome to the<br />2nd Cavalry Association
              </h3>
              <p className="text-sm mb-1" style={{ color: 'var(--color-cavalry-text)' }}>
                {firstName} {lastName}, you are now part of a legacy<br />that spans 190 years.
              </p>
              <p className="text-xs mt-3" style={{ color: '#999' }}>
                Continuous active duty since May 23, 1836
              </p>

              <button
                onClick={onClose}
                className="mt-6 px-8 py-2.5 rounded-md text-white text-sm font-semibold cursor-pointer transition-all"
                style={{ background: '#156a31' }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#0e4d23'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#156a31'}
              >
                Continue
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [showJoin, setShowJoin] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* ═══════ HEADER / NAV BAR ═══════ */}
      <header
        className="w-full"
        style={{
          background: '#ffffff',
          borderBottom: '3px solid #156a31',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}
      >
        <div className="max-w-[1320px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Crest icon */}
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: '#156a31' }}
            >
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 2L20 8H24L20 14L24 20H20L16 26L12 20H8L12 14L8 8H12L16 2Z" fill="#C5A34D" />
                <path d="M16 8L18 12H20L18 16L20 20H18L16 24L14 20H12L14 16L12 12H14L16 8Z" fill="white" fillOpacity="0.3" />
              </svg>
            </div>
            <div>
              <h1
                className="text-xl md:text-2xl font-bold leading-tight"
                style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-cavalry-text)' }}
              >
                2nd Cavalry Association
              </h1>
              <p className="text-xs tracking-widest uppercase" style={{ color: '#156a31', fontWeight: 600 }}>
                Toujours Pr&#234;t &mdash; Always Ready
              </p>
            </div>
          </div>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium hover:underline" style={{ color: 'var(--color-cavalry-text)' }}>Home</a>
            <a href="#" className="text-sm font-medium hover:underline" style={{ color: 'var(--color-cavalry-text)' }}>History</a>
            <a href="#" className="text-sm font-medium hover:underline" style={{ color: 'var(--color-cavalry-text)' }}>Reunions</a>
            <a href="#" className="text-sm font-medium hover:underline" style={{ color: 'var(--color-cavalry-text)' }}>Donate</a>
          </nav>
        </div>
      </header>

      {/* ═══════ HERO SECTION ═══════ */}
      <main className="flex-1">
        <section
          className="relative flex items-center justify-center text-center"
          style={{
            minHeight: '85vh',
            background: 'linear-gradient(160deg, #0e1a0e 0%, #1a3318 30%, #0f2810 60%, #0a1208 100%)',
          }}
        >
          {/* Background texture overlay */}
          <div className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C5A34D'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          {/* Gold accent line at top */}
          <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'linear-gradient(90deg, transparent 20%, #C5A34D 50%, transparent 80%)' }} />

          <div className="relative z-10 max-w-3xl mx-auto px-6 py-20">
            {/* Decorative cavalry crest */}
            <div className="mx-auto mb-8 w-28 h-28 rounded-full flex items-center justify-center"
              style={{
                background: 'rgba(197,163,77,0.08)',
                border: '2px solid rgba(197,163,77,0.25)',
                boxShadow: '0 0 60px rgba(197,163,77,0.1)',
              }}
            >
              <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M26 4L32 13H38L32 22L38 31H32L26 40L20 31H14L20 22L14 13H20L26 4Z" fill="#C5A34D" />
                <path d="M26 12L29 18H32L29 24L32 30H29L26 36L23 30H20L23 24L20 18H23L26 12Z" fill="white" fillOpacity="0.15" />
                <line x1="10" y1="44" x2="42" y2="44" stroke="#C5A34D" strokeWidth="1" />
                <line x1="14" y1="47" x2="38" y2="47" stroke="#C5A34D" strokeWidth="0.5" opacity="0.5" />
              </svg>
            </div>

            {/* Motto */}
            <p className="text-xs tracking-[0.4em] uppercase mb-6 font-semibold"
              style={{ color: '#C5A34D' }}
            >
              Toujours Pr&#234;t &mdash; Always Ready
            </p>

            {/* Headline */}
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
              style={{ fontFamily: 'var(--font-serif)', color: '#ffffff' }}
            >
              Welcome to the<br />
              <span style={{ color: '#C5A34D' }}>Second Cavalry</span><br />
              Association
            </h2>

            {/* Subhead */}
            <p className="text-base md:text-lg mb-3" style={{ color: 'rgba(255,255,255,0.7)' }}>
              America&apos;s oldest continuously active mounted regiment.
            </p>
            <p className="text-sm mb-10" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Organized May 23, 1836 &mdash; 190 years of continuous active duty
            </p>

            {/* Divider */}
            <div className="flex items-center justify-center gap-4 mb-10">
              <div className="h-px w-16" style={{ background: 'rgba(197,163,77,0.3)' }} />
              <span style={{ color: '#C5A34D', fontSize: 18 }}>&#9733;</span>
              <div className="h-px w-16" style={{ background: 'rgba(197,163,77,0.3)' }} />
            </div>

            {/* JOIN BUTTON */}
            <button
              onClick={() => setShowJoin(true)}
              className="px-14 py-4 rounded text-white text-lg font-bold tracking-wider cursor-pointer transition-all"
              style={{
                background: '#156a31',
                boxShadow: '0 4px 20px rgba(21,106,49,0.4)',
                letterSpacing: '0.15em',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#C5A34D';
                e.currentTarget.style.boxShadow = '0 4px 25px rgba(197,163,77,0.5)';
                e.currentTarget.style.color = '#1a1a1a';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#156a31';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(21,106,49,0.4)';
                e.currentTarget.style.color = '#ffffff';
              }}
            >
              JOIN
            </button>

            <p className="text-xs mt-4" style={{ color: 'rgba(255,255,255,0.3)' }}>
              No dues required &middot; Open to all who served with the 2nd Cavalry
            </p>
          </div>

          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-24"
            style={{ background: 'linear-gradient(to top, #0a1208 0%, transparent 100%)' }}
          />
        </section>

        {/* ═══════ INFO STRIP ═══════ */}
        <section style={{ background: '#0a1208' }}>
          <div className="max-w-[1320px] mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: '190', label: 'Years of Service' },
              { num: '4,377', label: 'Members' },
              { num: '18', label: 'Medal of Honor Recipients' },
              { num: '1836', label: 'Organized' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'var(--font-serif)', color: '#C5A34D' }}>
                  {stat.num}
                </p>
                <p className="text-xs mt-1 tracking-wide uppercase" style={{ color: 'rgba(255,255,255,0.45)' }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ═══════ FOOTER ═══════ */}
      <footer
        className="text-center py-8 px-6"
        style={{ background: '#0a1208', borderTop: '1px solid rgba(255,255,255,0.08)' }}
      >
        <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
          &copy; 2026 Second Cavalry Association &middot; Nation&apos;s oldest unit-specific veterans&apos; organization &middot; Est. 1899
        </p>
      </footer>

      {/* ═══════ JOIN MODAL ═══════ */}
      {showJoin && <JoinModal onClose={() => setShowJoin(false)} />}
    </div>
  );
}
