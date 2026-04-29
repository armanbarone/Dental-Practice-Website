'use client';
import { useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function ContactSection({ client }) {
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.querySelectorAll('.reveal').forEach((el, i) => {
          el.style.transitionDelay = `${i * 0.09}s`;
          el.classList.add('visible');
        });
      });
    }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  /* Google Maps embed URL from address */
  const mapQuery = encodeURIComponent(`${client.address}, ${client.city}, ${client.province} ${client.postalCode}`);
  const mapEmbed = `https://maps.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <section className="section section--alt" ref={ref}>
      <div className="container">
        <div className="section-header reveal">
          <div className="badge">Find Us</div>
          <h2>Visit Our <em>Office</em></h2>
          <div className="divider" />
          <p>We're welcoming new patients every day. Come see us!</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.4fr)', gap: 40, alignItems: 'start' }} className="contact-grid">
          {/* Contact info cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { icon: <Phone size={19}/>,  label: 'Phone',   value: client.phone,   href: `tel:${client.phone}` },
              { icon: <Mail size={19}/>,   label: 'Email',   value: client.email,   href: `mailto:${client.email}` },
              { icon: <MapPin size={19}/>, label: 'Address', value: `${client.address}, ${client.city}, ${client.province} ${client.postalCode}`, href: client.mapUrl },
            ].map(({ icon, label, value, href }) => (
              <div key={label} className="reveal" style={{
                display: 'flex', gap: 14, alignItems: 'flex-start',
                background: 'white', padding: '18px 20px',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid rgba(0,0,0,0.05)',
              }}>
                <div style={{ width: 40, height: 40, borderRadius: 9, background: 'var(--mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                  {icon}
                </div>
                <div>
                  <div style={{ fontSize: '0.70rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: 4 }}>{label}</div>
                  <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text)', fontSize: '0.90rem', fontWeight: 500 }}>{value}</a>
                </div>
              </div>
            ))}

            {/* Hours */}
            <div className="reveal" style={{ background: 'white', padding: '18px 20px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', border: '1px solid rgba(0,0,0,0.05)' }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <div style={{ width: 40, height: 40, borderRadius: 9, background: 'var(--mint)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', flexShrink: 0 }}>
                  <Clock size={19} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.70rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: 10 }}>Office Hours</div>
                  {Object.entries(client.hours).map(([day, hrs]) => (
                    <div key={day} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: 4, color: hrs === 'Closed' ? 'var(--text-muted)' : 'var(--text)' }}>
                      <span style={{ textTransform: 'capitalize', fontWeight: 500 }}>{day}</span>
                      <span style={{ color: 'var(--text-muted)' }}>{hrs}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps embed */}
          <div className="reveal" style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-md)', height: 420, position: 'relative' }}>
            <iframe
              src={mapEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${client.name} location`}
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 760px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
