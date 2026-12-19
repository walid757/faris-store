import React, { useState, useEffect } from 'react'
import { OWNER_KEY } from './useBehavior.js'
import { REASONS } from './ExitSurvey.jsx'

// ── HOURLY VISITOR BEHAVIOR REPORT (anonymous) ────────────────
const AD = '#070c18', AB = '#0b1525', AB2 = '#1a2f4a', BAR = '#3987e5', INK = '#e2e8f0', MUT = '#94a3b8'
const TZ = 'Africa/Casablanca'
const token = () => sessionStorage.getItem('faris_admin_token') || ''
const FIELD = { nom: 'الاسم', tel: 'الهاتف', ville: 'المدينة', quartier: 'المقاطعة', adresse: 'العنوان', taille: 'المقاس' }
const FIELDS = ['nom', 'tel', 'ville', 'adresse']

const dayOf  = t => new Date(t).toLocaleDateString('en-CA', { timeZone: TZ })
const hourOf = t => Number(new Date(t).toLocaleString('en-GB', { timeZone: TZ, hour: '2-digit', hour12: false }).slice(0, 2)) % 24
const clock  = t => new Date(t).toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit' })
const dur = ms => { const s = Math.round((ms || 0) / 1000); return s < 60 ? s + ' ث' : Math.floor(s / 60) + ' د ' + (s % 60) + ' ث' }
const pct = (a, b) => b ? Math.round(a / b * 100) + '%' : '—'
const avg = (list, f) => list.length ? list.reduce((n, x) => n + f(x), 0) / list.length : 0
const secName = s => s === 'form' ? 'الفورم' : 'الصورة ' + s

const has = (s, re) => s.ev.some(e => re.test(e[1]))
const sawForm = s => !!s.sec.form
const started = s => has(s, /^[wt]:/)
const ordered = s => has(s, /^ok$/)
const erased  = s => has(s, /^x:/)

const word = code => {
  const [a, b] = code.split(':')
  const f = FIELD[b] || b
  return {
    i: b === 'form' ? '📋 وصل للفورم' : '🖼️ صورة ' + b, f: '👆 دخل لخانة ' + f, w: '✍️ كتب ' + f, x: '🧽 مسح ' + f,
    o: b === '2' ? 'اختار جوج أحذية' : 'اختار حذاء واحد', t: 'اختار المقاس ' + b, s: '🛒 ضغط على زر الطلب', e: '⚠️ غلط فـ' + f,
    ok: '✅ كمل الطلب', h: 'بانت ليه بطاقة الواتساب', wa: '💬 ضغط على الواتساب', k: 'ضغط على «اطلب دابا»',
    v: 'بانت ليه الاستمارة', r: '🗣️ جاوب: ' + (REASONS[b] || b), z: 'سد الاستمارة',
    p: '⏸️ وقف 15 ثانية', q: '🚪 خرج', b: '↩️ رجع'
  }[a] || code
}

const Box = ({ title, children }) => (
  <div style={{ background: AB, border: `1px solid ${AB2}`, borderRadius: 14, padding: 14, marginBottom: 14 }}>
    {title && <div style={{ fontSize: 14, fontWeight: 800, color: 'white', marginBottom: 10 }}>{title}</div>}
    {children}
  </div>
)
const Tile = ({ label, value, sub }) => (
  <div style={{ background: AD, border: `1px solid ${AB2}`, borderRadius: 10, padding: '10px 12px' }}>
    <div style={{ fontSize: 11, color: MUT }}>{label}</div>
    <div style={{ fontSize: 20, color: 'white', fontWeight: 800 }}>{value}</div>
    {sub && <div style={{ fontSize: 11, color: MUT }}>{sub}</div>}
  </div>
)
const Bar = ({ v, max }) => (
  <div style={{ flex: 1, height: 10, background: AD, borderRadius: 4, minWidth: 40 }}>
    <div style={{ width: (max ? v / max * 100 : 0) + '%', height: '100%', background: BAR, borderRadius: 4 }} />
  </div>
)
const btn = on => ({ padding: '7px 12px', fontSize: 12, cursor: 'pointer', background: on ? '#1d6475' : AD, color: on ? 'white' : MUT,
  border: `1px solid ${AB2}`, borderRadius: 8, fontFamily: 'inherit', fontWeight: 700 })
const th = { padding: '7px 8px', textAlign: 'right', color: MUT, fontWeight: 700, whiteSpace: 'nowrap' }
const td = { padding: '7px 8px', color: INK, whiteSpace: 'nowrap' }

