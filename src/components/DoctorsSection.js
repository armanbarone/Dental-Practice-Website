'use client';
import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

/*
  SIOS-style minimal doctor layout:
  - Round photo circles (not giant rectangles)
  - Name in caps below
  - Credentials subtitle
  - Read More link with underline
  - Clean white background, lots of breathing room
*/
export default function DoctorsSection({ client }) {
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.querySelectorAll('.reveal').forEach((el, i) => {
          el.style.transitionDelay = `${i * 0.12}s`;
          el.classList.add('visible');
        });
      });
    }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section" ref={ref} style={{ background: 'white' }}>
      <div className="container">
        <div className="section-header reveal">
          <h2>Meet Our <em>Doctors</em></h2>
          <div className="divider" />
        </div>

        {/* Grid — matches SIOS: round photos centred, spaced horizontally */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${Math.min(client.doctors.length, 4)}, 1fr)`,
          gap: '40px 24px',
          justifyItems: 'center',
        }} className="docs-grid">
          {client.doctors.map((doc) => (
            <div key={doc.name} className="reveal" style={{ textAlign: 'center', maxWidth: 240, width: '100%' }}>
              {/* Round photo */}
              <div style={{
                width: 'clamp(150px, 20vw, 200px)',
                height: 'clamp(150px, 20vw, 200px)',
                borderRadius: '50%',
                overflow: 'hidden',
                margin: '0 auto 22px',
                background: 'var(--mint)',
                boxShadow: '0 6px 24px rgba(15,118,110,0.15)',
                border: '4px solid white',
                outline: '2px solid var(--light-gray)',
                transition: 'box-shadow 0.3s, outline-color 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 10px 36px rgba(15,118,110,0.25)'; e.currentTarget.style.outlineColor = 'var(--accent)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 6px 24px rgba(15,118,110,0.15)'; e.currentTarget.style.outlineColor = 'var(--light-gray)'; }}
              >
                <img
                  src={doc.image}
                  alt={doc.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
                />
              </div>

              {/* Name — uppercase caps like SIOS */}
              <div style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.82rem',
                fontWeight: 700,
                letterSpacing: '0.10em',
                textTransform: 'uppercase',
                color: 'var(--near-black)',
                marginBottom: 6,
              }}>
                {doc.name}
              </div>

              {/* Credentials */}
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: 14 }}>
                {doc.credentials}
              </div>

              {/* Read More — underlined link like SIOS */}
              <a
                href={`/${client.slug}/doctors`}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  color: 'var(--primary)', fontSize: '0.78rem', fontWeight: 600,
                  letterSpacing: '0.06em', textTransform: 'uppercase',
                  textDecoration: 'underline', textUnderlineOffset: 3,
                }}
              >
                Read More <ArrowRight size={12} />
              </a>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) { .docs-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 480px) { .docs-grid { grid-template-columns: repeat(2,1fr) !important; } }
      `}</style>
    </section>
  );
}
