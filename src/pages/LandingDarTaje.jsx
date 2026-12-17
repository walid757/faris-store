import React, { useState, useEffect, useRef } from 'react'
import { fbPixel, ttPixel } from '../api/client.js'

// ── DAR TAJE — Spanish landing page (copper pack: 1 bottle 1L + 2 big glasses) ──
// Link: #dar-taje · campaign 'dt-es' (page 01) · orders go to /api/orders-es (Spanish phone numbers)
// Images: public/products/dartaje/<n>.(webp|jpg) from Desktop 'nouveau produit nhas le 17 dec/PAGE_ES_Dar_Taje'
// Price: 1 pack 1500 DH ≈ 139 € · 2 packs 2500 DH ≈ 229 € (saving 500 DH ≈ 49 €)

export const DT_CAMPAIGN = 'dt-es'
export const DT_PAGE_IDS = ['01']

const NAME   = 'Dar Taje Pack Cobre'
const OFFERS = [{ qty: 1, prix: 139, mad: 1500 }, { qty: 2, prix: 229, mad: 2500 }]
const IMGS   = [['1.webp', 540, 946], ['2.jpg', 1080, 1080], ['3.jpg', 1080, 1023], ['4.webp', 540, 934],
                ['5.jpg', 1080, 1112], ['6.jpg', 1080, 773], ['7.jpg', 1080, 995]]
const BASE   = '/products/dartaje/'

const T = {
  one: '1 Pack', two: '2 Packs', save: 'Ahorra 49 €',
  sub1: '1 botella 1L + 2 vasos', sub2: '2 botellas + 4 vasos',
  title: <>Pide tu <span>pack de cobre</span> ahora</>,
  sub: 'Pago contra reembolso · Envío gratis a toda España',
  delivery: '📦 Entrega en unos 10 días después del pedido',
  nom: 'Nombre y apellidos', tel: 'Teléfono (ej. 612 345 678)', ville: 'Ciudad', cp: 'Código postal', adresse: 'Dirección (calle, número, piso)',
  cta: p => `Pedir ahora — ${p} €`, sticky: p => `Pedir ahora — ${p} €`,
  trust: ['🚚', 'Envío gratis', '💶', 'Pago al recibir', '📦', 'Abre y comprueba'],
  eNom: 'Escribe tu nombre y apellidos', eTel: 'Teléfono español de 9 cifras (ej. 612 345 678)',
  eVille: 'Escribe tu ciudad', eCp: 'Código postal de 5 cifras', eAdresse: 'Escribe tu dirección',
  eGen: 'Ha ocurrido un error, inténtalo de nuevo',
  okTitle: <>¡Gracias! <span>Pedido recibido</span></>,
  okSub: 'Te llamaremos muy pronto para confirmar tu pedido. Recibirás tu pack en unos 10 días.', okRef: 'N.º de pedido:',
  ticker: ['📦 Entrega en unos 10 días', '🚚 Envío gratis', '💶 Pago contra reembolso', '📦 Abre el paquete antes de pagar', '✋ Hecho a mano en Marruecos']
}

// Spanish phone → "+34XXXXXXXXX" (9 digits starting 6, 7, 8 or 9)
const normalizePhoneES = v => {
  let s = String(v || '').replace(/[^\d+]/g, '')
  if (s.startsWith('+')) s = s.slice(1)
  if (s.startsWith('0034')) s = s.slice(4)
  else if (s.startsWith('34') && s.length === 11) s = s.slice(2)
  return s
}
const okPhoneES = s => /^[6789]\d{8}$/.test(s)

const post = (url, body) =>
  fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).catch(() => {})
const ss = {
  get: k => { try { return sessionStorage.getItem(k) } catch { return null } },
  set: (k, v) => { try { sessionStorage.setItem(k, v) } catch {} }
}

