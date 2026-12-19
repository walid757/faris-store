import React, { useState, useEffect, useRef } from 'react'

// ── "WHY DIDN'T YOU ORDER?" — one-tap survey for landing pages ─
// Shown once per visitor, never to someone who touched a form field or ordered.
// Triggers: scrolled back up (about one screen) after 10s on the page, or 12s in front of the form without touching it.
// The back button is NOT blocked on purpose (ad platforms refuse pages that trap the visitor).
// 'other' opens a short optional comment (event 'faris:note', 200 characters max)
// Answers go through useBehavior (event 'faris:beh'): v = shown · r:<reason> = answer · z = closed
export const REASONS = {
  price: '💰 الثمن غالي عليا',
  shoe:  '👞 ما عجبنيش الحذاء',
  color: '🎨 اللون اللي بغيت ما كاينش',
  trust: '🤔 خايف من الجودة',
  page:  '📄 الصفحة ما واضحاش',
  later: '🕒 غير كنشوف دابا',
  other: '✏️ سبب آخر'
}
const MIN_MS = 10000, FORM_MS = 12000, UP = 0.9

const CSS = `
  @keyframes exs-up { from{transform:translateY(100%)} to{transform:translateY(0)} }
  .exs { position:fixed; left:0; right:0; bottom:0; z-index:180; max-width:560px; margin:0 auto; box-sizing:border-box;
    background:#fff; color:#111; border-radius:18px 18px 0 0; padding:16px 14px 18px; box-shadow:0 -10px 40px rgba(0,0,0,.45);
    animation:exs-up .3s ease; font-family:Tajawal,sans-serif; text-align:center; }
  .exs h4 { margin:0 34px 2px; font-size:17px; font-weight:900; }
  .exs p { margin:0 0 12px; font-size:13px; color:#555; }
  .exs-g { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
  .exs-g button { padding:12px 6px; border-radius:12px; border:1.5px solid #ddd; background:#faf7f3; color:#111;
    font-family:inherit; font-size:13.5px; font-weight:700; cursor:pointer; }
  .exs-g button:last-child { grid-column:1 / -1; }
  .exs textarea { width:100%; box-sizing:border-box; height:84px; resize:none; padding:11px 12px; margin-bottom:10px; border-radius:12px;
    border:1.5px solid #ccc; background:#fff; color:#111; font-family:inherit; font-size:16px; outline:none; }
  .exs textarea:focus { border-color:#c8a27a; }
  .exs-go:disabled { opacity:.5; }
  .exs-x { position:absolute; top:10px; left:10px; width:32px; height:32px; border-radius:50%; border:none; background:#f1f1f1; color:#555; cursor:pointer; }
  .exs-go { width:100%; padding:13px; border:none; border-radius:12px; background:#c8a27a; color:#1a120a; font-family:inherit; font-size:15px; font-weight:900; cursor:pointer; }
`
const beh = code => { try { window.dispatchEvent(new CustomEvent('faris:beh', { detail: code })) } catch {} }
// random order so the first answers are not favoured ("just looking" and "other" stay last)
const shuffled = () => [...Object.keys(REASONS).filter(k => k !== 'later' && k !== 'other').map(k => [Math.random(), k]).sort((a, b) => a[0] - b[0]).map(x => x[1]), 'later', 'other']

export default function ExitSurvey({ on, c, pre, done, onOrder }) {
  const [step, setStep] = useState(0)   // 0 hidden · 1 question · 2 thanks · 3 comment
  const [note, setNote] = useState('')
  const [keys] = useState(shuffled)
  const blocked = useRef(false)

  useEffect(() => {
    if (!on) return
    const KEY = 'faris_survey_' + c
    try { if (localStorage.getItem(KEY)) return } catch {}
    const t0 = Date.now()
    let maxY = window.scrollY, formSince = 0, over = false
    const show = () => {
      if (over || blocked.current || document.querySelector('.wah-card')) return
      over = true
      try { localStorage.setItem(KEY, '1') } catch {}
      setStep(1); beh('v')
    }
    const inForm = el => !!(el && el.closest && el.closest('.' + pre + '-form'))
    const onFocus = e => {
      if (!inForm(e.target) || !['INPUT', 'SELECT'].includes(e.target.tagName)) return
      blocked.current = true
      setStep(s => s === 1 ? 0 : s)
    }
    const onTouch = () => { formSince = 0 }
    const tick = () => {
      if (document.visibilityState !== 'visible') { formSince = 0; return }
      const y = window.scrollY, h = window.innerHeight
      maxY = Math.max(maxY, y)
      const form = document.querySelector('.' + pre + '-form')
      const atForm = form && form.getBoundingClientRect().top <= h / 2
      if (!atForm) formSince = 0
      else if (!formSince) formSince = Date.now()
      if (Date.now() - t0 > MIN_MS && maxY - y > h * UP && !atForm) show()
      else if (formSince && Date.now() - formSince > FORM_MS) show()
    }
    const t = setInterval(tick, 400)
    document.addEventListener('focusin', onFocus)
    window.addEventListener('pointerdown', onTouch, { passive: true })
    return () => {
      clearInterval(t)
      document.removeEventListener('focusin', onFocus)
      window.removeEventListener('pointerdown', onTouch)
    }
  }, [on, c, pre])

  useEffect(() => { if (done) { blocked.current = true; setStep(0) } }, [done])
  useEffect(() => { if (step !== 2) return; const t = setTimeout(() => setStep(0), 7000); return () => clearTimeout(t) }, [step])

  if (!step) return null
  return (
    <div className="exs" dir="rtl" role="dialog">
      <style>{CSS}</style>
      <button className="exs-x" aria-label="close" onClick={() => { if (step === 1) beh('z'); setStep(0) }}>✕</button>
      {step === 1 ? <>
        <h4>شنو خلاك ما تطلبش؟</h4>
        <p>ضغطة وحدة كتعاونا نحسنو الخدمة 🙏</p>
        <div className="exs-g">
          {keys.map(k => <button key={k} onClick={() => { beh('r:' + k); setStep(k === 'other' ? 3 : 2) }}>{REASONS[k]}</button>)}
        </div>
      </> : step === 3 ? <>
        <h4>قول لينا السبب ديالك</h4>
        <p>كتب اللي بغيتي، كنقراو كلشي 🙏</p>
        <textarea value={note} maxLength={200} placeholder="كتب هنا..." onChange={e => setNote(e.target.value)} />
        <button className="exs-go" disabled={!note.trim()} onClick={() => {
          try { window.dispatchEvent(new CustomEvent('faris:note', { detail: note.trim() })) } catch {}
          setStep(2)
        }}>صيفط</button>
      </> : <>
        <h4>شكراً على رأيك 🙏</h4>
        <p>الدفع عند الاستلام، وتقدر تحل الكولي وتقلب قبل ما تخلص.</p>
        <button className="exs-go" onClick={() => { setStep(0); onOrder && onOrder() }}>رجع للطلب</button>
      </>}
    </div>
  )
}
