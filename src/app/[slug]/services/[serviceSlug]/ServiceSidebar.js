'use client';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';

export default function ServiceSidebar({ otherServices, slug, service, client }) {
  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, var(--primary-dark), var(--primary))',
        borderRadius: 'var(--radius-lg)', padding: 28, color: 'white', marginBottom: 24,
      }}>
        <h4 style={{ fontFamily: 'var(--font-display)', color: 'white', marginBottom: 8, fontSize: '1.1rem' }}>
          Ready to Get Started?
        </h4>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: 20 }}>
          Contact us today to schedule your consultation for {service.title}.
        </p>
        <a href={`tel:${client.phone}`} className="btn btn--accent" style={{ width: '100%', justifyContent: 'center', marginBottom: 10 }}>
          <Phone size={15} /> {client.phone}
        </a>
        <a href={client.appointmentUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline-white" style={{ width: '100%', justifyContent: 'center' }}>
          Schedule Online
        </a>
      </div>

      <div style={{ background: 'var(--off-white)', borderRadius: 'var(--radius-lg)', padding: 24 }}>
        <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 16, fontSize: '1rem' }}>Other Services</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {otherServices.map((s) => (
            <Link key={s.slug} href={`/${slug}/services/${s.slug}`}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 14px', background: 'white', borderRadius: 8, fontSize: '0.88rem', fontWeight: 500, color: 'var(--text)', border: '1px solid rgba(0,0,0,0.06)', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--primary)'; e.currentTarget.style.borderColor = 'var(--primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.06)'; }}
            >
              {s.title} <ArrowRight size={14} />
            </Link>
          ))}
          <Link href={`/${slug}/services`} style={{ display: 'block', textAlign: 'center', padding: '10px', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600, marginTop: 4 }}>
            View All Services →
          </Link>
        </div>
      </div>
    </div>
  );
}