export default function BehaviorPanel({ campaign, title, ids, dims, imgBase }) {
  const [list, setList]   = useState(null)
  const [err, setErr]     = useState('')
  const [day, setDay]     = useState(dayOf(Date.now()))
  const [hour, setHour]   = useState(null)
  const [owner, setOwner] = useState(() => { try { return !!localStorage.getItem(OWNER_KEY) } catch { return false } })

  const load = () => fetch('/api/admin/lp2-behavior?c=' + campaign, { headers: { 'x-admin-token': token() } })
    .then(r => { if (!r.ok) throw new Error(); return r.json() })
    .then(d => { setList(d.sessions || []); setErr('') })
    .catch(() => setErr('ما قدرناش نجيبو الأرقام. عاود دخل للأدمين.'))
  useEffect(() => { load(); const t = setInterval(load, 60000); return () => clearInterval(t) }, [campaign])

  const toggleOwner = () => {
    try { owner ? localStorage.removeItem(OWNER_KEY) : localStorage.setItem(OWNER_KEY, '1') } catch {}
    setOwner(!owner)
  }
  if (!list) return <Box><div dir="rtl" style={{ color: MUT }}>{err || '...'}</div></Box>

  const today = list.filter(s => dayOf(s.first) === day)
  const sel   = hour === null ? today : today.filter(s => hourOf(s.first) === hour)
  const hours = [...new Set(today.map(s => hourOf(s.first)))].sort((a, b) => b - a)
  const live  = list.filter(s => s.ago < 30000).length
  const label = hour === null ? 'النهار كامل' : `من ${hour}:00 حتى ${(hour + 1) % 24}:00`
  const pageOf = lp => sel.filter(s => s.lp === lp)
  const n = re => sel.filter(s => has(s, re)).length

  // main facts in words
  const facts = []
  if (sel.length) {
    const pages = ids.map(lp => [lp, pageOf(lp)]).filter(p => p[1].length)
    const best = pages.slice().sort((a, b) => avg(b[1], s => s.ms) - avg(a[1], s => s.ms))[0]
    facts.push(`دخلو ${sel.length}، وبقاو فالمعدل ${dur(avg(sel, s => s.ms))}.`)
    facts.push(`أكثر صفحة كيبقاو فيها: ${best[0]} (${dur(avg(best[1], s => s.ms))} فالمعدل، عدد الزوار ${best[1].length}).`)
    const im = []
    pages.forEach(([lp, l]) => dims[lp].forEach((_, i) => {
      const v = l.filter(s => s.sec[i + 1])
      if (v.length) im.push([lp, i + 1, avg(v, s => s.sec[i + 1])])
    }))
    im.sort((a, b) => b[2] - a[2])
    if (im[0]) facts.push(`أكثر صورة كيركزو عليها: الصورة ${im[0][1]} فالصفحة ${im[0][0]} (${dur(im[0][2])} فالمعدل).`)
    const stop = {}
    sel.filter(s => !ordered(s) && s.last).forEach(s => {
      const k = s.last === 'form' ? 'الفورم' : `الصورة ${s.last} فالصفحة ${s.lp}`
      stop[k] = (stop[k] || 0) + 1
    })
    const top = Object.entries(stop).sort((a, b) => b[1] - a[1])[0]
    if (top) facts.push(`أكثر بلاصة وقفو فيها: ${top[0]} (عددهم ${top[1]}).`)
    facts.push(`وصلو للفورم ${sel.filter(sawForm).length}، بداو كيعمرو ${sel.filter(started).length}، مسحو شي حاجة ${sel.filter(erased).length}، كملو الطلب ${sel.filter(ordered).length}.`)
    if (sel.length < 20) facts.push('⚠️ العدد أقل من 20 زائر: ما تحكمش على الصفحات بيه بوحدو.')
  }

  return (
    <div dir="rtl" style={{ fontFamily: 'Tajawal,Inter,sans-serif', fontSize: 13, color: INK }}>
      <Box title={'👁️ ' + title}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <input type="date" value={day} onChange={e => { setDay(e.target.value); setHour(null) }}
            style={{ ...btn(false), color: 'white', colorScheme: 'dark' }} />
          <button style={btn(hour === null)} onClick={() => setHour(null)}>النهار كامل</button>
          <button style={btn(false)} onClick={load}>🔄 جدد</button>
          <button style={btn(owner)} onClick={toggleOwner}>{owner ? '🚫 هاد الجهاز ما كيتحسبش' : 'ما تحسبش هاد الجهاز'}</button>
          <span style={{ color: MUT }}>🟢 دابا فالصفحات: <b style={{ color: 'white' }}>{live}</b></span>
        </div>
        {err && <div style={{ marginTop: 8, color: '#fca5a5' }}>⚠️ {err}</div>}
        <div style={{ marginTop: 8, fontSize: 12, color: MUT }}>كيتجدد بوحدو كل دقيقة. الزوار بلا أسماء: كنسجلو شنو دارو، ماشي شنو كتبو فالفورم.</div>
      </Box>

      <Box title="⏰ التقرير بالساعة (ضغط على ساعة باش تشوف التفاصيل)">
        {!hours.length ? <div style={{ color: MUT }}>ما كاين حتى زائر مسجل فهاد النهار.</div> : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead><tr>{['الساعة', 'دخلو', 'معدل الوقت', 'وصلو للفورم', 'بداو كيعمرو', 'مسحو', 'طلبو'].map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
              <tbody>{hours.map(h => {
                const l = today.filter(s => hourOf(s.first) === h)
                return (
                  <tr key={h} onClick={() => setHour(h === hour ? null : h)} style={{ cursor: 'pointer', borderTop: `1px solid ${AB2}`, background: h === hour ? '#12324a' : 'transparent' }}>
                    <td style={{ ...td, fontWeight: 800 }}>{h}:00</td>
                    <td style={td}>{l.length}</td><td style={td}>{dur(avg(l, s => s.ms))}</td>
                    <td style={td}>{l.filter(sawForm).length}</td><td style={td}>{l.filter(started).length}</td>
                    <td style={td}>{l.filter(erased).length}</td><td style={td}>{l.filter(ordered).length}</td>
                  </tr>
                )
              })}</tbody>
            </table>
          </div>
        )}
      </Box>

      {sel.length > 0 && <>
        <Box title={'📝 الخلاصة — ' + label}>
          {facts.map((f, i) => <div key={i} style={{ padding: '4px 0', lineHeight: 1.7 }}>• {f}</div>)}
        </Box>

        <Box title={'🗣️ علاش ما طلبوش؟ (جواب الزبناء) — ' + label}>
          {(() => {
            const rows = Object.keys(REASONS).map(k => [k, sel.filter(s => has(s, new RegExp('^r:' + k + '$')))]).sort((a, b) => b[1].length - a[1].length)
            const total = rows.reduce((t, r) => t + r[1].length, 0)
            return <>
              <div style={{ color: MUT, marginBottom: 8 }}>بانت لـ {n(/^v$/)} · جاوبو {total} · سدوها {n(/^z$/)}</div>
              {rows.map(([k, l]) => (
                <div key={k} title={ids.map(lp => lp + ': ' + l.filter(s => s.lp === lp).length).join(' · ')}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0', borderTop: `1px solid ${AB2}` }}>
                  <div style={{ width: 165, fontWeight: 700 }}>{REASONS[k]}</div>
                  <Bar v={l.length} max={rows[0][1].length} />
                  <div style={{ width: 74, fontWeight: 800, color: 'white' }}>{l.length} ({pct(l.length, total)})</div>
                </div>
              ))}
              <div style={{ fontWeight: 800, color: 'white', margin: '14px 0 4px' }}>💬 شنو كتبو الزبناء</div>
              {!sel.some(s => s.note) && <div style={{ color: MUT }}>مازال ما كتب حتى واحد.</div>}
              {sel.filter(s => s.note).sort((a, b) => b.first - a.first).map(s => (
                <div key={s.id} style={{ padding: '8px 0', borderTop: `1px solid ${AB2}`, lineHeight: 1.7, overflowWrap: 'anywhere' }}>
                  «{s.note}» <span style={{ color: MUT, fontSize: 11.5 }}>— {clock(s.first)} · الصفحة {s.lp}</span>
                </div>
              ))}
            </>
          })()}
        </Box>

        {ids.map(lp => {
          const l = pageOf(lp)
          const rows = [...dims[lp].map((_, i) => String(i + 1)), 'form'].map(k => {
            const v = l.filter(s => s.sec[k])
            return { k, n: v.length, t: avg(v, s => s.sec[k]), stop: l.filter(s => s.last === k && !ordered(s)).length }
          })
          const max = Math.max(...rows.map(r => r.t))
          return (
            <Box key={lp} title={`الصفحة ${lp} — ${label}`}>
              {!l.length ? <div style={{ color: MUT }}>ما دخل ليها حتى واحد.</div> : <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(110px,1fr))', gap: 8, marginBottom: 12 }}>
                  <Tile label="دخلو" value={l.length} />
                  <Tile label="معدل الوقت" value={dur(avg(l, s => s.ms))} />
                  <Tile label="وصلو للفورم" value={pct(l.filter(sawForm).length, l.length)} sub={'العدد: ' + l.filter(sawForm).length} />
                  <Tile label="طلبو" value={l.filter(ordered).length} />
                </div>
                {rows.map(r => (
                  <div key={r.k} title={`${secName(r.k)}: ${dur(r.t)} · شافوها ${r.n} · وقفو هنا ${r.stop}`}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '5px 0', borderTop: `1px solid ${AB2}` }}>
                    {r.k === 'form' ? <div style={{ width: 38, textAlign: 'center', fontSize: 22 }}>📋</div>
                      : <a href={`${imgBase}${lp}/${r.k}.jpg`} target="_blank" rel="noopener noreferrer"><img src={`${imgBase}${lp}/${r.k}.jpg`} alt="" loading="lazy" style={{ width: 38, height: 54, objectFit: 'cover', borderRadius: 6, display: 'block' }} /></a>}
                    <div style={{ width: 62, fontWeight: 700 }}>{secName(r.k)}</div>
                    <Bar v={r.t} max={max} />
                    <div style={{ width: 62, fontWeight: 800, color: 'white' }}>{dur(r.t)}</div>
                    <div style={{ width: 96, fontSize: 11, color: MUT, lineHeight: 1.6 }}>شافوها {pct(r.n, l.length)}<br />وقفو هنا {r.stop}</div>
                  </div>
                ))}
              </>}
            </Box>
          )
        })}

        <Box title={'📋 شنو وقع فالفورم — ' + label}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
              <thead><tr>{['الخانة', 'عمروها', 'مسحوها', 'معدل الوقت', 'غلطو'].map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
              <tbody>
                <tr style={{ borderTop: `1px solid ${AB2}` }}>
                  <td style={td}>{FIELD.taille}</td><td style={td}>{n(/^t:/)}</td><td style={td}>—</td><td style={td}>—</td><td style={td}>{n(/^e:taille/)}</td>
                </tr>
                {FIELDS.map(f => {
                  const v = sel.filter(s => s.f[f] && s.f[f].ms)
                  return (
                    <tr key={f} style={{ borderTop: `1px solid ${AB2}` }}>
                      <td style={td}>{FIELD[f]}</td>
                      <td style={td}>{sel.filter(s => s.f[f] && s.f[f].w).length}</td>
                      <td style={td}>{sel.filter(s => s.f[f] && s.f[f].x).length}</td>
                      <td style={td}>{v.length ? dur(avg(v, s => s.f[f].ms)) : '—'}</td>
                      <td style={td}>{sel.filter(s => s.ev.some(e => e[1] === 'e:' + f)).length}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: 10, color: MUT, lineHeight: 1.8 }}>
            {[['ضغطو على زر الطلب', /^s$/], ['وقفو 15 ثانية وسط الفورم', /^p$/], ['بانت ليهم بطاقة الواتساب', /^h$/], ['ضغطو على الواتساب', /^wa$/]].map(([t, re]) => (
              <div key={t}>{t}: <b style={{ color: 'white' }}>{n(re)}</b></div>
            ))}
          </div>
        </Box>

        <Box title={`🕵️ كل زائر بالتفصيل — ${label}${sel.length > 60 ? ' (آخر 60)' : ''}`}>
          <div style={{ fontSize: 12, color: MUT, marginBottom: 6 }}>الوقت حدا كل حركة = شحال داز من دخولو.</div>
          {sel.slice().sort((a, b) => b.first - a.first).slice(0, 60).map(s => (
            <div key={s.id} style={{ padding: '10px 0', borderTop: `1px solid ${AB2}` }}>
              <div style={{ fontWeight: 800, color: 'white', marginBottom: 4 }}>
                {clock(s.first)} · الصفحة {s.lp} · بقا {dur(s.ms)} {ordered(s) ? '· ✅ طلب' : erased(s) ? '· 🧽 مسح' : ''}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {s.ev.map((e, i) => (
                  <span key={i} style={{ background: AD, border: `1px solid ${AB2}`, borderRadius: 7, padding: '3px 7px', fontSize: 11.5 }}>
                    {word(e[1])} <span style={{ color: MUT }}>{dur(e[0] * 1000)}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Box>
      </>}
    </div>
  )
}
