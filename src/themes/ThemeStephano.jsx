import React, { useState, useEffect } from 'react'
import { PRODUCTS } from '../data/products.js'
import { createOrder } from '../api/client.js'

const P = PRODUCTS.find(p => p.slug === 'stephano') || PRODUCTS[0]

const DARK  = '#0f0f0f'
const GOLD  = '#b8952a'
const RED   = '#c0392b'
const CREAM = '#f9f6f1'

const CITIES = [
  'الدار البيضاء','الرباط','فاس','مراكش','أكادير','طنجة',
  'مكناس','وجدة','القنيطرة','تطوان','الجديدة','سطات',
  'بني ملال','خريبكة','الناظور','أخرى'
]

function useCountdown() {
  const getSecondsLeft = () => {
    const now = new Date()
    const end = new Date(); end.setHours(23,59,59,0)
    return Math.max(0, Math.floor((end - now) / 1000))
  }
  const [s, setS] = useState(getSecondsLeft)
  useEffect(() => {
    const t = setInterval(() => setS(getSecondsLeft()), 1000)
    return () => clearInterval(t)
  }, [])
  const h = String(Math.floor(s / 3600)).padStart(2, '0')
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const sec = String(s % 60).padStart(2, '0')
  return [h, m, sec]
}

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;600;700;800;900&display=swap');

  .st-page { font-family: 'Tajawal', sans-serif; background: #fff; direction: rtl; }

  /* Gallery */
  .st-gallery { position: sticky; top: 0; }
  .st-main-img { border-radius: 0; overflow: hidden; background: #f0ede8; cursor: zoom-in; }
  .st-main-img img { width: 100%; aspect-ratio: 4/3; object-fit: cover; display: block; transition: transform .4s; }
  .st-main-img:hover img { transform: scale(1.04); }
  .st-thumbs { display: flex; gap: 6px; padding: 8px; background: ${CREAM}; flex-wrap: wrap; }
  .st-thumb { width: 72px; height: 72px; border-radius: 6px; overflow: hidden; cursor: pointer;
    border: 2px solid transparent; transition: border-color .2s; flex-shrink: 0; }
  .st-thumb.on { border-color: ${DARK}; }
  .st-thumb img { width: 100%; height: 100%; object-fit: cover; }

  /* Layout */
  .st-layout { display: grid; grid-template-columns: 1fr 1fr; min-height: 100vh; }

  /* Timer blocks */
  .st-timer-block { display: inline-flex; flex-direction: column; align-items: center;
    background: ${DARK}; color: white; border-radius: 8px; padding: 8px 14px; min-width: 50px; }
  .st-timer-num { font-size: 22px; font-weight: 900; line-height: 1; }
  .st-timer-lbl { font-size: 9px; color: #999; margin-top: 2px; }

  /* Input */
  .st-input { width: 100%; padding: 11px 14px; border: 1.5px solid #ddd; border-radius: 10px;
    font-family: 'Tajawal', sans-serif; font-size: 14px; color: ${DARK};
    background: #fafafa; box-sizing: border-box; outline: none;
    transition: border-color .2s; direction: rtl; }
  .st-input:focus { border-color: ${DARK}; background: white; }

  /* CTA */
  .st-cta { width: 100%; padding: 15px; background: ${DARK}; color: white;
    border: none; border-radius: 12px; font-family: 'Tajawal', sans-serif;
    font-size: 16px; font-weight: 900; cursor: pointer; transition: background .2s; letter-spacing: .3px; }
  .st-cta:hover { background: #333; }
  .st-cta:disabled { background: #ccc; cursor: not-allowed; }

  /* Reviews */
  .st-reviews { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }
  .st-rv { background: ${CREAM}; border-radius: 12px; padding: 16px; }

  @media (max-width: 780px) {
    .st-layout { grid-template-columns: 1fr; }
    .st-gallery { position: static; }
    .st-reviews { grid-template-columns: 1fr; }
  }
`

export default function ThemeStephano({ lang, onLangToggle, onAdmin }) {
  const [img,     setImg]     = useState(0)
  const [couleur, setCouleur] = useState(P.couleurs[0])
  const [taille,  setTaille]  = useState('')
  const [form,    setForm]    = useState({ nom:'', tel:'', adresse:'', ville:'' })
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(null)
  const [stock]               = useState(7)
  const [h, m, s]             = useCountdown()

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const submit = async () => {
    if (!form.nom.trim())               return setError('يرجى إدخال الاسم الكامل')
    if (!/^0[67]\d{8}$/.test(form.tel)) return setError('رقم الهاتف غير صحيح (06XXXXXXXX)')
    if (!form.adresse.trim())           return setError('يرجى إدخال العنوان')
    if (!form.ville)                    return setError('يرجى اختيار المدينة')
    setError(''); setLoading(true)
    try {
      const res = await createOrder({
        ...form, couleur, taille,
        produit: `${P.nom.fr} — ${couleur}${taille ? ' EU'+taille : ''}`,
        prix: P.prix, langue: lang
      })
      setSuccess(res)
    } catch(e) {
      setError(e.message || 'حدث خطأ، يرجى المحاولة مجدداً')
    } finally { setLoading(false) }
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="st-page">

        {/* ── TOP BAR ── */}
        <div style={{ background: RED, color:'white', textAlign:'center',
          padding:'8px 16px', fontSize:13, fontWeight:700 }}>
          🔥 عرض محدود — الدفع عند الاستلام — توصيل 24 ساعة في جميع أنحاء المغرب
        </div>

        {/* ── HEADER ── */}
        <header style={{ background:'white', borderBottom:'1px solid #eee', padding:'10px 20px',
          display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <button onClick={onAdmin} style={{ background:'none', border:'none',
            fontSize:18, cursor:'pointer' }}>⚙️</button>
          <span style={{ fontFamily:'Georgia, serif', fontSize:28, fontWeight:700,
            letterSpacing:2, color:DARK }}>FARIS</span>
          <button onClick={onLangToggle}
            style={{ background:'none', border:'1px solid #ddd', borderRadius:6,
              padding:'4px 10px', fontSize:12, cursor:'pointer' }}>
            {lang === 'fr' ? 'العربية' : 'FR'}
          </button>
        </header>

        {/* ── MAIN LAYOUT ── */}
        <div className="st-layout">

          {/* LEFT — Gallery */}
          <div className="st-gallery">
            <div className="st-main-img">
              <img src={P.imgs[img]} alt={P.nom.fr} />
            </div>
            <div className="st-thumbs">
              {P.imgs.map((src, i) => (
                <div key={i} className={`st-thumb ${i===img?'on':''}`} onClick={() => setImg(i)}>
                  <img src={src} alt="" />
                </div>
              ))}
            </div>

            {/* Lifestyle / trust strip */}
            <div style={{ padding:'16px', background:'white', borderTop:'1px solid #f0ede8' }}>
              <div style={{ display:'flex', gap:10, justifyContent:'center', flexWrap:'wrap' }}>
                {['🌿 جلد طبيعي 100٪','✋ صنع يدوي','🛡️ ضمان سنتين','↩️ إرجاع 14 يوم'].map(b => (
                  <span key={b} style={{ fontSize:11, background:CREAM, border:'1px solid #e0d8d0',
                    borderRadius:50, padding:'5px 12px', color:'#555', fontWeight:600 }}>
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Product info + form */}
          <div style={{ padding:'28px 24px', background:'white',
            borderRight:'1px solid #f0ede8', overflowY:'auto' }}>

            {/* Category + badge */}
            <div style={{ display:'flex', gap:8, alignItems:'center', marginBottom:10 }}>
              <span style={{ fontSize:11, fontWeight:700, letterSpacing:2, color:'#888',
                textTransform:'uppercase' }}>
                Bottine Chelsea Brogue
              </span>
              <span style={{ background:RED, color:'white', fontSize:11, fontWeight:800,
                padding:'3px 10px', borderRadius:50 }}>
                -35٪
              </span>
            </div>

            {/* Product name */}
            <h1 style={{ fontSize:'clamp(22px,3vw,32px)', fontWeight:900, color:DARK,
              lineHeight:1.15, margin:'0 0 6px' }}>
              Bottine Stéphano
            </h1>
            <div style={{ fontSize:13, color:'#888', marginBottom:14 }}>
              بوتين ستيفانو — جلد طبيعي · نعل مطاطي · Chelsea Brogue
            </div>

            {/* Rating */}
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:16 }}>
              <span style={{ color:'#f59e0b', fontSize:15 }}>★★★★★</span>
              <span style={{ fontSize:12, color:'#888' }}>4.9 — 89 مراجعة</span>
              <span style={{ background:'#ecfdf5', color:'#059669', fontSize:11, fontWeight:700,
                padding:'2px 8px', borderRadius:50 }}>
                ✓ متوفر
              </span>
            </div>

            {/* Price */}
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:18 }}>
              <span style={{ fontSize:32, fontWeight:900, color:DARK }}>{P.prix} <span style={{ fontSize:16 }}>درهم</span></span>
              <span style={{ fontSize:18, textDecoration:'line-through', color:'#ccc' }}>{P.old}</span>
              <span style={{ background:'#fef2f2', color:RED, fontSize:13, fontWeight:800,
                padding:'4px 12px', borderRadius:8 }}>
                وفّر {P.old - P.prix} درهم
              </span>
            </div>

            {/* Countdown */}
            <div style={{ background:CREAM, borderRadius:12, padding:'12px 16px',
              marginBottom:18, border:'1px solid #e8dfd4' }}>
              <div style={{ fontSize:12, color:'#888', marginBottom:8, fontWeight:600 }}>
                ⏰ ينتهي العرض بعد:
              </div>
              <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                <div className="st-timer-block">
                  <span className="st-timer-num">{h}</span>
                  <span className="st-timer-lbl">ساعة</span>
                </div>
                <span style={{ fontSize:22, fontWeight:900, color:'#ccc' }}>:</span>
                <div className="st-timer-block">
                  <span className="st-timer-num">{m}</span>
                  <span className="st-timer-lbl">دقيقة</span>
                </div>
                <span style={{ fontSize:22, fontWeight:900, color:'#ccc' }}>:</span>
                <div className="st-timer-block">
                  <span className="st-timer-num">{s}</span>
                  <span className="st-timer-lbl">ثانية</span>
                </div>
                <span style={{ fontSize:12, color:RED, fontWeight:700, marginRight:8 }}>
                  تبقّى {stock} فقط!
                </span>
              </div>
            </div>

            {/* Color selector */}
            <div style={{ marginBottom:14 }}>
              <div style={{ fontSize:12, fontWeight:700, color:'#555', marginBottom:8 }}>
                اللون: <span style={{ color:DARK }}>{couleur}</span>
              </div>
              <div style={{ display:'flex', gap:8 }}>
                {P.couleurs.map(c => (
                  <button key={c} onClick={() => setCouleur(c)}
                    style={{ padding:'6px 14px', borderRadius:50, cursor:'pointer',
                      border:`2px solid ${couleur===c ? DARK : '#e0d8d0'}`,
                      background: couleur===c ? DARK : 'white',
                      color: couleur===c ? 'white' : '#555',
                      fontSize:12, fontWeight:700, fontFamily:'Tajawal,sans-serif',
                      transition:'all .15s' }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div style={{ marginBottom:20 }}>
              <div style={{ fontSize:12, fontWeight:700, color:'#555', marginBottom:8 }}>
                المقاس (EU):
              </div>
              <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
                {P.tailles.map(t => (
                  <button key={t} onClick={() => setTaille(String(t))}
                    style={{ width:44, height:44, borderRadius:8, cursor:'pointer',
                      border:`2px solid ${taille===String(t) ? DARK : '#e0d8d0'}`,
                      background: taille===String(t) ? DARK : 'white',
                      color: taille===String(t) ? 'white' : '#555',
                      fontSize:13, fontWeight:700, fontFamily:'Tajawal,sans-serif',
                      transition:'all .15s' }}>
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div style={{ height:1, background:'#f0ede8', margin:'4px 0 20px' }} />

            {/* Order form or success */}
            {success ? (
              <div style={{ background:'#f0fdf4', border:'2px solid #86efac',
                borderRadius:14, padding:24, textAlign:'center' }}>
                <div style={{ fontSize:48, marginBottom:10 }}>✅</div>
                <div style={{ fontSize:20, fontWeight:900, color:'#166534', marginBottom:6 }}>
                  تم تأكيد طلبك!
                </div>
                <div style={{ background:'#dcfce7', color:'#16a34a', display:'inline-block',
                  padding:'4px 18px', borderRadius:50, fontSize:13, fontWeight:700, marginBottom:14 }}>
                  رقم الطلب: {success.ref}
                </div>
                <p style={{ fontSize:13, color:'#555', lineHeight:1.8, marginBottom:16 }}>
                  سيتصل بك فريقنا خلال 24 ساعة لتأكيد موعد التوصيل.
                </p>
                <button onClick={() => setSuccess(null)}
                  style={{ background:DARK, color:'white', border:'none',
                    borderRadius:10, padding:'10px 28px', fontSize:13, fontWeight:700,
                    cursor:'pointer', fontFamily:'Tajawal,sans-serif' }}>
                  طلب آخر
                </button>
              </div>
            ) : (
              <>
                <div style={{ fontSize:13, fontWeight:800, color:DARK, marginBottom:14 }}>
                  📦 اطلب الآن — الدفع عند الاستلام
                </div>

                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:10 }}>
                  <div>
                    <label style={{ fontSize:11, color:'#999', display:'block', marginBottom:4 }}>الاسم *</label>
                    <input className="st-input" placeholder="محمد الاسم"
                      value={form.nom} onChange={set('nom')} />
                  </div>
                  <div>
                    <label style={{ fontSize:11, color:'#999', display:'block', marginBottom:4 }}>الهاتف *</label>
                    <input className="st-input" placeholder="06XXXXXXXX"
                      value={form.tel} onChange={set('tel')} dir="ltr" style={{ textAlign:'right' }} />
                  </div>
                </div>

                <div style={{ marginBottom:10 }}>
                  <label style={{ fontSize:11, color:'#999', display:'block', marginBottom:4 }}>العنوان *</label>
                  <input className="st-input" placeholder="الشارع، الحي، الرقم"
                    value={form.adresse} onChange={set('adresse')} />
                </div>

                <div style={{ marginBottom:14 }}>
                  <label style={{ fontSize:11, color:'#999', display:'block', marginBottom:4 }}>المدينة *</label>
                  <select className="st-input" value={form.ville} onChange={set('ville')}
                    style={{ cursor:'pointer' }}>
                    <option value="">اختر المدينة...</option>
                    {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                {error && (
                  <div style={{ background:'#fef2f2', color:RED, borderRadius:8,
                    padding:'9px 14px', fontSize:12, marginBottom:12 }}>
                    ⚠️ {error}
                  </div>
                )}

                <button className="st-cta" onClick={submit} disabled={loading}>
                  {loading ? 'جاري الإرسال...' : `اطلب الآن — ${P.prix} درهم · دفع عند الاستلام`}
                </button>

                <div style={{ display:'flex', justifyContent:'center', gap:14,
                  marginTop:10, flexWrap:'wrap' }}>
                  {['🔒 آمن','🚚 24-48 ساعة','↩️ إرجاع 14 يوم'].map(t => (
                    <span key={t} style={{ fontSize:10, color:'#bbb' }}>{t}</span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* ── REVIEWS ── */}
        <div style={{ background:CREAM, padding:'40px 20px' }}>
          <div style={{ maxWidth:960, margin:'0 auto' }}>
            <h2 style={{ textAlign:'center', fontSize:'clamp(18px,3vw,24px)',
              fontWeight:900, color:DARK, marginBottom:24 }}>
              ماذا قال زبائننا
            </h2>
            <div className="st-reviews">
              {[
                { n:'يوسف أ.', c:'مراكش', t:'جودة مذهلة والتوصيل كان في اليوم التالي. الحذاء أحسن من الصورة بكثير! '},
                { n:'خالد م.', c:'الدار البيضاء', t:'اشتريت الأسود والبني معاً. راحة عالية ومادة الجلد ممتازة. الثمن يستاهل.'},
                { n:'سمير ح.', c:'طنجة', t:'كنت متردداً لكن التجربة ممتازة. الرمادي أنيق جداً مع أي لباس. سأشتري مجدداً.'},
              ].map(r => (
                <div key={r.n} className="st-rv">
                  <div style={{ color:'#f59e0b', fontSize:13, marginBottom:8 }}>★★★★★</div>
                  <p style={{ fontSize:13, color:'#555', lineHeight:1.8, marginBottom:10 }}>"{r.t}"</p>
                  <div style={{ fontSize:12, fontWeight:700, color:DARK }}>{r.n}</div>
                  <div style={{ fontSize:11, color:'#aaa' }}>{r.c}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── FOOTER ── */}
        <footer style={{ background:DARK, color:'#666', padding:'24px 20px', textAlign:'center' }}>
          <div style={{ fontFamily:'Georgia,serif', fontSize:28, fontWeight:700,
            letterSpacing:2, color:'white', marginBottom:6 }}>FARIS</div>
          <div style={{ fontSize:11, color:'#444' }}>© 2025 Faris Store · فاس، المغرب</div>
        </footer>

        {/* WhatsApp */}
        <a href="https://wa.me/212710827264" target="_blank" rel="noopener noreferrer"
          style={{ position:'fixed', bottom:20, left:20, zIndex:999,
            background:'#25D366', borderRadius:'50%', width:52, height:52,
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:26, boxShadow:'0 4px 20px rgba(37,211,102,.45)',
            textDecoration:'none' }}>
          💬
        </a>
      </div>
    </>
  )
}
