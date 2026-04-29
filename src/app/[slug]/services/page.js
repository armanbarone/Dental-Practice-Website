import { getClientBySlug } from '../../../../clients.js';
import { notFound } from 'next/navigation';
import ServicesSection from '../../../components/ServicesSection.js';

export default async function ServicesPage({ params }) {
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
          background: 'radial-gradient(ellipse at 80% 50%, rgba(212,175,55,0.12) 0%, transparent 60%)',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--accent)', border: '1px solid rgba(255,255,255,0.15)' }}>
            Dental Services
          </div>
          <h1 style={{ color: 'white', marginTop: 12 }}>Our Services</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 12, maxWidth: 520 }}>
            Comprehensive dental care for every stage of life, all under one roof.
          </p>
        </div>
      </section>

      <ServicesSection client={client} />
    </>
  );
}
