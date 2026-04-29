'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const SERVICE_IMAGES = [
  'https://images.unsplash.com/photo-1588776814546-1ffbb6f5e759?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=700&q=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=700&q=80&auto=format&fit=crop',
];

function ServiceCard({ service, index, slug }) {
  const [hovered, setHovered] = useState(false);
  const img = service.image || SERVICE_IMAGES[index % SERVICE_IMAGES.length];

  return (
    <Link
      href={`/${slug}/services/${service.slug}`}
      style={{ textDecoration:'none', display:'block' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        background: 'white',
        boxShadow: hovered ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        border: `1.5px solid ${hovered ? 'var(--accent)' : 'rgba(0,0,0,0.06)'}`,
        transform: hovered ? 'translateY(-6px)' : 'none',
        transition: 'all 0.32s cubic-bezier(0.4,0,0.2,1)',
      }}>
        {/* Image */}
        <div style={{ position:'relative', aspectRatio:'16/9', overflow:'hidden' }}>
          <img
            src={img}
            alt={service.title}
            style={{
              width:'100%', height:'100%', objectFit:'cover',
              transform: hovered ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 0.5s ease',
            }}
          />
          {/* Number badge */}
          <div style={{
            position:'absolute', top:14, left:14,
            background: hovered ? 'var(--primary)' : 'rgba(0,0,0,0.45)',
            color:'white', borderRadius:999,
            fontSize:'0.68rem', fontWeight:700, letterSpacing:'0.08em',
            padding:'4px 10px', transition:'background 0.3s',
          }}>
            {String(index + 1).padStart(2, '0')}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding:'20px 22px 22px' }}>
          <h3 style={{
            fontFamily:'var(--font-display)',
            fontSize:'1.08rem', fontWeight:600,
            color: hovered ? 'var(--primary)' : 'var(--near-black)',
            marginBottom:8, transition:'color 0.25s',
          }}>
            {service.title}
          </h3>
          <p style={{ color:'var(--text-muted)', fontSize:'0.86rem', lineHeight:1.65, marginBottom:14 }}>
            {service.shortDesc}
          </p>
          <span style={{
            display:'inline-flex', alignItems:'center', gap:5,
            fontSize:'0.82rem', fontWeight:600,
            color: hovered ? 'var(--primary)' : 'var(--text-muted)',
            transition:'color 0.25s',
          }}>
            Learn More <ArrowRight size={13} style={{ transform: hovered ? 'translateX(3px)' : 'none', transition:'transform 0.25s' }} />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function ServicesSection({ client }) {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.svc-card').forEach((el, i) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(24px)';
            el.style.transition = `opacity 0.55s ease ${i * 0.08}s, transform 0.55s ease ${i * 0.08}s`;
            requestAnimationFrame(() => {
              el.style.opacity = '1';
              el.style.transform = 'none';
            });
          });
        }
      });
    }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    /* Continues white from About, then fades to mint at bottom into BeforeAfter */
    <section ref={ref} style={{
      background: 'linear-gradient(180deg, white 0%, var(--off-white) 100%)',
      padding: '80px 0 100px',
    }}>
      <div className="container">
        <div style={{ textAlign:'center', marginBottom:56 }}>
          <div className="badge">Our Services</div>
          <h2>Everything Your Smile<br /><em>Will Ever Need</em></h2>
          <div className="divider" />
          <p style={{ color:'var(--text-muted)', maxWidth:520, margin:'14px auto 0', fontSize:'1rem' }}>
            Comprehensive dental care from prevention to full-mouth reconstruction — all under one roof.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 24,
        }}>
          {client.services.map((service, i) => (
            <div key={service.slug} className="svc-card">
              <ServiceCard service={service} index={i} slug={client.slug} />
            </div>
          ))}
        </div>

        <div style={{ textAlign:'center', marginTop:48 }}>
          <Link href={`/${client.slug}/services`} className="btn btn--outline">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
