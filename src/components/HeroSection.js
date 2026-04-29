'use client';
import { useEffect, useState } from 'react';
import { Phone, CalendarCheck, ChevronDown, Star, Shield, Award } from 'lucide-react';

export default function HeroSection({ client }) {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 80); return () => clearTimeout(t); }, []);

  const heroImg = client.heroImage || 'https://images.unsplash.com/photo-1588776814546-1ffbb6f5e759?w=1600&q=90&auto=format&fit=crop';

  const credentials = [
    ...(client.credentialLogos?.map(c => ({ label: c.name, icon: 'shield' })) || []),
    ...(client.awards?.map(a => ({ label: a, icon: 'award' })) || []),
  ];

  return (
    <>
      {/* ── HERO ── */}
      <section style={{
        position: 'relative',
        height: '100svh', minHeight: 600, maxHeight: 920,
        overflow: 'hidden',
        display: 'flex', alignItems: 'flex-start',
      }}>
        <img src={heroImg} alt={client.name} style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: 'center 30%', zIndex: 0,
        }} />
        <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(110deg,rgba(8,20,18,0.88) 0%,rgba(8,20,18,0.60) 55%,rgba(8,20,18,0.22) 100%)' }} />
        {/* Clean hard cut at bottom — no gradient bleed */}
        <div style={{ position: 'absolute', top: '15%', right: '10%', zIndex: 1, width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle,rgba(20,184,166,0.20) 0%,transparent 70%)', filter: 'blur(40px)', animation: 'float 9s ease-in-out infinite' }} />

        <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: 'calc(var(--nav-height) + clamp(24px,5vw,60px))', paddingBottom: 40, display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div style={{ maxWidth: 680 }}>
            {client.googleRating && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.18)', borderRadius: 999, padding: '6px 14px', marginBottom: 24, backdropFilter: 'blur(10px)', opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(16px)', transition: 'all 0.7s ease 0.1s' }}>
                <div style={{ display: 'flex', gap: 2 }}>{[1,2,3,4,5].map(i => <Star key={i} size={11} fill="#fbbf24" color="#fbbf24" />)}</div>
                <span style={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.80rem', fontWeight: 500 }}>{client.googleRating} stars · {client.googleReviewCount}+ Google Reviews</span>
              </div>
            )}

            <h1 style={{ color: 'white', fontWeight: 700, lineHeight: 1.08, marginBottom: 18, opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(28px)', transition: 'all 0.8s ease 0.2s' }}>
              {client.name}
              <span style={{ display: 'block', fontStyle: 'italic', fontWeight: 400, fontSize: '0.55em', color: 'var(--accent-light)', marginTop: 8 }}>{client.tagline}</span>
            </h1>

            <p style={{ color: 'rgba(255,255,255,0.80)', fontSize: 'clamp(0.92rem,2vw,1.10rem)', lineHeight: 1.75, maxWidth: 560, marginBottom: 32, opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(22px)', transition: 'all 0.8s ease 0.35s' }}>
              {client.heroSubtitle}
            </p>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(16px)', transition: 'all 0.8s ease 0.5s' }}>
              <a href={client.appointmentUrl} target="_blank" rel="noopener noreferrer" className="btn btn--accent" style={{ padding: '14px 28px' }}>
                <CalendarCheck size={17} /> Schedule Appointment
              </a>
              <a href={`tel:${client.phone}`} className="btn btn--outline-white" style={{ padding: '14px 24px' }}>
                <Phone size={17} /> {client.phone}
              </a>
            </div>
          </div>

          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 5, opacity: 0.5, animation: 'fadeIn 1s ease 1.6s both' }}>
            <span style={{ color: 'white', fontSize: '0.70rem', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Scroll</span>
            <ChevronDown size={16} color="white" style={{ animation: 'float 2s ease-in-out infinite' }} />
          </div>
        </div>
      </section>

      {/* ── DARK STATS + CREDENTIALS BAR ── */}
      <div style={{ background: '#0b1915', borderTop: '1px solid rgba(255,255,255,0.05)' }}>

        {/* Stats row */}
        <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '28px 0' }}>
          <div className="container">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'clamp(24px,5vw,72px)', flexWrap: 'wrap' }}>
              {[
                { value: `${client.yearsInBusiness}+`,                            label: 'Years in Business' },
                { value: `${(client.completedCases/1000).toFixed(1)}k+`,           label: 'Cases Completed' },
                { value: `${(client.happyPatients/1000).toFixed(0)}k+`,            label: 'Happy Patients' },
                { value: `${client.googleRating || 5.0} ★`,                        label: `${client.googleReviewCount || '300'}+ Five-Star Reviews` },
              ].map((stat, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem,2.8vw,2.2rem)', fontWeight: 700, color: 'var(--accent-light)', lineHeight: 1, marginBottom: 5 }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.09em', color: 'rgba(255,255,255,0.40)', textTransform: 'uppercase' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Credentials row — matches the screenshot: pill badges with icons */}
        {credentials.length > 0 && (
          <div style={{ padding: '20px 0' }}>
            <div className="container">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.28)', marginRight: 8, whiteSpace: 'nowrap' }}>
                  Trusted &amp; Accredited
                </span>
                {credentials.map((cred, i) => (
                  <div key={i} style={{
                    display: 'inline-flex', alignItems: 'center', gap: 7,
                    padding: '7px 16px',
                    border: cred.icon === 'award'
                      ? '1px solid rgba(212,175,55,0.30)'
                      : '1px solid rgba(255,255,255,0.12)',
                    borderRadius: 999,
                    background: cred.icon === 'award'
                      ? 'rgba(212,175,55,0.07)'
                      : 'rgba(255,255,255,0.04)',
                    transition: 'border-color 0.2s, background 0.2s',
                  }}>
                    {cred.icon === 'award'
                      ? <Award size={12} style={{ color: '#d4af37', flexShrink: 0 }} />
                      : <Shield size={12} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                    }
                    <span style={{ fontSize: '0.76rem', fontWeight: 500, color: 'rgba(255,255,255,0.60)', whiteSpace: 'nowrap' }}>
                      {cred.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
