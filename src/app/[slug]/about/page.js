import { getClientBySlug } from '../../../../clients.js';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Award, Shield, Users, CheckCircle } from 'lucide-react';

export default async function AboutPage({ params }) {
  const { slug } = await params;
  const client = getClientBySlug(slug);
  if (!client) notFound();

  return (
    <>
      {/* Page Hero */}
      <section style={{
        position: 'relative',
        padding: '80px 0 60px',
        background: 'linear-gradient(135deg, var(--near-black) 0%, var(--primary-dark) 100%)',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 70% 50%, rgba(26,107,138,0.4) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--accent)', border: '1px solid rgba(255,255,255,0.15)' }}>
            Our Practice
          </div>
          <h1 style={{ color: 'white', marginTop: 12 }}>About {client.name}</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 12, maxWidth: 560, fontSize: '1.05rem' }}>
            {client.tagline}
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="section">
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 60,
            alignItems: 'center',
          }}>
            <div style={{ position: 'relative' }}>
              <div style={{
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                aspectRatio: '4/5',
                boxShadow: 'var(--shadow-lg)',
              }}>
                <Image
                  src={client.aboutImage}
                  alt={client.name}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
            <div>
              <h2 style={{ marginBottom: 20 }}>Committed to <em>Excellence</em><br />in Dental Care</h2>
              <div className="divider" style={{ margin: '0 0 24px' }} />
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 24 }}>
                {client.aboutText}
              </p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 20,
                marginBottom: 32,
              }}>
                {[
                  { value: `${client.yearsInBusiness}+`, label: 'Years' },
                  { value: `${(client.completedCases / 1000).toFixed(1)}k+`, label: 'Cases' },
                  { value: `${(client.happyPatients / 1000).toFixed(0)}k+`, label: 'Patients' },
                ].map(s => (
                  <div key={s.label} style={{
                    textAlign: 'center',
                    padding: '20px 12px',
                    background: 'var(--off-white)',
                    borderRadius: 'var(--radius-md)',
                  }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--primary)' }}>
                      {s.value}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {client.awards?.map((award, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10 }}>
                  <Award size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  <span style={{ fontSize: '0.9rem', color: 'var(--text)' }}>{award}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology section */}
      <section id="technology" className="section section--alt">
        <div className="container">
          <div className="section-header">
            <div className="badge">Advanced Technology</div>
            <h2>Cutting-Edge <em>Technology</em></h2>
            <div className="divider" />
            <p>We invest in the latest dental technology to ensure precise diagnoses and comfortable, efficient treatments.</p>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 24,
          }}>
            {[
              { title: 'Digital X-Rays', desc: '90% less radiation than traditional X-rays, with instant digital imaging for faster diagnosis.' },
              { title: '3D CBCT Scanning', desc: 'Full 3D imaging for implant planning, oral surgery, and complex case assessment.' },
              { title: 'Intraoral Cameras', desc: 'See what we see. High-resolution cameras let you view your own dental health in real time.' },
              { title: 'Digital Impressions', desc: 'No more messy impression materials — digital scans create perfectly accurate models.' },
              { title: 'Laser Dentistry', desc: 'Minimally invasive soft tissue procedures with reduced healing time and discomfort.' },
              { title: 'Same-Day Crowns', desc: 'CEREC technology allows us to design and mill crowns in a single appointment.' },
            ].map((tech) => (
              <div key={tech.title} style={{
                background: 'white',
                borderRadius: 'var(--radius-md)',
                padding: '24px',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid rgba(0,0,0,0.05)',
              }}>
                <CheckCircle size={22} style={{ color: 'var(--primary)', marginBottom: 12 }} />
                <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 8 }}>{tech.title}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6 }}>{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ textAlign: 'center', background: 'var(--near-black)', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, rgba(26,107,138,0.3) 0%, transparent 60%)',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ color: 'white', marginBottom: 12 }}>Ready to Experience the Difference?</h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', marginBottom: 32 }}>
            Join thousands of satisfied patients. New patients are always welcome.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={client.appointmentUrl} target="_blank" rel="noopener noreferrer" className="btn btn--accent">
              Book Appointment
            </a>
            <Link href={`/${client.slug}/contact`} className="btn btn--outline-white">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
