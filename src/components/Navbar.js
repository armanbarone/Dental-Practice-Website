'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Phone, Menu, X, ChevronDown, CalendarCheck } from 'lucide-react';

export default function Navbar({ client }) {
  const [scrolled, setScrolled]             = useState(false);
  const [mobileOpen, setMobileOpen]         = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const dropdownTimer = useRef(null);
  const base = `/${client.slug}`;

  /* Transparent until scrolled past 40px */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    fn(); // run on mount
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleEnter = label => { clearTimeout(dropdownTimer.current); setActiveDropdown(label); };
  const handleLeave = ()    => { dropdownTimer.current = setTimeout(() => setActiveDropdown(null), 130); };

  const navLinks = [
    {
      label: 'Our Practice',
      children: [
        { label:'About Us',           href:`${base}/about` },
        { label:'Meet Our Doctors',   href:`${base}/doctors` },
        { label:'Advanced Technology',href:`${base}/about#technology` },
      ],
    },
    {
      label: 'Services',
      children: client.services.map(s => ({ label:s.title, href:`${base}/services/${s.slug}` })),
    },
    {
      label: 'Patient Center',
      children: [
        { label:'First Visit',           href:`${base}/patient-center#new-patients` },
        { label:'Patient Forms',         href:`${base}/patient-center#forms` },
        { label:'Surgical Instructions', href:`${base}/patient-center#surgical` },
        { label:'Insurance & Financing', href:`${base}/patient-center#insurance` },
        { label:'Patient Testimonials',  href:`${base}/patient-center#testimonials` },
        { label:'Pay Your Bill',         href:`${base}/patient-center#pay` },
        { label:'Media',                 href:`${base}/patient-center#media` },
      ],
    },
    {
      label: 'Contact Us',
      children: [
        { label:'Request a Callback', href:`${base}/contact` },
        { label:'Find Our Office',    href:`${base}/contact#map` },
        { label:'Office Hours',       href:`${base}/contact#hours` },
      ],
    },
  ];

  /* When transparent (top of page), text is white; when scrolled, text is dark */
  const isTransparent = !scrolled && !mobileOpen;
  const textColor     = isTransparent ? 'rgba(255,255,255,0.92)' : 'var(--text)';
  const logoColor     = isTransparent ? 'white' : 'var(--near-black)';
  const subColor      = isTransparent ? 'rgba(255,255,255,0.60)' : 'var(--primary)';

  return (
    <>
      <nav style={{
        position:   'fixed', top:0, left:0, right:0, zIndex:1000,
        height:     'var(--nav-height)',
        background: isTransparent
          ? 'transparent'
          : 'rgba(255,255,255,0.97)',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        boxShadow:  scrolled ? '0 2px 24px rgba(15,118,110,0.10)' : 'none',
        transition: 'background 0.35s ease, box-shadow 0.35s ease, backdrop-filter 0.35s ease',
      }}>
        <div className="container" style={{ height:'100%', display:'flex', alignItems:'center', justifyContent:'space-between', gap:16 }}>

          {/* Logo */}
          <Link href={base} style={{ flexShrink:0, textDecoration:'none' }}>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div style={{ width:36,height:36,borderRadius:9, background:'linear-gradient(135deg,var(--primary),var(--accent))', display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C8.5 2 5.5 4.5 5.5 8c0 2.2 1.1 4.2 2.8 5.5L9.5 17c.5 1.5 1.2 3.2 2.5 3.2s2-1.7 2.5-3.2l1.2-3.5C17.4 12.2 18.5 10.2 18.5 8c0-3.5-3-6-6.5-6z" fill="white" opacity="0.95"/>
                  <circle cx="9.5" cy="8" r="1.2" fill="rgba(255,255,255,0.5)"/>
                  <circle cx="14.5" cy="8" r="1.2" fill="rgba(255,255,255,0.5)"/>
                </svg>
              </div>
              <div>
                <div style={{ fontFamily:'var(--font-display)', fontSize:'1rem', fontWeight:600, color:logoColor, lineHeight:1.15, letterSpacing:'-0.01em', transition:'color 0.35s' }}>
                  {client.logoText || client.name}
                </div>
                {client.city && (
                  <div style={{ fontSize:'0.62rem', fontWeight:600, letterSpacing:'0.11em', textTransform:'uppercase', color:subColor, lineHeight:1, transition:'color 0.35s' }}>
                    {client.city}, {client.province}
                  </div>
                )}
              </div>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="desktop-nav" style={{ display:'flex', alignItems:'center' }}>
            {navLinks.map(item => (
              <div key={item.label} style={{ position:'relative' }}
                onMouseEnter={() => handleEnter(item.label)}
                onMouseLeave={handleLeave}
              >
                <button style={{
                  display:'flex', alignItems:'center', gap:4,
                  padding:'8px 13px', background:'none', border:'none', cursor:'pointer',
                  fontFamily:'var(--font-body)', fontSize:'0.875rem', fontWeight:500,
                  color: activeDropdown === item.label
                    ? (isTransparent ? 'white' : 'var(--primary)')
                    : textColor,
                  transition:'color 0.2s',
                  whiteSpace:'nowrap',
                }}>
                  {item.label}
                  <ChevronDown size={13} style={{ transition:'transform 0.2s', transform: activeDropdown === item.label ? 'rotate(180deg)':'none', opacity:0.65 }} />
                </button>

                {/* Dropdown */}
                <div
                  onMouseEnter={() => handleEnter(item.label)}
                  onMouseLeave={handleLeave}
                  style={{
                    position:'absolute', top:'calc(100% + 4px)', left:'50%', transform:'translateX(-50%)',
                    background:'white', borderRadius:'var(--radius-md)',
                    boxShadow:'0 12px 48px rgba(15,118,110,0.15)',
                    minWidth:220, padding:'6px 0',
                    opacity: activeDropdown === item.label ? 1 : 0,
                    visibility: activeDropdown === item.label ? 'visible':'hidden',
                    transition:'opacity 0.18s ease, visibility 0.18s ease',
                    border:'1px solid rgba(15,118,110,0.08)', zIndex:200,
                  }}
                >
                  <div style={{ position:'absolute', top:-8, left:0, right:0, height:8 }} />
                  {item.children.map(child => (
                    <Link key={child.href} href={child.href}
                      onClick={() => setActiveDropdown(null)}
                      style={{ display:'block', padding:'10px 18px', fontSize:'0.86rem', color:'var(--text)', fontWeight:400, borderLeft:'2px solid transparent', transition:'all 0.15s' }}
                      onMouseEnter={e => { e.currentTarget.style.background='var(--mint)'; e.currentTarget.style.color='var(--primary)'; e.currentTarget.style.borderLeftColor='var(--accent)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--text)'; e.currentTarget.style.borderLeftColor='transparent'; }}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div style={{ display:'flex', alignItems:'center', gap:10, flexShrink:0 }}>
            <a href={`tel:${client.phone}`} className="desktop-cta" style={{
              display:'inline-flex', alignItems:'center', gap:6,
              padding:'9px 16px', borderRadius:'var(--radius-md)',
              fontFamily:'var(--font-body)', fontSize:'0.85rem', fontWeight:600,
              border: `2px solid ${isTransparent ? 'rgba(255,255,255,0.55)' : 'var(--primary)'}`,
              color: isTransparent ? 'white' : 'var(--primary)',
              background:'transparent', textDecoration:'none',
              transition:'all 0.35s ease',
              whiteSpace:'nowrap',
            }}>
              <Phone size={14} /> {client.phone}
            </a>
            <a href={client.appointmentUrl} target="_blank" rel="noopener noreferrer" className="btn btn--accent desktop-cta" style={{ padding:'9px 18px', fontSize:'0.85rem' }}>
              <CalendarCheck size={14} /> Book Now
            </a>

            <button onClick={() => setMobileOpen(o => !o)} className="hamburger"
              style={{ display:'none', background:'none', border:`1px solid ${isTransparent ? 'rgba(255,255,255,0.4)':'var(--light-gray)'}`, borderRadius:'var(--radius-sm)', padding:'8px', cursor:'pointer', color: isTransparent ? 'white':'var(--text)', transition:'all 0.35s' }}
              aria-label="Menu">
              {mobileOpen ? <X size={20}/> : <Menu size={20}/>}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div style={{ position:'fixed',inset:0,zIndex:999, opacity:mobileOpen?1:0, visibility:mobileOpen?'visible':'hidden', transition:'all 0.3s ease', pointerEvents:mobileOpen?'all':'none' }}>
        <div onClick={() => setMobileOpen(false)} style={{ position:'absolute',inset:0,background:'rgba(0,0,0,0.45)',backdropFilter:'blur(4px)' }} />
        <div style={{ position:'absolute',top:0,right:0,bottom:0,width:'min(320px,88vw)',background:'white',overflowY:'auto',transform:mobileOpen?'translateX(0)':'translateX(100%)',transition:'transform 0.35s cubic-bezier(0.4,0,0.2,1)',paddingBottom:100 }}>
          <div style={{ padding:'18px 20px',borderBottom:'1px solid var(--light-gray)',display:'flex',alignItems:'center',justifyContent:'space-between' }}>
            <span style={{ fontFamily:'var(--font-display)',fontWeight:600,fontSize:'0.95rem',color:'var(--near-black)' }}>{client.logoText||client.name}</span>
            <button onClick={() => setMobileOpen(false)} style={{ background:'none',border:'none',cursor:'pointer',color:'var(--text)' }}><X size={20}/></button>
          </div>
          <div style={{ padding:'12px 0' }}>
            {navLinks.map(item => (
              <div key={item.label}>
                <button onClick={() => setMobileExpanded(mobileExpanded===item.label?null:item.label)}
                  style={{ width:'100%',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'13px 20px',background:'none',border:'none',cursor:'pointer',fontFamily:'var(--font-body)',fontSize:'0.93rem',fontWeight:600,color:mobileExpanded===item.label?'var(--primary)':'var(--text)',textAlign:'left' }}>
                  {item.label}
                  <ChevronDown size={15} style={{ transition:'transform 0.2s',transform:mobileExpanded===item.label?'rotate(180deg)':'none' }} />
                </button>
                {mobileExpanded===item.label && (
                  <div style={{ background:'var(--mint)',padding:'4px 0' }}>
                    {item.children.map(child => (
                      <Link key={child.href} href={child.href} onClick={() => setMobileOpen(false)}
                        style={{ display:'block',padding:'10px 28px',fontSize:'0.86rem',color:'var(--text-muted)',fontWeight:400 }}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div style={{ padding:'14px 20px',borderTop:'1px solid var(--light-gray)' }}>
            <a href={`tel:${client.phone}`} className="btn btn--primary" style={{ width:'100%',marginBottom:10,justifyContent:'center' }}><Phone size={15}/> {client.phone}</a>
            <a href={client.appointmentUrl} target="_blank" rel="noopener noreferrer" className="btn btn--outline" style={{ width:'100%',justifyContent:'center' }}>Schedule Appointment</a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) { .desktop-nav { display:none!important; } .desktop-cta { display:none!important; } .hamburger { display:flex!important; } }
      `}</style>
    </>
  );
}
