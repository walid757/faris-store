import React, { useState, useEffect, useRef } from 'react'
import { createOrder, fbPixel, ttPixel } from '../api/client.js'
import WaHelp from '../components/WaHelp.jsx'
import { D08_DIMS } from '../data/d08dims.js'
import useBehavior from '../components/useBehavior.js'
import ExitSurvey from '../components/ExitSurvey.jsx'

// ── GS059 LANDING PAGES — set of 8 Dec (A/B test, 4 AR + 4 FR) ──
// Links: #gs059-ar (rotates AR pages 01-04) · #gs059-fr (rotates FR pages 05-08)
// Page links: #d08/<ar|fr>/<NN>   (AR: 01 Darija · 02,03,04 Fousha · FR: 05-08)
// Images: public/products/d08/gs059/<lang>/<page>/<n>.jpg (1200px q85)
// Kept separate from the other landing files so its price (350/600) never touches other models.

export const D08_LANGS = { 'gs059-ar': 'ar', 'gs059-fr': 'fr' }
export const D08_PAGE_IDS = { ar: ['01', '02', '03', '04'], fr: ['05', '06', '07', '08'] }
export const D08_CAMPAIGN = l => 'd08-gs059-' + l
// 20 Dec: own campaign + link #gs059-2pages (pages 09, 10 only), old links unchanged
export const D08_2P = { link: 'gs059-2pages', campaign: 'd08-gs059-ar2', ids: ['09', '10'] }

const NAME   = 'GS059'
const COLORS = { ar: [['Noir', 'أسود']], fr: [['Noir', 'Noir']] }
const SIZES  = [39, 40, 41, 42, 43, 44]
const OFFERS = [{ qty: 1, prix: 390, old: 420 }, { qty: 2, prix: 680 }]

const TXT = {
  ar: {
    dir: 'rtl',
    one: 'حذاء واحد', two: 'جوج أحذية', cur: 'درهم',
    save: 'وفر 100 درهم',
    promo: ['عرض حصري محدود', 'ابتداءً من يوم 20/12/2026'],
    title: <>اطلب <span>الحذاء ديالك</span> دابا</>,
    sub: 'الدفع عند الاستلام · التوصيل لجميع المدن',
    color: 'اللون', size: 'المقاس', shoe: i => 'الحذاء ' + (i === 0 ? 'الأول' : 'الثاني'),
    nom: 'الاسم الكامل', tel: 'رقم الهاتف', ville: 'المدينة', adresse: 'العنوان',
    quartier: '— اختار المقاطعة —', other: 'حي آخر',
    cta: p => `اطلب الآن — ${p} درهم`, sticky: p => `اطلب دابا — ${p} درهم`,
    trust: ['🚚', 'توصيل سريع', '💵', 'الدفع عند الاستلام', '🔁', 'تبديل المقاس'],
    eSize: 'اختار المقاس', eNom: 'دخل الاسم الكامل', eTel: 'رقم الهاتف خاصو يكون 06 ولا 07 + 8 أرقام',
    eVille: 'كتب المدينة', eQuartier: 'اختار المقاطعة ديالك فكازا', eAdresse: 'دخل العنوان',
    eGen: 'وقع مشكل، عاود من فضلك',
    okTitle: <>شكراً! <span>الطلب ديالك توصلنا</span></>,
    okSub: 'غادي نتاصلو بيك فأقرب وقت باش نأكدو الطلب', okRef: 'رقم الطلب:',
    ticker: ['🚚 التوصيل مجاني', '💵 الدفع عند الاستلام', '📦 حل الكولي وقلّب قبل ما تخلص']
  },
  fr: {
    dir: 'ltr',
    one: '1 paire', two: '2 paires', cur: 'DH',
    save: 'Économisez 100 DH',
    promo: ['Offre exclusive limitée', 'à partir du 20/12/2026'],
    title: <>Commandez <span>votre paire</span> maintenant</>,
    sub: 'Paiement à la livraison · Livraison partout au Maroc',
    color: 'Couleur', size: 'Pointure', shoe: i => (i === 0 ? '1ʳᵉ' : '2ᵉ') + ' paire',
    nom: 'Nom complet', tel: 'Téléphone', ville: 'Ville', adresse: 'Adresse',
    quartier: '— Choisissez le quartier —', other: 'Autre quartier',
    cta: p => `Commander maintenant — ${p} DH`, sticky: p => `Commander — ${p} DH`,
    trust: ['🚚', 'Livraison rapide', '💵', 'Paiement à la livraison', '🔁', 'Échange de taille'],
    eSize: 'Choisissez la pointure', eNom: 'Entrez votre nom complet', eTel: 'Le numéro doit commencer par 06 ou 07 (10 chiffres)',
    eVille: 'Entrez votre ville', eQuartier: 'Choisissez votre quartier à Casablanca', eAdresse: 'Entrez votre adresse',
    eGen: 'Une erreur est survenue, réessayez',
    okTitle: <>Merci ! <span>Commande reçue</span></>,
    okSub: 'Nous vous appelons très vite pour confirmer la commande', okRef: 'N° de commande :',
    ticker: ['🚚 Livraison gratuite', '💵 Paiement à la livraison', '📦 Ouvrez le colis avant de payer']
  }
}

