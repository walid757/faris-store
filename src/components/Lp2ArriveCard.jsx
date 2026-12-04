import React, { useState, useEffect } from 'react'

// ── ARRIVALS vs VISITS (A/B test panels) ──────────────────────
// "Arrivées" = the page reached the phone (counted in index.html, before the app JS).
// "Visites"  = the page was shown (counted after the app JS loads).
// The difference = people who left while the page was loading.
const AD = '#070c18'
const AB2 = '#1a2f4a'
const token = () => sessionStorage.getItem('faris_admin_token') || ''

export default function Lp2ArriveCard({ campaign, refresh }) {
  const [d, setD] = useState(null)

  useEffect(() => {
    fetch('/api/admin/lp2-arrive?c=' + campaign, { headers: { 'x-admin-token': token() } })
      .then(r => r.json()).then(setD).catch(() => setD(null))
  }, [campaign, refresh])

  const arrived = d?.arrived || 0
  const shown   = Math.min(d?.visits || 0, arrived)
  const lost    = arrived - shown
  const lostPct = arrived ? Math.round(lost * 100 / arrived) : 0
  const since   = d?.since ? new Date(d.since).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }) + ' ' +
    new Date(d.since).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : null

  return (
    <div style={{ background: AD, border: `1px solid ${lostPct >= 20 ? '#7f1d1d' : AB2}`, borderRadius: 10, padding: '10px 12px' }}>
      <div style={{ fontSize: 10, color: '#64748b', fontWeight: 700 }}>🚪 Partis pendant le chargement</div>
      <div style={{ fontSize: 18, color: lostPct >= 20 ? '#f87171' : 'white', fontWeight: 800, marginTop: 2 }}>
        {arrived ? lostPct + '%' : '—'}
      </div>
      <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 2 }}>
        {arrived ? `${arrived} arrivées · ${shown} pages affichées · ${lost} partis` : 'pas encore de données'}
        {since && <><br />depuis {since}</>}
      </div>
    </div>
  )
}
