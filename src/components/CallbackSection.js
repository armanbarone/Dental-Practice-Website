'use client';
import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export default function CallbackSection({ client }) {
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', phone:'', message:'' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    setLoading(false);
    setSubmitted(true);
  };

  const inp = {
    width:'100%', padding:'12px 16px',
    border:'1.5px solid #dde8e6', borderRadius:10,
    fontFamily:'var(--font-body)', fontSize:'0.90rem',
    color:'var(--text)', background:'white', outline:'none',
    transition:'border-color 0.2s, box-shadow 0.2s',
  };
  const focus = e => { e.target.style.borderColor='var(--primary)'; e.target.style.boxShadow='0 0 0 3px rgba(15,118,110,0.10)'; };
  const blur  = e => { e.target.style.borderColor='#dde8e6'; e.target.style.boxShadow='none'; };

  return (
    /* Clean light background — black stats bar above handles the dark section */
    <section style={{
      background: 'linear-gradient(180deg, #f0faf8 0%, #e8f5f3 100%)',
      padding: '64px 0 72px',
    }}>
      <div className="container">
        <div style={{ textAlign:'center', marginBottom:28 }}>
          <div className="badge" style={{ background:'rgba(15,118,110,0.12)', color:'var(--primary)' }}>
            Free Consultation
          </div>
          <h2 style={{ marginTop:8 }}>Request a <em>Call Back</em></h2>
        </div>

        <div style={{
          background:'white', borderRadius:20,
          padding:'clamp(22px,4vw,36px)',
          boxShadow:'0 8px 40px rgba(15,118,110,0.12)',
          maxWidth:1080, margin:'0 auto',
        }}>
          {submitted ? (
            <div style={{ textAlign:'center', padding:'24px 0' }}>
              <CheckCircle size={44} style={{ color:'var(--primary)', margin:'0 auto 14px' }} />
              <h3 style={{ fontFamily:'var(--font-display)', marginBottom:8 }}>We'll Call You Soon!</h3>
              <p style={{ color:'var(--text-muted)' }}>Thanks {form.firstName}! Expect a call within one business hour.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:14 }} className="cb-row1">
                {[
                  { key:'firstName', label:'First Name',    placeholder:'First Name',    type:'text',  req:true },
                  { key:'lastName',  label:'Last Name',     placeholder:'Last Name',     type:'text',  req:true },
                  { key:'email',     label:'Email',         placeholder:'Email Address', type:'email', req:false },
                  { key:'phone',     label:'Phone',         placeholder:'Phone Number',  type:'tel',   req:true },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ fontSize:'0.74rem', fontWeight:600, color:'var(--text-muted)', display:'block', marginBottom:6, letterSpacing:'0.04em' }}>
                      {f.label}{f.req ? ' *' : ''}
                    </label>
                    <input type={f.type} style={inp} placeholder={f.placeholder} required={f.req}
                      value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]:e.target.value }))}
                      onFocus={focus} onBlur={blur} />
                  </div>
                ))}
              </div>

              <div style={{ display:'grid', gridTemplateColumns:'1fr auto', gap:14, alignItems:'end' }} className="cb-row2">
                <div>
                  <label style={{ fontSize:'0.74rem', fontWeight:600, color:'var(--text-muted)', display:'block', marginBottom:6, letterSpacing:'0.04em' }}>Message</label>
                  <textarea style={{ ...inp, minHeight:52, maxHeight:80, resize:'none' }} placeholder="Message"
                    value={form.message} onChange={e => setForm(p => ({ ...p, message:e.target.value }))}
                    onFocus={focus} onBlur={blur} />
                </div>
                <button type="submit" disabled={loading} style={{
                  padding:'0 28px', height:52, borderRadius:10,
                  background:'var(--primary)', color:'white',
                  fontFamily:'var(--font-body)', fontSize:'0.80rem', fontWeight:700,
                  letterSpacing:'0.10em', textTransform:'uppercase',
                  border:'none', cursor:'pointer',
                  display:'flex', alignItems:'center', gap:8,
                  whiteSpace:'nowrap', transition:'background 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background='var(--primary-dark)'}
                onMouseLeave={e => e.currentTarget.style.background='var(--primary)'}
                >
                  {loading
                    ? <div style={{ width:15,height:15,border:'2px solid rgba(255,255,255,0.3)',borderTopColor:'white',borderRadius:'50%',animation:'spin 0.8s linear infinite' }}/>
                    : <><Send size={14}/> Request a Call Back</>}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 760px) { .cb-row1 { grid-template-columns: 1fr 1fr !important; } .cb-row2 { grid-template-columns: 1fr !important; } }
        @media (max-width: 480px) { .cb-row1 { grid-template-columns: 1fr !important; } }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}