const CASA_QUARTIERS = [
  'Sidi Maarouf','Lissasfa','Moulay Rachid','Sidi Othmane','Sbata','Beauséjour','Oasis',
  'Bourgogne','Ain Diab','Centre Ville','Derb Omar','Derb Sultan','Oulfa','Mers Sultan',
  'Maarif','Ain Chock','Californie','Hay Hassani','Bernoussi','Ain Sebaa','Anassi',
  'Sidi Moumen','Hay Mohammadi','Ain Borja','Roches Noires','Anfa','Sidi Hajjaj',
  'Tacharouk','Lahraouyine','Bournazel'
]
const isCasa = v => {
  const s = (v || '').trim().toLowerCase().replace(/\s+/g, ' ')
  if (!s) return false
  return /^(casa|casablanca|casa blanca|kaza|kasa|dar el beida|dar beida)\b/.test(s) ||
    /^(كازا|كازابلانكا|كازا بلانكا|الدار البيضاء|الدارالبيضاء|البيضاء|الدار البيضا|البيضا)/.test(s)
}
const normalizePhone = v => {
  let s = String(v || '')
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06F0))
    .replace(/[^\d+]/g, '')
  if (s.startsWith('+')) s = s.slice(1)
  if (s.startsWith('00212')) s = '0' + s.slice(5)
  else if (s.startsWith('212')) s = '0' + s.slice(3)
  if (s.startsWith('00')) s = s.slice(1)
  if (/^[67]\d{8}$/.test(s)) s = '0' + s
  return s
}

// ── TRACKING (campaign-based: /api/lp2/*) ─────────────────────
const post = (url, body) =>
  fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).catch(() => {})
const ss = {
  get: k => { try { return sessionStorage.getItem(k) } catch { return null } },
  set: (k, v) => { try { sessionStorage.setItem(k, v) } catch {} }
}

