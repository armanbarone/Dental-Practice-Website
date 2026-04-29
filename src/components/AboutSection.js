'use client';
import { useEffect, useRef } from 'react';
import { CheckCircle } from 'lucide-react';

/* 
  CredentialsBand: text-based credential names styled as proper logo-like badges.
  No <img> tags that can fail. Looks clean and consistent.
  Background continues the cream → white flow from CallbackSection.
*/
export function CredentialsBand({ client }) {
  const names = client.credentialLogos?.length
    ? client.credentialLogos.map(c => c.name)
    : [
        'Canadian Dental Association',
        'College of Dental Surgeons',
        'Invisalign Diamond Provider',
        'Super Doctors',
        'Top Doctors Magazine',
      ];

  return (
    <section style={{
      background: 'linear-gradient(180deg, #f0faf8 0%, #ffffff 100%)',
      padding: '52px 0 44px',
    }}>
      <div className="container" style={{ textAlign:'center' }}>
        <p style={{
          fontSize:'0.70rem', fontWeight:700, letterSpacing:'0.18em',
          textTransform:'uppercase', color:'var(--text-muted)', marginBottom:32,
        }}>
          Trusted &amp; Accredited By
        </p>
        <div style={{
          display:'flex', alignItems:'center', justifyContent:'center',
          gap:'clamp(16px,4vw,52px)', flexWrap:'wrap',
        }}>
          {names.map((name, i) => (
            <div key={i} style={{
              opacity: 0.45,
              transition: 'opacity 0.2s',
              cursor: 'default',
              textAlign: 'center',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.72'}
            onMouseLeave={e => e.currentTarget.style.opacity = '0.45'}
            >
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(0.68rem, 1.2vw, 0.82rem)',
                fontWeight: 700,
                letterSpacing: '0.05em',
                color: '#444',
                lineHeight: 1.3,
                maxWidth: 120,
              }}>
                {name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSection({ client }) {
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.querySelectorAll('.reveal').forEach((el, i) => {
          el.style.transitionDelay = `${i * 0.1}s`;
          el.classList.add('visible');
        });
      });
    }, { threshold: 0.12 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const aboutImg = client.aboutImage || 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=900&q=85&auto=format&fit=crop';

  return (
    /* Seamless white — no gap, no colour change from credentials band */
    <section ref={ref} style={{ background:'white', padding:'72px 0 80px', overflow:'hidden' }}>
      <div className="container">
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(300px,1fr))', gap:'56px', alignItems:'center' }}>

          <div className="reveal" style={{ position:'relative' }}>
            <div style={{ borderRadius:'var(--radius-xl)', overflow:'hidden', aspectRatio:'4/5', boxShadow:'var(--shadow-lg)' }}>
              <img src={aboutImg} alt={client.name} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
            </div>
            <div style={{ position:'absolute', bottom:-16, right:-16, background:'white', borderRadius:'var(--radius-md)', padding:'16px 20px', boxShadow:'var(--shadow-lg)', display:'flex', gap:12, alignItems:'center' }}>
              <div style={{ width:40,height:40,borderRadius:'50%',background:'linear-gradient(135deg,var(--primary),var(--accent))',display:'flex',alignItems:'center',justifyContent:'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
              </div>
              <div>
                <div style={{ fontFamily:'var(--font-display)', fontSize:'1.3rem', fontWeight:700, color:'var(--primary)', lineHeight:1 }}>{(client.happyPatients/1000).toFixed(0)}k+</div>
                <div style={{ fontSize:'0.73rem', color:'var(--text-muted)', marginTop:2 }}>Happy Patients</div>
              </div>
            </div>
            <div style={{ position:'absolute', top:-10, left:-10, width:68, height:68, borderRadius:'50%', border:'3px solid var(--accent)', opacity:0.3 }} />
          </div>

          <div>
            <div className="badge reveal">About Our Practice</div>
            <h2 className="reveal" style={{ marginBottom:16 }}>Expert Care,<br /><em>Exceptional</em> Experience</h2>
            <div className="divider reveal" style={{ margin:'0 0 20px' }} />
            <p className="reveal" style={{ color:'var(--text-muted)', fontSize:'1rem', marginBottom:22 }}>{client.aboutText}</p>
            <div className="reveal" style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:28 }}>
              {[
                `${client.yearsInBusiness}+ years serving ${client.city}`,
                `${(client.completedCases/1000).toFixed(1)}k+ successful treatments`,
                'State-of-the-art digital technology',
                'Accepting most major insurance plans',
              ].map((item,i) => (
                <div key={i} style={{ display:'flex', alignItems:'center', gap:10 }}>
                  <div style={{ width:20,height:20,borderRadius:'50%',background:'var(--mint)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
                    <CheckCircle size={12} style={{ color:'var(--primary)' }} />
                  </div>
                  <span style={{ fontSize:'0.92rem', color:'var(--text)' }}>{item}</span>
                </div>
              ))}
            </div>
            <div className="reveal" style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
              <a href={`/${client.slug}/about`} className="btn btn--primary">Learn About Us</a>
              <a href={`/${client.slug}/contact`} className="btn btn--outline">Get in Touch</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
