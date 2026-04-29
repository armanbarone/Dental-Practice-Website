'use client';

import { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function TestimonialsSection({ client }) {
  const [active, setActive]     = useState(0);
  const [animating, setAnimating] = useState(false);
  const total = client.testimonials.length;

  const goTo = (idx) => {
    if (animating) return;
    setAnimating(true);
    setActive((idx + total) % total);
    setTimeout(() => setAnimating(false), 350);
  };

  useEffect(() => {
    const id = setInterval(() => goTo(active + 1), 6500);
    return () => clearInterval(id);
  }, [active]);

  const t = client.testimonials[active];

  return (
    <section style={{
      background:'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 60%, #1a8a80 100%)',
      padding:'90px 0',
      position:'relative', overflow:'hidden',
    }}>
      <div style={{ position:'absolute', top:'-15%', right:'-8%', width:500, height:500, borderRadius:'50%', background:'rgba(255,255,255,0.03)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'-12%', left:'-6%', width:360, height:360, borderRadius:'50%', border:'60px solid rgba(255,255,255,0.04)', pointerEvents:'none' }} />

      <div className="container" style={{ position:'relative', zIndex:1 }}>
        <div className="section-header" style={{ color:'white' }}>
          <div className="badge" style={{ background:'rgba(255,255,255,0.12)', color:'rgba(255,255,255,0.90)', border:'1px solid rgba(255,255,255,0.18)' }}>Patient Stories</div>
          <h2 style={{ color:'white' }}>What Our Patients<br /><em>Are Saying</em></h2>
          <div className="divider" style={{ background:'linear-gradient(90deg, rgba(255,255,255,0.7), rgba(255,255,255,0.2))' }} />
        </div>

        <div style={{ maxWidth:740, margin:'0 auto', position:'relative' }}>
          <div style={{
            background:'rgba(255,255,255,0.08)', backdropFilter:'blur(20px)',
            border:'1px solid rgba(255,255,255,0.14)',
            borderRadius:'var(--radius-xl)', padding:'clamp(28px,5vw,52px)',
            textAlign:'center',
            opacity: animating ? 0 : 1,
            transform: animating ? 'scale(0.97)' : 'scale(1)',
            transition:'all 0.35s ease',
          }}>
            <Quote size={44} style={{ color:'rgba(255,255,255,0.35)', margin:'0 auto 20px' }} />
            <div style={{ display:'flex', justifyContent:'center', gap:4, marginBottom:22 }}>
              {[1,2,3,4,5].map(i=><Star key={i} size={18} fill={i<=t.rating?'#fbbf24':'transparent'} color="#fbbf24"/>)}
            </div>
            <blockquote style={{ fontFamily:'var(--font-display)', fontSize:'clamp(0.98rem,2.5vw,1.35rem)', fontStyle:'italic', color:'white', lineHeight:1.65, marginBottom:28, fontWeight:400 }}>
              "{t.text}"
            </blockquote>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:12 }}>
              <div style={{ width:42, height:42, borderRadius:'50%', background:'linear-gradient(135deg, var(--accent), var(--primary-dark))', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font-display)', fontWeight:700, color:'white', fontSize:'1rem' }}>
                {t.name.charAt(0)}
              </div>
              <div style={{ textAlign:'left' }}>
                <div style={{ color:'white', fontWeight:600, fontSize:'0.92rem' }}>{t.name}</div>
                <div style={{ color:'rgba(255,255,255,0.50)', fontSize:'0.78rem' }}>{t.treatment} · {t.date}</div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:14, marginTop:28 }}>
            <button onClick={()=>goTo(active-1)} style={{ width:40,height:40,borderRadius:'50%',background:'rgba(255,255,255,0.10)',border:'1px solid rgba(255,255,255,0.18)',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'white',transition:'background 0.2s' }}
              onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.20)'} onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.10)'}>
              <ChevronLeft size={16}/>
            </button>
            <div style={{ display:'flex', gap:7 }}>
              {client.testimonials.map((_,i)=>(
                <button key={i} onClick={()=>goTo(i)} style={{ width:i===active?22:7,height:7,borderRadius:4,background:i===active?'white':'rgba(255,255,255,0.28)',border:'none',cursor:'pointer',transition:'all 0.3s ease' }} />
              ))}
            </div>
            <button onClick={()=>goTo(active+1)} style={{ width:40,height:40,borderRadius:'50%',background:'rgba(255,255,255,0.10)',border:'1px solid rgba(255,255,255,0.18)',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'white',transition:'background 0.2s' }}
              onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.20)'} onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.10)'}>
              <ChevronRight size={16}/>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
