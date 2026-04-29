'use client';
import { Phone, CalendarCheck } from 'lucide-react';

export default function MobileStickyBar({ client }) {
  return (
    <>
      <div id="mobile-sticky-bar" style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        zIndex: 998,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        height: 'var(--mobile-bar-height)',
        boxShadow: '0 -4px 24px rgba(0,0,0,0.15)',
      }}>
        <a href={`tel:${client.phone}`} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          background: 'var(--primary)', color: 'white',
          fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 700,
          textDecoration: 'none', borderRight: '1px solid rgba(255,255,255,0.15)',
        }}>
          <Phone size={17} strokeWidth={2.5} /> Call Now
        </a>
        <a href={client.appointmentUrl} target="_blank" rel="noopener noreferrer" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          background: 'var(--accent)', color: 'white',
          fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 700,
          textDecoration: 'none',
        }}>
          <CalendarCheck size={17} strokeWidth={2} /> Schedule Now
        </a>
      </div>

      {/* THIS IS THE ONLY WAY TO GUARANTEE DESKTOP HIDDEN — global style tag */}
      <style>{`
        #mobile-sticky-bar {
          display: none !important;
        }
        @media (max-width: 768px) {
          #mobile-sticky-bar {
            display: grid !important;
          }
        }
      `}</style>
    </>
  );
}
