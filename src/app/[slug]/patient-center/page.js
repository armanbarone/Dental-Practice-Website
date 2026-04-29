'use client';
import { getClientBySlug } from '../../../../clients.js';
import { notFound } from 'next/navigation';
import { FileText, CreditCard, Star, HelpCircle, Download } from 'lucide-react';

export default async function PatientCenterPage({ params }) {
  const { slug } = await params;
  const client = getClientBySlug(slug);
  if (!client) notFound();

  return (
    <>
      {/* Hero */}
      <section style={{
        padding: '80px 0 60px',
        background: 'linear-gradient(135deg, var(--primary-dark), var(--primary))',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--accent)', border: '1px solid rgba(255,255,255,0.15)' }}>
            Patient Resources
          </div>
          <h1 style={{ color: 'white', marginTop: 12 }}>Patient Center</h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', marginTop: 12, maxWidth: 520 }}>
            Everything you need for your visit — forms, insurance info, financing options, and more.
          </p>
        </div>
      </section>

      {/* New Patients */}
      <section id="new-patients" className="section">
        <div className="container">
          <div className="section-header">
            <div className="badge">First Visit</div>
            <h2>Welcome, <em>New Patients!</em></h2>
            <div className="divider" />
            <p>We love meeting new patients. Here's what to expect on your first visit with us.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
            {[
              { step: '01', title: 'Schedule Your Appointment', desc: 'Call us or book online. Our team will find the best available time for you.' },
              { step: '02', title: 'Complete Your Forms', desc: 'Download and fill out the new patient forms before your visit to save time.' },
              { step: '03', title: 'Your First Visit', desc: 'We\'ll do a thorough exam, take digital X-rays, and discuss your dental health goals.' },
              { step: '04', title: 'Your Treatment Plan', desc: 'We\'ll present you with a personalized treatment plan and discuss all your options.' },
            ].map((step) => (
              <div key={step.step} style={{
                background: 'var(--off-white)',
                borderRadius: 'var(--radius-lg)',
                padding: '28px 24px',
                position: 'relative',
                border: '1px solid rgba(0,0,0,0.05)',
              }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.4rem',
                  fontWeight: 700,
                  color: 'var(--primary)',
                  opacity: 0.15,
                  lineHeight: 1,
                  marginBottom: 16,
                }}>
                  {step.step}
                </div>
                <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 10, fontSize: '1.05rem' }}>{step.title}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.65 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Forms */}
      <section id="forms" className="section section--alt">
        <div className="container">
          <div className="section-header">
            <div className="badge">Patient Forms</div>
            <h2>Download Your <em>Forms</em></h2>
            <div className="divider" />
            <p>Save time at your appointment by completing these forms ahead of your visit.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, maxWidth: 900, margin: '0 auto' }}>
            {client.patientForms.map((form) => (
              <a key={form.name} href={form.url} style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '20px 24px',
                background: 'white',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid rgba(0,0,0,0.06)',
                textDecoration: 'none',
                transition: 'all 0.25s',
                color: 'var(--text)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.borderColor = 'var(--primary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.06)'; }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 10,
                  background: 'rgba(26,107,138,0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--primary)', flexShrink: 0,
                }}>
                  <FileText size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{form.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>PDF Download</div>
                </div>
                <Download size={16} style={{ color: 'var(--primary)' }} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section id="insurance" className="section">
        <div className="container">
          <div className="section-header">
            <div className="badge">Insurance & Financing</div>
            <h2>We Accept Most <em>Insurance Plans</em></h2>
            <div className="divider" />
            <p>We work with a wide range of insurance providers and offer flexible financing options so care is always accessible.</p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginBottom: 48 }}>
            {client.insurance.map((ins) => (
              <div key={ins} style={{
                padding: '10px 20px',
                background: 'var(--off-white)',
                borderRadius: 999,
                border: '1px solid rgba(0,0,0,0.08)',
                fontSize: '0.88rem',
                fontWeight: 500,
                color: 'var(--text)',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--primary)' }} />
                {ins}
              </div>
            ))}
          </div>

          <div style={{
            background: 'linear-gradient(135deg, var(--primary-dark), var(--primary))',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(32px, 5vw, 48px)',
            textAlign: 'center',
            color: 'white',
          }}>
            <CreditCard size={40} style={{ margin: '0 auto 16px', opacity: 0.9 }} />
            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>Flexible Financing Available</h3>
            <p style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 500, margin: '0 auto 24px' }}>
              We offer 0% interest financing through CareCredit and Sunbit. Don't let cost be a barrier to the care you deserve.
            </p>
            <a href={`/${slug}/contact`} className="btn btn--accent">
              Ask About Financing
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