const BG = '#000', CARD = '#0d0b09', GOLD = '#d4935a', LINE = '#5a4632'

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Readex+Pro:wght@400;500;700&display=swap');
  .dt { background:${BG}; min-height:100vh; font-family:'Readex Pro',sans-serif; color:#f3ece4; }
  .dt-wrap { max-width:560px; margin:0 auto; background:${BG}; }
  .dt-img { display:block; width:100%; height:auto; background:#000; }
  .dt-form { padding:22px 16px 110px; }
  .dt-box { background:${CARD}; border:1px solid ${LINE}; border-radius:18px; padding:18px 16px; }
  .dt-h { text-align:center; font-size:22px; font-weight:700; margin:0 0 4px; }
  .dt-h span { color:${GOLD}; }
  .dt-sub { text-align:center; font-size:13px; color:#a8998a; margin-bottom:16px; }
  .dt-deliv { text-align:center; font-size:13.5px; font-weight:700; color:#1a120a; background:#f3d9b8;
    border-radius:10px; padding:8px 10px; margin:-6px 0 16px; }
  .dt-offers { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:8px; }
  .dt-offer { position:relative; border:1.5px solid ${LINE}; border-radius:14px; padding:12px 8px;
    text-align:center; cursor:pointer; background:#000; color:#f3ece4; font-family:inherit; }
  .dt-offer.on { background:${GOLD}; border-color:${GOLD}; color:#1a120a; }
  .dt-offer b { display:block; font-size:26px; font-weight:700; margin-top:2px; }
  .dt-offer small { display:block; font-size:11px; opacity:.8; margin-top:2px; }
  .dt-save { position:absolute; top:-10px; left:50%; transform:translateX(-50%); white-space:nowrap;
    background:#c0392b; color:#fff; font-size:10px; font-weight:700; padding:2px 8px; border-radius:20px; }
  .dt-in { width:100%; box-sizing:border-box; padding:13px 14px; margin-top:10px; border-radius:12px;
    border:1.5px solid ${LINE}; background:#000; color:#fff; font-family:inherit; font-size:15px; outline:none; }
  .dt-in:focus { border-color:${GOLD}; }
  .dt-in.bad { border-color:#ff6b5a !important; box-shadow:0 0 0 2px rgba(255,107,90,.25); }
  .dt-row { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
  .dt-ferr { color:#ff8a7a; font-size:12.5px; font-weight:700; margin-top:5px; }
  .dt-cta { width:100%; margin-top:16px; padding:16px; border:none; border-radius:14px; cursor:pointer;
    background:${GOLD}; color:#1a120a; font-family:inherit; font-size:18px; font-weight:700; animation:dtPulse 1.8s infinite; }
  .dt-cta:disabled { opacity:.6; animation:none; }
  .dt-err { margin-top:10px; color:#ff8a7a; font-size:13px; text-align:center; font-weight:700; }
  .dt-trust { display:flex; justify-content:space-around; margin-top:14px; font-size:11px; color:#a8998a; text-align:center; }
  .dt-sticky { position:fixed; bottom:0; left:0; right:0; z-index:50; padding:10px 12px;
    background:linear-gradient(to top, #000 70%, rgba(0,0,0,0)); }
  .dt-sticky button { display:block; width:100%; max-width:536px; margin:0 auto; padding:15px; border:none; border-radius:14px;
    background:${GOLD}; color:#1a120a; font-family:'Readex Pro',sans-serif; font-size:17px; font-weight:700; cursor:pointer;
    box-shadow:0 6px 24px rgba(212,147,90,.35); }
  @keyframes dtPulse { 0%,100% { transform:scale(1) } 50% { transform:scale(1.025) } }
  .dt-ticker { position:sticky; top:0; z-index:60; overflow:hidden; white-space:nowrap;
    background:${GOLD}; color:#1a120a; box-shadow:0 4px 14px rgba(0,0,0,.5); }
  .dt-ticker .dt-track { display:inline-flex; gap:38px; padding:10px 0; font-weight:700; font-size:14px;
    animation:dtTick 18s linear infinite; }
  @keyframes dtTick { from { transform:translateX(0) } to { transform:translateX(-50%) } }
  @media (prefers-reduced-motion: reduce) { .dt-ticker .dt-track, .dt-cta { animation:none; } }
`

export default function LandingDarTaje() {
  const c = DT_CAMPAIGN, lp = DT_PAGE_IDS[0], key = c + '_' + lp
  const [offer,    setOffer]    = useState(0)
  const [form,     setForm]     = useState({ nom: '', tel: '', ville: '', cp: '', adresse: '' })
  const [error,    setError]    = useState('')
  const [errField, setErrField] = useState('')
  const [loading,  setLoading]  = useState(false)
  const [success,  setSuccess]  = useState(null)
  const [showSticky, setShowSticky] = useState(true)
  const formRef = useRef(null)
  const t0 = useRef(Date.now())
  const o = OFFERS[offer]

  useEffect(() => {
    document.documentElement.lang = 'es'
    window.scrollTo(0, 0)
    const saved = ss.get('lp2_t0_' + key)
    if (saved) t0.current = parseInt(saved, 10)
    else { ss.set('lp2_t0_' + key, String(t0.current)); post('/api/lp2/event', { c, lp, type: 'visit' }) }
    fbPixel('ViewContent', { content_name: NAME, value: OFFERS[0].prix, currency: 'EUR' })
    ttPixel('ViewContent', { content_id: 'DARTAJE', content_type: 'product', content_name: NAME, value: OFFERS[0].prix, currency: 'EUR' })
  }, [])

  useEffect(() => {
    const el = formRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => {
      setShowSticky(!e.isIntersecting)
      if (e.isIntersecting && !ss.get('lp2_form_' + key)) {
        ss.set('lp2_form_' + key, '1'); post('/api/lp2/event', { c, lp, type: 'form' })
        fbPixel('InitiateCheckout', { content_name: NAME, value: OFFERS[0].prix, currency: 'EUR' })
        ttPixel('InitiateCheckout', { content_id: 'DARTAJE', content_type: 'product', content_name: NAME, value: OFFERS[0].prix, currency: 'EUR' })
      }
    }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // time on page (visible only)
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
  }, [])

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))
  const goForm = () => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const fail = (field, msg) => {
    setError(msg); setErrField(field)
    post('/api/lp2/formerror', { c, lp, field })
    setTimeout(() => {
      const el = document.getElementById('dt-f-' + field)
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.focus && el.focus() }
    }, 30)
  }
  const ferr = f => errField === f && error ? <div className="dt-ferr">⚠️ {error}</div> : null

  const submit = async () => {
    const tel = normalizePhoneES(form.tel)
    if (!form.nom.trim())             return fail('nom', T.eNom)
    if (!okPhoneES(tel))              return fail('tel', T.eTel)
    if (!form.ville.trim())           return fail('ville', T.eVille)
    if (!/^\d{5}$/.test(form.cp.trim())) return fail('cp', T.eCp)
    if (!form.adresse.trim())         return fail('adresse', T.eAdresse)
    setError(''); setErrField(''); setLoading(true)
    try {
      const r = await fetch('/api/orders-es', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom: form.nom, tel, ville: form.ville, cp: form.cp.trim(), adresse: form.adresse, qty: o.qty })
      })
      const res = await r.json().catch(() => null)
      if (!res || !res.success) {
        post('/api/lp2/formerror', { c, lp, field: 'server_' + (res?.field || 'other') })
        if (res?.field) return fail(res.field, res.error || T.eGen)
        setError(res?.error || T.eGen); return
      }
      const ms = Date.now() - t0.current
      if (!ss.get('lp2_order_' + key + '_' + res.ref)) {
        ss.set('lp2_order_' + key + '_' + res.ref, '1')
        post('/api/lp2/event', { c, lp, type: 'order', ms, qty: o.qty, prix: o.mad, ref: res.ref })
      }
      fbPixel('Purchase', { value: o.prix, currency: 'EUR', content_name: NAME, num_items: o.qty })
      const ttOrder = { content_id: 'DARTAJE', content_type: 'product', content_name: NAME, quantity: o.qty, value: o.prix, currency: 'EUR' }
      ttPixel('PlaceAnOrder', ttOrder)
      ttPixel('CompletePayment', ttOrder)
      setSuccess(res)
      setTimeout(() => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50)
    } catch (e) {
      post('/api/lp2/formerror', { c, lp, field: 'network' })
      setError(T.eGen)
    } finally { setLoading(false) }
  }

  const inp = (k, extra = {}) => (
    <>
      <input id={'dt-f-' + k} className={'dt-in' + (errField === k ? ' bad' : '')} placeholder={T[k]}
        value={form[k]} onChange={set(k)} {...extra} />
      {ferr(k)}
    </>
  )

  return (
    <>
      <style>{CSS}</style>
      <div className="dt" dir="ltr" lang="es">
        <div className="dt-wrap">
          <div className="dt-ticker" aria-label={T.ticker.join(' · ')}>
            <div className="dt-track" aria-hidden="true">
              {[0, 1, 2, 3].flatMap(k => T.ticker.map((t, i) => <span key={k + '-' + i}>{t}</span>))}
            </div>
          </div>

          {IMGS.map(([f, w, h], i) => (
            <img key={f} className="dt-img" src={BASE + f} width={w} height={h} alt=""
              loading={i < 2 ? 'eager' : 'lazy'} fetchpriority={i === 0 ? 'high' : 'auto'} decoding="async" />
          ))}

          <div className="dt-form" ref={formRef}>
            <div className="dt-box">
              {success ? (
                <div style={{ textAlign: 'center', padding: '18px 0' }}>
                  <div style={{ fontSize: 46 }}>✅</div>
                  <div className="dt-h">{T.okTitle}</div>
                  <div className="dt-sub" style={{ marginTop: 8 }}>{T.okSub}</div>
                  <div style={{ fontSize: 13, color: GOLD, fontWeight: 700 }}>{T.okRef} {success.ref}</div>
                </div>
              ) : (
                <>
                  <div className="dt-h">{T.title}</div>
                  <div className="dt-sub">{T.sub}</div>
                  <div className="dt-deliv">{T.delivery}</div>
                  <div className="dt-offers">
                    {OFFERS.map((of, i) => (
                      <button key={i} className={'dt-offer' + (offer === i ? ' on' : '')} onClick={() => setOffer(i)}>
                        {i === 1 && <span className="dt-save">{T.save}</span>}
                        <span style={{ fontSize: 13, fontWeight: 700 }}>{i === 0 ? T.one : T.two}</span>
                        <b>{of.prix} €</b>
                        <small>{i === 0 ? T.sub1 : T.sub2}</small>
                      </button>
                    ))}
                  </div>
                  {inp('nom', { autoComplete: 'name' })}
                  {inp('tel', { inputMode: 'tel', type: 'tel', autoComplete: 'tel', maxLength: 20 })}
                  <div className="dt-row">
                    <div>{inp('ville', { autoComplete: 'address-level2' })}</div>
                    <div>{inp('cp', { inputMode: 'numeric', autoComplete: 'postal-code', maxLength: 5 })}</div>
                  </div>
                  {inp('adresse', { autoComplete: 'street-address' })}
                  <button className="dt-cta" onClick={submit} disabled={loading}>{loading ? '...' : T.cta(o.prix)}</button>
                  {error && !errField && <div className="dt-err">{error}</div>}
                  <div className="dt-trust">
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
          <div className="dt-sticky"><button onClick={goForm}>{T.sticky(o.prix)}</button></div>
        )}
      </div>
    </>
  )
}