const BG = '#000', CARD = '#0d0b09', GOLD = '#c8a27a', LINE = '#5a4632'

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap');
  .d08 { background:${BG}; min-height:100vh; font-family:'Tajawal',sans-serif; color:#f3ece4; }
  .d08-wrap { max-width:560px; margin:0 auto; background:${BG}; }
  .d08-img { display:block; width:100%; height:auto; background:#111; }
  .d08-form { padding:22px 16px 110px; }
  .d08-box { background:${CARD}; border:1px solid ${LINE}; border-radius:18px; padding:18px 16px; }
  .d08-h { text-align:center; font-size:22px; font-weight:900; margin:0 0 4px; }
  .d08-h span { color:${GOLD}; }
  .d08-sub { text-align:center; font-size:13px; color:#a8998a; margin-bottom:16px; }
  .d08-promo { position:relative; overflow:hidden; animation:d08Glow 2s ease-in-out infinite; text-align:center; background:#c0392b; color:#fff; border-radius:12px; padding:9px 10px; margin-bottom:20px; font-size:17px; font-weight:900; }
  .d08-promo::after { content:''; position:absolute; top:0; bottom:0; left:0; width:45%; pointer-events:none;
    background:linear-gradient(100deg, transparent, rgba(255,255,255,.45), transparent); transform:translateX(-120%); animation:d08Shine 3s ease-in-out infinite; }
  .d08-promo i { display:inline-block; font-style:normal; transform-origin:50% 90%; animation:d08Fire .7s ease-in-out infinite alternate; }
  .d08-old { position:relative; display:inline-block; font-size:16px; font-weight:800; opacity:.75; padding:0 4px; margin-top:3px; text-decoration:line-through #d11f0c 2px; }
  .d08-old::after { content:''; position:absolute; left:0; right:0; top:48%; height:3px; border-radius:3px; background:#d11f0c;
    transform:rotate(-9deg) scaleX(1); transform-origin:100% 50%; animation:d08Strike 3s ease-in-out infinite; }
  .d08-sticky .d08-old { margin:0 10px 0 0; }
  .d08-offer .d08-old { display:table; margin:4px auto 0; font-size:18px; }
  .d08-offer .d08-new { animation:d08Pop 3s ease-in-out infinite; }
  @keyframes d08Glow { 0%,100% { box-shadow:0 0 0 0 rgba(231,76,60,.55) } 50% { box-shadow:0 0 22px 3px rgba(231,76,60,.55) } }
  @keyframes d08Shine { 0%,35% { transform:translateX(-120%) } 80%,100% { transform:translateX(340%) } }
  @keyframes d08Fire { from { transform:scale(1) rotate(-6deg) } to { transform:scale(1.18) rotate(6deg) } }
  @keyframes d08Strike { 0%,8% { transform:rotate(-9deg) scaleX(0) } 28%,100% { transform:rotate(-9deg) scaleX(1) } }
  @keyframes d08Pop { 0%,24%,56%,100% { transform:scale(1) } 38% { transform:scale(1.16) } }
  .d08-promo small { display:block; font-size:13px; font-weight:700; opacity:.95; }
  .d08-offers { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:16px; }
  .d08-offer { position:relative; border:1.5px solid ${LINE}; border-radius:14px; padding:12px 8px;
    text-align:center; cursor:pointer; background:#000; color:#f3ece4; font-family:inherit; }
  .d08-offer.on { background:${GOLD}; border-color:${GOLD}; color:#1a120a; }
  .d08-offer b { display:block; font-size:24px; font-weight:900; margin-top:2px; }
  .d08-save { position:absolute; top:-10px; left:50%; transform:translateX(-50%); white-space:nowrap;
    background:#c0392b; color:#fff; font-size:10px; font-weight:800; padding:2px 8px; border-radius:20px; }
  .d08-lbl { font-size:13px; color:#a8998a; margin:12px 0 6px; font-weight:700; }
  .d08-chips { display:flex; gap:6px; flex-wrap:wrap; }
  .d08-chip { padding:8px 12px; border-radius:10px; border:1.5px solid ${LINE}; background:#000;
    color:#f3ece4; font-family:inherit; font-size:13px; font-weight:700; cursor:pointer; min-width:44px; }
  .d08-chip.on { background:${GOLD}; border-color:${GOLD}; color:#1a120a; }
  .d08-pair { border-top:1px dashed ${LINE}; margin-top:12px; padding-top:4px; }
  .d08-in { width:100%; box-sizing:border-box; padding:13px 14px; margin-top:10px; border-radius:12px;
    border:1.5px solid ${LINE}; background:#000; color:#fff; font-family:inherit; font-size:15px; outline:none; }
  .d08-in:focus { border-color:${GOLD}; }
  .d08-in.bad { border-color:#ff6b5a !important; box-shadow:0 0 0 2px rgba(255,107,90,.25); }
  .d08-chips.bad { border:1.5px solid #ff6b5a; border-radius:12px; padding:6px; }
  .d08-ferr { color:#ff8a7a; font-size:12.5px; font-weight:700; margin-top:5px; }
  .d08-cta { width:100%; margin-top:16px; padding:16px; border:none; border-radius:14px; cursor:pointer;
    background:${GOLD}; color:#1a120a; font-family:inherit; font-size:18px; font-weight:900; animation:d08Pulse 1.8s infinite; }
  .d08-cta:disabled { opacity:.6; animation:none; }
  .d08-err { margin-top:10px; color:#ff8a7a; font-size:13px; text-align:center; font-weight:700; }
  .d08-trust { display:flex; justify-content:space-around; margin-top:14px; font-size:11px; color:#a8998a; text-align:center; }
  .d08-sticky { position:fixed; bottom:0; left:0; right:0; z-index:50; padding:10px 12px;
    background:linear-gradient(to top, #000 70%, rgba(0,0,0,0)); }
  .d08-sticky button { display:block; width:100%; max-width:536px; margin:0 auto; padding:15px; border:none; border-radius:14px;
    background:${GOLD}; color:#1a120a; font-family:'Tajawal',sans-serif; font-size:17px; font-weight:900; cursor:pointer;
    box-shadow:0 6px 24px rgba(200,162,122,.35); }
  @keyframes d08Pulse { 0%,100% { transform:scale(1) } 50% { transform:scale(1.025) } }
  .d08-ticker { position:sticky; top:0; z-index:60; overflow:hidden; white-space:nowrap;
    background:${GOLD}; color:#1a120a; border-bottom:1px solid #8e6f4d; box-shadow:0 4px 14px rgba(0,0,0,.5); }
  .d08-ticker .d08-track { display:inline-flex; gap:38px; padding:10px 0; font-weight:800; font-size:14px;
    animation:d08Tick 16s linear infinite; }
  .d08-ticker .d08-track span { display:inline-flex; align-items:center; gap:6px; }
  @keyframes d08Tick { from { transform:translateX(0) } to { transform:translateX(50%) } }
  @media (prefers-reduced-motion: reduce) { .d08-ticker .d08-track, .d08-cta, .d08-promo, .d08-promo::after, .d08-promo i, .d08-old::after, .d08-new { animation:none !important; } }
`

export default function LandingD08({ lang, id }) {
  const L      = lang === 'fr' ? 'fr' : 'ar'
  const T      = TXT[L]
  const COLS   = COLORS[L]
  const c      = L === 'ar' && D08_2P.ids.includes(id) ? D08_2P.campaign : D08_CAMPAIGN(L)
  const dims   = D08_DIMS[L]
  const lp     = dims[id] ? id : D08_PAGE_IDS[L][0]
  const imgs   = dims[lp]
  const key    = c + '_' + lp
  const imgBase = `/products/d08/gs059/${L}/${lp}/`
  const pxName  = `${NAME} ${L.toUpperCase()} ${lp}`

  const [offer,    setOffer]    = useState(0)
  const [pairs,    setPairs]    = useState([{ couleur: COLS[0][0], taille: '' }, { couleur: COLS[0][0], taille: '' }])
  const [form,     setForm]     = useState({ nom: '', tel: '', adresse: '', ville: '' })
  const [quartier, setQuartier] = useState('')
  const [error,    setError]    = useState('')
  const [errField, setErrField] = useState('')
  const [loading,  setLoading]  = useState(false)
  const [success,  setSuccess]  = useState(null)
  const [showSticky, setShowSticky] = useState(true)
  const formRef = useRef(null)
  const t0 = useRef(Date.now())
  // anonymous behavior report (Arabic pages only, admin tab 👁️)
  useBehavior({ on: L === 'ar', c, lp, pre: 'd08', done: !!success })

  // visit (once per session per page) + landing time
  useEffect(() => {
    window.scrollTo(0, 0)
    const saved = ss.get('lp2_t0_' + key)
    if (saved) t0.current = parseInt(saved, 10)
    else { ss.set('lp2_t0_' + key, String(t0.current)); post('/api/lp2/event', { c, lp, type: 'visit' }) }
    fbPixel('ViewContent', { content_name: pxName, value: OFFERS[0].prix, currency: 'MAD' })
    ttPixel('ViewContent', { content_id: NAME, content_type: 'product', content_name: pxName, value: OFFERS[0].prix, currency: 'MAD' })
  }, [key])

  // form reached + hide sticky button while the form is visible
  useEffect(() => {
    const el = formRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => {
      setShowSticky(!e.isIntersecting)
      if (e.isIntersecting && !ss.get('lp2_form_' + key)) {
        ss.set('lp2_form_' + key, '1'); post('/api/lp2/event', { c, lp, type: 'form' })
        fbPixel('InitiateCheckout', { content_name: pxName, value: OFFERS[0].prix, currency: 'MAD' })
        ttPixel('InitiateCheckout', { content_id: NAME, content_type: 'product', content_name: pxName, value: OFFERS[0].prix, currency: 'MAD' })
      }
    }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [key])

  // time on page (visible only), sent when leaving / hiding
  useEffect(() => {
    let start = document.visibilityState === 'visible' ? Date.now() : null
    const flush = () => {
      if (start === null) return
      const ms = Date.now() - start
      start = null
      if (ms < 500) return
      const first = !ss.get('lp2_stay_' + key)
      ss.set('lp2_stay_' + key, '1')
      const body = JSON.stringify({ c, lp, ms, first })
      try {
        if (navigator.sendBeacon) navigator.sendBeacon('/api/lp2/stay', new Blob([body], { type: 'application/json' }))
        else fetch('/api/lp2/stay', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true })
      } catch {}
    }
    const onVis = () => { if (document.visibilityState === 'hidden') flush(); else if (start === null) start = Date.now() }
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('pagehide', flush)
    return () => { flush(); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('pagehide', flush) }
  }, [key])

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))
  const setPair = (i, k, v) => setPairs(ps => ps.map((p, j) => j === i ? { ...p, [k]: v } : p))
  const goForm = () => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const o = OFFERS[offer]
  const used = pairs.slice(0, o.qty)

  const fail = (field, msg) => {
    try { window.dispatchEvent(new Event('faris:formerror')) } catch {}
    setError(msg); setErrField(field)
    post('/api/lp2/formerror', { c, lp, field })
    setTimeout(() => {
      const el = document.getElementById('d08-f-' + field)
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); if (el.focus && el.tagName !== 'DIV') el.focus() }
    }, 30)
  }
  const ferr = f => errField === f && error ? <div className="d08-ferr">⚠️ {error}</div> : null

  const submit = async () => {
    const tel = normalizePhone(form.tel)
    if (tel !== form.tel) setForm(f => ({ ...f, tel }))
    const noSize = used.findIndex(p => !p.taille)
    if (noSize !== -1)                   return fail('taille' + noSize, T.eSize)
    if (!form.nom.trim())                return fail('nom', T.eNom)
    if (!/^0[67]\d{8}$/.test(tel))       return fail('tel', T.eTel)
    if (!form.ville.trim())              return fail('ville', T.eVille)
    if (isCasa(form.ville) && !quartier) return fail('quartier', T.eQuartier)
    if (!form.adresse.trim())            return fail('adresse', T.eAdresse)
    setError(''); setErrField(''); setLoading(true)
    try {
      // clean order: "GS059 Noir 42" / "GS059 Noir 42 + GS059 Marron 43"
      const last   = used[used.length - 1]
      const before = used.slice(0, -1).map(p => `${NAME} ${p.couleur} ${p.taille} + `).join('')
      const ville  = isCasa(form.ville) ? `Casablanca - ${quartier}` : form.ville.trim()
      const res = await createOrder({
        ...form, tel, ville,
        couleur: last.couleur,
        taille:  last.taille,
        produit: `${before}${NAME}`,
        prix: o.prix, langue: L
      })
      if (!res || !res.success) {
        post('/api/lp2/formerror', { c, lp, field: 'server_' + (res?.field || 'other') })
        if (res?.field) return fail(res.field, res.error || T.eGen)
        setError(res?.error || T.eGen); return
      }
      const ms = Date.now() - t0.current
      if (!ss.get('lp2_order_' + key + '_' + res.ref)) {
        ss.set('lp2_order_' + key + '_' + res.ref, '1')
        post('/api/lp2/event', { c, lp, type: 'order', ms, qty: o.qty, prix: o.prix, ref: res.ref })
      }
      fbPixel('Purchase', { value: o.prix, currency: 'MAD', content_name: pxName, num_items: o.qty })
      const ttOrder = { content_id: NAME, content_type: 'product', content_name: pxName, quantity: o.qty, value: o.prix, currency: 'MAD' }
      ttPixel('PlaceAnOrder', ttOrder)
      ttPixel('CompletePayment', ttOrder)
      setSuccess(res)
      setTimeout(() => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50)
    } catch (e) {
      post('/api/lp2/formerror', { c, lp, field: 'network' })
      setError(T.eGen)
    } finally { setLoading(false) }
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="d08" dir={T.dir}>
        <div className="d08-wrap">

          {/* ticker banner: free delivery · pay on delivery · open the parcel */}
          <div className="d08-ticker" aria-label={[...T.promo, ...T.ticker].join(' · ')}>
            <div className="d08-track" aria-hidden="true">
              {[0, 1, 2, 3].flatMap(k => ['🔥 ' + T.promo.join(' '), ...T.ticker].map((t, i) => <span key={k + '-' + i}>{t}</span>))}
            </div>
          </div>

          {imgs.map(([w, h], i) => (
            <img key={i} className="d08-img" src={`${imgBase}${i + 1}.jpg`}
              width={w} height={h} alt={`${NAME} ${i + 1}`}
              loading={i < 2 ? 'eager' : 'lazy'} fetchpriority={i === 0 ? 'high' : 'auto'} decoding="async" />
          ))}

          <div className="d08-form" ref={formRef}>
            <div className="d08-box">
              {success ? (
                <div style={{ textAlign: 'center', padding: '18px 0' }}>
                  <div style={{ fontSize: 46 }}>✅</div>
                  <div className="d08-h">{T.okTitle}</div>
                  <div className="d08-sub" style={{ marginTop: 8 }}>{T.okSub}</div>
                  <div style={{ fontSize: 13, color: GOLD, fontWeight: 800 }}>{T.okRef} {success.ref}</div>
                </div>
              ) : (
                <>
                  <div className="d08-h">{T.title}</div>
                  <div className="d08-sub">{T.sub}</div>

                  <div className="d08-promo"><i>🔥</i> {T.promo[0]} <i>🔥</i><small>{T.promo[1]}</small></div>
                  <div className="d08-offers">
                    {OFFERS.map((of, i) => (
                      <button key={i} className={'d08-offer' + (offer === i ? ' on' : '')} onClick={() => setOffer(i)}>
                        {i === 1 && <span className="d08-save">{T.save}</span>}
                        <span style={{ fontSize: 13, fontWeight: 700 }}>{i === 0 ? T.one : T.two}</span>
                        {of.old && <span className="d08-old">{of.old} {T.cur}</span>}
                        <b className={of.old ? 'd08-new' : ''}>{of.prix} {T.cur}</b>
                      </button>
                    ))}
                  </div>

                  {used.map((p, i) => (
                    <div key={i} className={i > 0 ? 'd08-pair' : ''}>
                      {o.qty > 1 && <div className="d08-lbl" style={{ color: GOLD }}>{T.shoe(i)}</div>}
                      <div className="d08-lbl">{T.color}</div>
                      <div className="d08-chips">
                        {COLS.map(([val, label]) => (
                          <button key={val} className={'d08-chip' + (p.couleur === val ? ' on' : '')}
                            onClick={() => setPair(i, 'couleur', val)}>{label}</button>
                        ))}
                      </div>
                      <div className="d08-lbl">{T.size}</div>
                      <div id={'d08-f-taille' + i} className={'d08-chips' + (errField === 'taille' + i ? ' bad' : '')}>
                        {SIZES.map(t => (
                          <button key={t} className={'d08-chip' + (p.taille === String(t) ? ' on' : '')}
                            onClick={() => { setPair(i, 'taille', String(t)); if (errField === 'taille' + i) { setErrField(''); setError('') } }}>{t}</button>
                        ))}
                      </div>
                      {ferr('taille' + i)}
                    </div>
                  ))}

                  <input id="d08-f-nom" className={'d08-in' + (errField === 'nom' ? ' bad' : '')} placeholder={T.nom}
                    value={form.nom} onChange={set('nom')} autoComplete="name" />
                  {ferr('nom')}
                  <input id="d08-f-tel" className={'d08-in' + (errField === 'tel' ? ' bad' : '')} placeholder={T.tel}
                    inputMode="tel" type="tel" autoComplete="tel" maxLength={20}
                    value={form.tel} onChange={set('tel')} onBlur={() => setForm(f => ({ ...f, tel: normalizePhone(f.tel) }))} />
                  {ferr('tel')}
                  <input id="d08-f-ville" className={'d08-in' + (errField === 'ville' ? ' bad' : '')} placeholder={T.ville}
                    value={form.ville} onChange={e => { set('ville')(e); if (!isCasa(e.target.value)) setQuartier('') }} />
                  {ferr('ville')}
                  {isCasa(form.ville) && (
                    <select id="d08-f-quartier" className={'d08-in' + (errField === 'quartier' ? ' bad' : '')} value={quartier}
                      onChange={e => setQuartier(e.target.value)} style={{ borderColor: quartier ? LINE : GOLD }}>
                      <option value="">{T.quartier}</option>
                      {CASA_QUARTIERS.map(q => <option key={q} value={q}>{q}</option>)}
                      <option value="Autre">{T.other}</option>
                    </select>
                  )}
                  {isCasa(form.ville) && ferr('quartier')}
                  <input id="d08-f-adresse" className={'d08-in' + (errField === 'adresse' ? ' bad' : '')} placeholder={T.adresse}
                    value={form.adresse} onChange={set('adresse')} autoComplete="street-address" />
                  {ferr('adresse')}

                  <button className="d08-cta" onClick={submit} disabled={loading}>{loading ? '...' : T.cta(o.prix)}</button>
                  {error && !errField && <div className="d08-err">{error}</div>}

                  <div className="d08-trust">
                    <span>{T.trust[0]}<br />{T.trust[1]}</span>
                    <span>{T.trust[2]}<br />{T.trust[3]}</span>
                    <span>{T.trust[4]}<br />{T.trust[5]}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {showSticky && !success && (
          <div className="d08-sticky"><button onClick={goForm}>{T.sticky(o.prix)}{o.old && <span className="d08-old">{o.old}</span>}</button></div>
        )}
      </div>
      <WaHelp lang={L} product={NAME} page={c + '/' + lp} done={!!success} soft={L === 'ar'} />
      <ExitSurvey on={L === 'ar'} c={c} pre="d08" done={!!success} onOrder={goForm} />
    </>
  )
}
