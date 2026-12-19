import { useEffect, useRef } from 'react'

// ── ANONYMOUS VISITOR BEHAVIOR (landing pages) ────────────────
// Records what a visitor DOES (image watched, seconds, form steps, erased fields, pauses), never what is typed in the order form.
// Only text kept: the comment a visitor chooses to send from the survey (note).
// Sent to /api/lp2/track every 10s when something changed, and when the page is hidden. Report: BehaviorPanel.jsx
// Event codes: i:3 = image 3 · i:form = form · f/w/x:<field> = focus / wrote / erased · o:1|2 = offer · t:42 = size
//              s = pressed order · e:<field> = error · ok = ordered · h = WhatsApp card shown · wa = WhatsApp pressed
//              v = survey shown · r:<reason> = survey answer · z = survey closed (ExitSurvey.jsx)
//              k = sticky button · p = paused 15s inside the form · q = left / switched app · b = came back
export const OWNER_KEY = 'faris_owner_device'
const TICK = 500, SEND = 10000, IDLE = 60000, PAUSE = 15000, MAX_EV = 90

const newState = () => ({
  sid: Math.random().toString(36).slice(2, 10).padEnd(8, '0') + Date.now().toString(36),
  ms: 0, sec: {}, f: {}, ev: [], last: ''
})

export default function useBehavior({ on, c, lp, pre, done }) {
  const add = useRef(() => {})

  useEffect(() => {
    if (!on) return
    try { if (localStorage.getItem(OWNER_KEY)) return } catch {}
    const KEY = 'lp2_beh_' + c + '_' + lp
    let st = null
    try { st = JSON.parse(sessionStorage.getItem(KEY)) } catch {}
    if (!st || !st.sid) st = newState()
    let dirty = true, lastAct = Date.now(), cand = '', candMs = 0, paused = false, card = false
    let errId = '', prevT = Date.now()
    const len = {}

    const push = code => {
      if (st.ev.length < MAX_EV || (code[0] === 'r' && st.ev.length < MAX_EV + 5)) st.ev.push([Math.round(st.ms / 1000), code])
      dirty = true
    }
    add.current = push
    const act = () => { lastAct = Date.now(); paused = false }
    const fieldOf = el => {
      const id = (el && el.id) || ''
      return id.startsWith(pre + '-f-') ? id.slice(pre.length + 3) : ''
    }

    // what is in the middle of the screen: the form or image n
    const section = () => {
      const y = window.innerHeight / 2
      const form = document.querySelector('.' + pre + '-form')
      if (form && form.getBoundingClientRect().top <= y) return 'form'
      const imgs = document.querySelectorAll('.' + pre + '-img')
      for (let i = 0; i < imgs.length; i++) {
        const r = imgs[i].getBoundingClientRect()
        if (r.top <= y && r.bottom > y) return String(i + 1)
      }
      return ''
    }

    const send = () => {
      if (!dirty) return
      dirty = false
      try { sessionStorage.setItem(KEY, JSON.stringify(st)) } catch {}
      const body = JSON.stringify({ c, lp, ...st })
      try {
        if (navigator.sendBeacon) navigator.sendBeacon('/api/lp2/track', new Blob([body], { type: 'application/json' }))
        else fetch('/api/lp2/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {})
      } catch {}
    }

    const tick = () => {
      const now = Date.now(), dt = Math.min(now - prevT, 2000)
      prevT = now
      // a phone left open is not a visitor who is looking: stop counting after 60s without any touch
      if (document.visibilityState !== 'visible' || now - lastAct > IDLE) return
      st.ms += dt
      const s = section()
      if (s) {
        st.sec[s] = (st.sec[s] || 0) + dt
        dirty = true
        if (s === cand) candMs += dt
        else { cand = s; candMs = dt }
        if (candMs >= 1000 && st.last !== s) { st.last = s; push('i:' + s) }
      }
      const fld = fieldOf(document.activeElement)
      if (fld) {
        const o = st.f[fld] || (st.f[fld] = { ms: 0 })
        o.ms += dt
        if (!paused && now - lastAct > PAUSE) { paused = true; push('p') }
      }
      const id = fieldOf(document.querySelector('.' + pre + '-form .bad')).replace(/\d+$/, '')
      if (id !== errId) { errId = id; if (id) push('e:' + id) }
      const has = !!document.querySelector('.wah-card')
      if (has !== card) { card = has; if (has) push('h') }
    }

    const onFocus = e => { const f = fieldOf(e.target); if (f) push('f:' + f) }
    const onInput = e => {
      const f = fieldOf(e.target)
      if (!f) return
      act()
      const n = (e.target.value || '').length, was = len[f] || 0
      const o = st.f[f] || (st.f[f] = { ms: 0 })
      if (n && !was) { o.w = 1; push('w:' + f) }
      if (!n && was) { o.x = (o.x || 0) + 1; push('x:' + f) }
      len[f] = n
    }
    const onClick = e => {
      const b = e.target.closest && e.target.closest('button, a')
      if (!b) return
      const cl = b.classList
      if (cl.contains(pre + '-offer')) push('o:' + (1 + [...b.parentNode.children].indexOf(b)))
      else if (cl.contains(pre + '-chip') && b.closest('[id^="' + pre + '-f-taille"]')) push('t:' + b.textContent.trim())
      else if (cl.contains(pre + '-cta')) push('s')
      else if (cl.contains('wah-btn') || cl.contains('wah-go')) push('wa')
      else if (b.closest('.' + pre + '-sticky')) push('k')
    }
    const onBeh = e => { push(String(e.detail)); if (String(e.detail)[0] === 'r') send() }
    window.addEventListener('faris:beh', onBeh)
    const onNote = e => { st.note = String(e.detail).slice(0, 200); dirty = true; send() }
    window.addEventListener('faris:note', onNote)
    const onVis = () => {
      prevT = Date.now()
      if (document.visibilityState === 'hidden') { push('q'); send() }
      else { act(); push('b') }
    }
    const acts = ['pointerdown', 'touchmove', 'scroll', 'keydown']
    acts.forEach(n => window.addEventListener(n, act, { passive: true }))
    document.addEventListener('focusin', onFocus)
    document.addEventListener('input', onInput)
    document.addEventListener('click', onClick, true)
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('pagehide', send)
    const t1 = setInterval(tick, TICK), t2 = setInterval(send, SEND), t3 = setTimeout(send, 1500)
    return () => {
      send()
      clearInterval(t1); clearInterval(t2); clearTimeout(t3)
      acts.forEach(n => window.removeEventListener(n, act))
      document.removeEventListener('focusin', onFocus)
      document.removeEventListener('input', onInput)
      document.removeEventListener('click', onClick, true)
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('pagehide', send)
      window.removeEventListener('faris:beh', onBeh)
      window.removeEventListener('faris:note', onNote)
      add.current = () => {}
    }
  }, [on, c, lp, pre])

  useEffect(() => { if (done) add.current('ok') }, [done])
}
