import { getClientBySlug } from '../../../../clients.js';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

export default async function DoctorsPage({ params }) {
  const { slug } = await params;
  const client = getClientBySlug(slug);
  if (!client) notFound();

  return (
    <>
      {/* Hero */}
      <section style={{
        padding: '80px 0 60px',
        background: 'linear-gradient(135deg, var(--near-black), var(--primary-dark))',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 30% 50%, rgba(212,175,55,0.15) 0%, transparent 60%)',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--accent)', border: '1px solid rgba(255,255,255,0.15)' }}>
            Our Team
          </div>
          <h1 style={{ color: 'white', marginTop: 12 }}>Meet Our Doctors</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 12, maxWidth: 560 }}>
            Highly trained, deeply compassionate — our dental team is here to serve you.
          </p>
        </div>
      </section>

      {/* Doctors */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
            {client.doctors.map((doctor, i) => (
              <div key={doctor.name} style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 48,
                alignItems: 'center',
                flexDirection: i % 2 === 1 ? 'row-reverse' : 'row',
              }}>
                {/* Photo */}
                <div style={{
                  order: i % 2 === 1 ? 1 : 0,
                  position: 'relative',
                }}>
                  <div style={{
                    borderRadius: 'var(--radius-xl)',
                    overflow: 'hidden',
                    aspectRatio: '3/4',
                    boxShadow: 'var(--shadow-lg)',
                    maxWidth: 420,
                    margin: '0 auto',
                  }}>
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      fill
                      style={{ objectFit: 'cover', objectPosition: 'top' }}
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                  </div>
                  {/* Accent circle */}
                  <div style={{
                    position: 'absolute',
                    bottom: -15,
                    right: i % 2 === 1 ? 'auto' : -15,
                    left: i % 2 === 1 ? -15 : 'auto',
                    width: 120,
                    height: 120,
                    borderRadius: '50%',
                    border: '4px solid var(--accent)',
                    opacity: 0.25,
                  }} />
                </div>

                {/* Info */}
                <div style={{ order: i % 2 === 1 ? 0 : 1 }}>
                  <div className="badge">{doctor.credentials}</div>
                  <h2 style={{ margin: '12px 0 8px' }}>{doctor.name}</h2>
                  <div style={{
                    color: 'var(--primary)',
                    fontWeight: 600,
                    fontSize: '1rem',
                    marginBottom: 16,
                  }}>
                    {doctor.title}
                  </div>
                  <div className="divider" style={{ margin: '0 0 20px' }} />
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 24 }}>
                    {doctor.bio}
                  </p>

                  <div style={{ marginBottom: 28 }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 12 }}>
                      Specialties
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {doctor.specialties.map((spec) => (
                        <span key={spec} style={{
                          background: 'rgba(26,107,138,0.08)',
                          color: 'var(--primary)',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          padding: '6px 14px',
                          borderRadius: 999,
                          border: '1px solid rgba(26,107,138,0.15)',
                        }}>
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a href={client.appointmentUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                    Book with {doctor.name.split(' ')[1]}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="section section--alt" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ marginBottom: 12 }}>Ready to Schedule Your Visit?</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 28 }}>
            Our doctors are accepting new patients. Contact us today.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={`tel:${client.phone}`} className="btn btn--primary">Call {client.phone}</a>
            <a href={client.appointmentUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline">Book Online</a>
          </div>
        </div>
      </section>
    </>
  );
}
