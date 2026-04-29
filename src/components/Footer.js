'use client';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Star } from 'lucide-react';

export default function Footer({ client }) {
  const base = `/${client.slug}`;
  const year = new Date().getFullYear();

  return (
    <footer style={{ background:'var(--near-black)', color:'rgba(255,255,255,0.70)' }}>
      {/* ── Main grid ── */}
      <div className="container" style={{ padding:'64px 24px 40px' }}>
        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))',
          gap:'40px 32px',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:16 }}>
              <div style={{ width:34, height:34, borderRadius:8, background:'linear-gradient(135deg, var(--primary), var(--accent))', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C8.5 2 5.5 4.5 5.5 8c0 2.2 1.1 4.2 2.8 5.5L9.5 17c.5 1.5 1.2 3.2 2.5 3.2s2-1.7 2.5-3.2l1.2-3.5C17.4 12.2 18.5 10.2 18.5 8c0-3.5-3-6-6.5-6z" fill="white" opacity="0.95"/>
                </svg>
              </div>
              <span style={{ fontFamily:'var(--font-display)', color:'white', fontWeight:600, fontSize:'0.95rem', lineHeight:1.2 }}>
                {client.logoText || client.name}
              </span>
            </div>
            <p style={{ fontSize:'0.84rem', lineHeight:1.75, color:'rgba(255,255,255,0.45)', marginBottom:18 }}>
              {client.aboutText?.slice(0,160)}…
            </p>
            {client.googleRating && (
              <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.08)', borderRadius:7, padding:'7px 12px' }}>
                <div style={{ display:'flex', gap:2 }}>
                  {[1,2,3,4,5].map(i=><Star key={i} size={11} fill="#fbbf24" color="#fbbf24"/>)}
                </div>
                <span style={{ fontSize:'0.79rem', color:'rgba(255,255,255,0.65)' }}>{client.googleRating} · {client.googleReviewCount} reviews</span>
              </div>
            )}
          </div>

          {/* Services */}
          <div>
            <h4 style={{ color:'white', fontFamily:'var(--font-display)', marginBottom:18, fontSize:'0.95rem' }}>Our Services</h4>
            <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:8 }}>
              {client.services.slice(0,6).map(s=>(
                <li key={s.slug}>
                  <Link href={`${base}/services/${s.slug}`} style={{ fontSize:'0.83rem', color:'rgba(255,255,255,0.48)', transition:'color 0.2s' }}
                    onMouseEnter={e=>e.currentTarget.style.color='var(--accent-light)'}
                    onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.48)'}>
                    → {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient Center */}
          <div>
            <h4 style={{ color:'white', fontFamily:'var(--font-display)', marginBottom:18, fontSize:'0.95rem' }}>Patient Center</h4>
            <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:8 }}>
              {[
                ['New Patients',        `${base}/patient-center#new-patients`],
                ['Patient Forms',       `${base}/patient-center#forms`],
                ['Insurance & Financing',`${base}/patient-center#insurance`],
                ['Testimonials',        `${base}/patient-center#testimonials`],
                ['Pay Your Bill',       `${base}/patient-center#pay`],
                ['Contact Us',          `${base}/contact`],
              ].map(([label,href])=>(
                <li key={href}>
                  <Link href={href} style={{ fontSize:'0.83rem', color:'rgba(255,255,255,0.48)', transition:'color 0.2s' }}
                    onMouseEnter={e=>e.currentTarget.style.color='var(--accent-light)'}
                    onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.48)'}>
                    → {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h4 style={{ color:'white', fontFamily:'var(--font-display)', marginBottom:18, fontSize:'0.95rem' }}>Contact &amp; Hours</h4>
            <div style={{ display:'flex', flexDirection:'column', gap:11 }}>
              <div style={{ display:'flex', gap:10, alignItems:'flex-start' }}>
                <MapPin size={14} style={{ color:'var(--accent)', flexShrink:0, marginTop:2 }}/>
                <span style={{ fontSize:'0.82rem', lineHeight:1.65 }}>{client.address}<br/>{client.city}, {client.province} {client.postalCode}</span>
              </div>
              <div style={{ display:'flex', gap:10, alignItems:'center' }}>
                <Phone size={14} style={{ color:'var(--accent)', flexShrink:0 }}/>
                <a href={`tel:${client.phone}`} style={{ fontSize:'0.82rem', color:'rgba(255,255,255,0.48)' }}>{client.phone}</a>
              </div>
              <div style={{ display:'flex', gap:10, alignItems:'center' }}>
                <Mail size={14} style={{ color:'var(--accent)', flexShrink:0 }}/>
                <a href={`mailto:${client.email}`} style={{ fontSize:'0.82rem', color:'rgba(255,255,255,0.48)' }}>{client.email}</a>
              </div>
              <div style={{ display:'flex', gap:10, alignItems:'flex-start', marginTop:4 }}>
                <Clock size={14} style={{ color:'var(--accent)', flexShrink:0, marginTop:2 }}/>
                <div style={{ fontSize:'0.79rem', lineHeight:1.9, color:'rgba(255,255,255,0.45)' }}>
                  {Object.entries(client.hours).map(([day,hrs])=>(
                    <div key={day} style={{ display:'flex', justifyContent:'space-between', gap:14 }}>
                      <span style={{ textTransform:'capitalize' }}>{day.slice(0,3)}</span>
                      <span>{hrs}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop:'1px solid rgba(255,255,255,0.07)', marginTop:44, paddingTop:22, display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:12 }}>
          <p style={{ fontSize:'0.78rem', color:'rgba(255,255,255,0.28)' }}>© {year} {client.name}. All rights reserved.</p>
          <div style={{ display:'flex', gap:16, alignItems:'center' }}>
            {client.socialLinks?.facebook && (
              <a href={client.socialLinks.facebook} target="_blank" rel="noopener noreferrer" style={{ color:'rgba(255,255,255,0.35)', transition:'color 0.2s' }}
                onMouseEnter={e=>e.currentTarget.style.color='white'} onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.35)'}>
                <Facebook size={17}/>
              </a>
            )}
            {client.socialLinks?.instagram && (
              <a href={client.socialLinks.instagram} target="_blank" rel="noopener noreferrer" style={{ color:'rgba(255,255,255,0.35)', transition:'color 0.2s' }}
                onMouseEnter={e=>e.currentTarget.style.color='white'} onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.35)'}>
                <Instagram size={17}/>
              </a>
            )}
            <span style={{ fontSize:'0.75rem', color:'rgba(255,255,255,0.22)' }}>Privacy · Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
