import { getClientBySlug } from '../../../../clients.js';
import { notFound } from 'next/navigation';
import ContactSection from '../../../components/ContactSection.js';

export default async function ContactPage({ params }) {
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
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--accent)', border: '1px solid rgba(255,255,255,0.15)' }}>
            Get In Touch
          </div>
          <h1 style={{ color: 'white', marginTop: 12 }}>Contact Us</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 12, maxWidth: 520 }}>
            We're here to help. Reach out to schedule an appointment or ask any questions.
          </p>
        </div>
      </section>

      <ContactSection client={client} />
    </>
  );
}
