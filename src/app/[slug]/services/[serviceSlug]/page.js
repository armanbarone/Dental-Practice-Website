import { getClientBySlug } from '../../../../../clients.js';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, Phone, CalendarCheck } from 'lucide-react';
import ServiceSidebar from './ServiceSidebar.js';

export async function generateStaticParams({ params }) {
  const client = getClientBySlug(params.slug);
  if (!client) return [];
  return client.services.map((s) => ({ serviceSlug: s.slug }));
}

export default async function ServiceDetailPage({ params }) {
  const { slug, serviceSlug } = await params;
  const client = getClientBySlug(slug);
  if (!client) notFound();

  const service = client.services.find((s) => s.slug === serviceSlug);
  if (!service) notFound();

  const otherServices = client.services.filter((s) => s.slug !== serviceSlug).slice(0, 3);

  return (
    <>
      <section style={{ position: 'relative', height: 400, overflow: 'hidden', display: 'flex', alignItems: 'flex-end' }}>
        <Image src={service.image} alt={service.title} fill priority style={{ objectFit: 'cover' }} sizes="100vw" />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,22,40,0.9) 30%, rgba(10,22,40,0.4) 100%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, paddingBottom: 48 }}>
          <nav style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16, fontSize: '0.82rem' }}>
            <Link href={`/${slug}`} style={{ color: 'rgba(255,255,255,0.5)' }}>Home</Link>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>›</span>
            <Link href={`/${slug}/services`} style={{ color: 'rgba(255,255,255,0.5)' }}>Services</Link>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>›</span>
            <span style={{ color: 'var(--accent)' }}>{service.title}</span>
          </nav>
          <h1 style={{ color: 'white' }}>{service.title}</h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', marginTop: 12, maxWidth: 560 }}>{service.shortDesc}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)', gap: 48, alignItems: 'start' }} className="service-grid">
            <div>
              <h2 style={{ marginBottom: 20 }}>About <em>{service.title}</em></h2>
              <div className="divider" style={{ margin: '0 0 24px' }} />
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.85, fontSize: '1.02rem', marginBottom: 32 }}>{service.fullDesc}</p>

              <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 20 }}>Why Choose Us for {service.title}?</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 36 }}>
                {[
                  'Experienced, board-certified dental professionals',
                  'Advanced technology for precise, comfortable results',
                  'Personalized treatment plans tailored to your needs',
                  'Transparent pricing and flexible payment options',
                  'Warm, caring environment for anxious patients',
                  `Convenient location serving ${client.city} and surrounding areas`,
                ].map((benefit, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <CheckCircle size={18} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: 2 }} />
                    <span style={{ color: 'var(--text)', fontSize: '0.95rem' }}>{benefit}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href={client.appointmentUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                  <CalendarCheck size={16} /> Book a Consultation
                </a>
                <a href={`tel:${client.phone}`} className="btn btn--outline">
                  <Phone size={16} /> Call Us
                </a>
              </div>
            </div>

            <ServiceSidebar otherServices={otherServices} slug={slug} service={service} client={client} />
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) { .service-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}
