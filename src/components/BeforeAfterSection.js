'use client';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/* Real dental before/after images provided by Arman */
const CASES = [
  {
    label: 'Smile Restoration',
    treatment: 'Full Composite Bonding',
    before: 'https://assets.cdn.filesafe.space/BdTJ01Xs0apORbIrBlPB/media/69f26222f50d9ecd2e288a65.png',
    after:  'https://assets.cdn.filesafe.space/BdTJ01Xs0apORbIrBlPB/media/69f26222032865e20a9b4ecf.png',
  },
  {
    label: 'Tooth Whitening',
    treatment: 'Professional Whitening',
    before: 'https://assets.cdn.filesafe.space/BdTJ01Xs0apORbIrBlPB/media/69f26222f50d9ecd2e288a67.png',
    after:  'https://assets.cdn.filesafe.space/BdTJ01Xs0apORbIrBlPB/media/69f26222fc17decc45fcca57.png',
  },
  {
    label: 'Full Makeover',
    treatment: 'Veneers + Implants',
    before: 'https://assets.cdn.filesafe.space/BdTJ01Xs0apORbIrBlPB/media/69f26222e84e52bef4c9bda4.png',
    after:  'https://assets.cdn.filesafe.space/BdTJ01Xs0apORbIrBlPB/media/69f26222f50d9ecd2e288a64.png',
  },
];

function SliderCard({ item }) {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef(null);

  const getPos = clientX => {
    const rect = trackRef.current.getBoundingClientRect();
    return Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
  };

  return (
    <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', background: 'white', position: 'relative' }}>
      <div
        ref={trackRef}
        style={{ position: 'relative', aspectRatio: '1/1', cursor: 'ew-resize', overflow: 'hidden', userSelect: 'none' }}
        onMouseMove={e => { if (dragging) setPos(getPos(e.clientX)); }}
        onMouseUp={() => setDragging(false)}
        onMouseLeave={() => setDragging(false)}
        onTouchMove={e => { if (dragging) setPos(getPos(e.touches[0].clientX)); }}
        onTouchEnd={() => setDragging(false)}
      >
        {/* AFTER — full width background */}
        <img src={item.after} alt="After" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />

        {/* BEFORE — clipped to left */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', width: `${pos}%` }}>
          <img src={item.before} alt="Before" style={{ position: 'absolute', left: 0, top: 0, width: `${10000/pos}%`, height: '100%', maxWidth: 'none', objectFit: 'cover', objectPosition: 'center top' }} />
        </div>

        {/* Divider line */}
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${pos}%`, width: 2, background: 'white', transform: 'translateX(-50%)', zIndex: 10, pointerEvents: 'none' }} />

        {/* Drag handle */}
        <div
          onMouseDown={() => setDragging(true)}
          onTouchStart={() => setDragging(true)}
          style={{
            position: 'absolute', top: '50%', left: `${pos}%`,
            transform: 'translate(-50%,-50%)',
            width: 38, height: 38, borderRadius: '50%',
            background: 'white', boxShadow: '0 2px 14px rgba(0,0,0,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 11, cursor: 'ew-resize',
          }}
        >
          <ChevronLeft size={12} style={{ color: 'var(--primary)', marginRight: -2 }} />
          <ChevronRight size={12} style={{ color: 'var(--primary)', marginLeft: -2 }} />
        </div>

        {/* Labels */}
        <div style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(0,0,0,0.55)', color: 'white', fontSize: '0.68rem', fontWeight: 700, padding: '3px 9px', borderRadius: 999, letterSpacing: '0.08em', textTransform: 'uppercase', pointerEvents: 'none', zIndex: 9 }}>Before</div>
        <div style={{ position: 'absolute', top: 12, right: 12, background: 'var(--primary)', color: 'white', fontSize: '0.68rem', fontWeight: 700, padding: '3px 9px', borderRadius: 999, letterSpacing: '0.08em', textTransform: 'uppercase', pointerEvents: 'none', zIndex: 9 }}>After</div>
      </div>

      <div style={{ padding: '16px 18px 18px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.98rem', marginBottom: 3 }}>{item.label}</div>
        <div style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 600 }}>{item.treatment}</div>
      </div>
    </div>
  );
}

export default function BeforeAfterSection({ client }) {
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.querySelectorAll('.reveal').forEach((el, i) => {
          el.style.transitionDelay = `${i * 0.1}s`;
          el.classList.add('visible');
        });
      });
    }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section" ref={ref} style={{
      background: 'linear-gradient(180deg, var(--off-white) 0%, var(--mint) 100%)',
    }}>
      <div className="container">
        <div className="section-header reveal">
          <div className="badge">Real Results</div>
          <h2>Before &amp; After<br /><em>Transformations</em></h2>
          <div className="divider" />
          <p>Drag the slider to reveal each transformation. Real patients, real results.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))', gap: 24 }} className="reveal">
          {CASES.map((c, i) => <SliderCard key={i} item={c} />)}
        </div>

        <div className="reveal" style={{ textAlign: 'center', marginTop: 40 }}>
          <a href={client.appointmentUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
            Start Your Transformation →
          </a>
        </div>
      </div>
    </section>
  );
}
