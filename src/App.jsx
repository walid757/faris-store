import React, { useState, useEffect } from 'react'
import HomePage    from './pages/HomePage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import AdminPage   from './pages/AdminPage.jsx'
import FontLoader  from './components/FontLoader.jsx'
import ThemeLuxe   from './themes/ThemeLuxe.jsx'
import ThemeFlash  from './themes/ThemeFlash.jsx'
import ThemeStory  from './themes/ThemeStory.jsx'
import ThemeFassi  from './themes/ThemeFassi.jsx'
import LandingStephano from './pages/LandingStephano.jsx'
import LpRotator from './pages/LpRotator.jsx'
import LandingGS099, { GS_CAMPAIGN, GS_PAGE_IDS, GS_MIX } from './pages/LandingGS099.jsx'
import LpRotator2 from './pages/LpRotator2.jsx'
import LandingM26, { M26_MODELS, M26_PAGE_IDS, M26_CAMPAIGN } from './pages/LandingM26.jsx'
import LandingM29, { M29_MODELS, M29_PAGE_IDS, M29_CAMPAIGN } from './pages/LandingM29.jsx'
import LandingD01, { D01_MODELS, D01_PAGE_IDS, D01_CAMPAIGN } from './pages/LandingD01.jsx'
import LandingD03, { D03_LANGS, D03_PAGE_IDS, D03_CAMPAIGN } from './pages/LandingD03.jsx'
import LandingD08, { D08_LANGS, D08_PAGE_IDS, D08_CAMPAIGN, D08_2P } from './pages/LandingD08.jsx'
import LandingDarTaje from './pages/LandingDarTaje.jsx'
import LandingD17, { D17_LINK, D17_PAGE_IDS, D17_CAMPAIGN } from './pages/LandingD17.jsx'
import LandingG16, { G16_LINKS, G16_AB, G16_LINKS17, G16_PAGE_IDS, G16_CAMPAIGN } from './pages/LandingG16.jsx'

// ── SIMPLE ROUTER ─────────────────────────────────────────────
const getPage = () => {
  const hash = window.location.hash
  if (hash === '#admin')           return 'admin'
  if (hash.startsWith('#produit')) return 'product'
  if (hash.startsWith('#lp/'))     return 'lp'
  if (hash === '#test')            return 'lptest'
  if (hash.startsWith('#gs/'))     return 'gs'
  if (hash === '#gs-ar' || hash === '#gs-fr') return 'gsrot'
  if (hash === '#gs099')           return 'gsmixrot'
  if (hash.startsWith('#gsm/'))    return 'gsmix'
  if (Object.prototype.hasOwnProperty.call(M26_MODELS, hash.slice(1))) return 'm26rot'
  if (hash.startsWith('#m26/'))    return 'm26'
  if (Object.prototype.hasOwnProperty.call(M29_MODELS, hash.slice(1))) return 'm29rot'
  if (hash.startsWith('#m29/'))    return 'm29'
  if (Object.prototype.hasOwnProperty.call(D01_MODELS, hash.slice(1))) return 'd01rot'
  if (hash.startsWith('#d01/'))    return 'd01'
  if (Object.prototype.hasOwnProperty.call(D03_LANGS, hash.slice(1))) return 'd03rot'
  if (hash.startsWith('#d03/'))    return 'd03'
  // the running ad link #gs059-ar now shows the 2 new pages (09, 10); pages 01-04 stay on their direct links
  if (hash === '#gs059-ar')        return 'd08rot2'
  if (Object.prototype.hasOwnProperty.call(D08_LANGS, hash.slice(1))) return 'd08rot'
  if (hash.startsWith('#d08/'))    return 'd08'
  if (hash === '#' + D08_2P.link)  return 'd08rot2'
  if (Object.prototype.hasOwnProperty.call(G16_LINKS, hash.slice(1))) return 'g16'
  if (hash.startsWith('#g16/'))    return 'g16p'
  if (Object.prototype.hasOwnProperty.call(G16_AB, hash.slice(1))) return 'g16ab'
  if (hash === '#' + D17_LINK)     return 'd17rot'
  if (hash.startsWith('#d17/'))    return 'd17'
  if (hash === '#dar-taje' || hash.startsWith('#dar-taje#')) return 'dartaje'
  if (Object.prototype.hasOwnProperty.call(G16_LINKS17, hash.slice(1))) return 'g16d17'
  return 'home'
}

const getSlug = () => window.location.hash.replace('#produit/', '')

const THEMES = { luxe: ThemeLuxe, flash: ThemeFlash, story: ThemeStory, fassi: ThemeFassi }

export default function App() {
  const [page,  setPage]  = useState(getPage())
  const [slug,  setSlug]  = useState(getSlug())
  const [lang,  setLang]  = useState('fr')
  const [theme, setTheme] = useState('original')

  useEffect(() => {
    const onHash = () => { setPage(getPage()); setSlug(getSlug()) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Track page view
  useEffect(() => {
    fetch('/api/stats/visit', { method: 'POST' }).catch(() => {})
  }, [page])

  // Fetch active theme from server config
  useEffect(() => {
    fetch('/api/config')
      .then(r => r.json())
      .then(cfg => { if (cfg.theme) setTheme(cfg.theme) })
      .catch(() => {})
  }, [])

  const nav = {
    home:    () => { window.location.hash = ''; setPage('home') },
    product: (s) => { window.location.hash = '#produit/' + s; setPage('product'); setSlug(s) },
    admin:   () => { window.location.hash = '#admin'; setPage('admin') }
  }

  const langProps = {
    lang,
    onLangToggle: () => setLang(l => l === 'fr' ? 'ar' : 'fr')
  }

  if (page === 'admin') return <><FontLoader/><AdminPage onBack={nav.home} onThemeChange={setTheme} /></>

  if (page === 'lptest') return <LpRotator />

  if (page === 'gsrot') {
    const gl = window.location.hash === '#gs-fr' ? 'fr' : 'ar'
    return <LpRotator2 key={gl} campaign={GS_CAMPAIGN[gl]} base={'#gs/' + gl + '/'} ids={GS_PAGE_IDS} />
  }

  if (page === 'gsmixrot') return <LpRotator2 key="mix" campaign={GS_MIX.campaign} base="#gsm/" ids={GS_MIX.ids} />

  if (page === 'gsmix') {
    const gid = window.location.hash.replace('#gsm/', '').slice(0, 3)
    return <LandingGS099 key={'mix' + gid} set="mix" id={gid} />
  }

  if (page === 'm26rot') {
    const mm = window.location.hash.slice(1)
    return <LpRotator2 key={mm} campaign={M26_CAMPAIGN(mm)} base={'#m26/' + mm + '/'} ids={M26_PAGE_IDS} />
  }

  if (page === 'm26') {
    const [, mm, mid] = window.location.hash.split('/')
    return <LandingM26 key={mm + mid} model={mm} id={(mid || '').slice(0, 3)} />
  }

  if (page === 'm29rot') {
    const mm = window.location.hash.slice(1)
    return <LpRotator2 key={mm} campaign={M29_CAMPAIGN(mm)} base={'#m29/' + mm + '/'} ids={M29_PAGE_IDS} />
  }

  if (page === 'm29') {
    const [, mm, mid] = window.location.hash.split('/')
    return <LandingM29 key={mm + mid} model={mm} id={(mid || '').slice(0, 3)} />
  }

  if (page === 'd01rot') {
    const mm = window.location.hash.slice(1)
    return <LpRotator2 key={mm} campaign={D01_CAMPAIGN(mm)} base={'#d01/' + mm + '/'} ids={D01_PAGE_IDS} />
  }

  if (page === 'd01') {
    const [, mm, mid] = window.location.hash.split('/')
    return <LandingD01 key={mm + mid} model={mm} id={(mid || '').slice(0, 2)} />
  }

  if (page === 'd03rot') {
    const dl = D03_LANGS[window.location.hash.slice(1)]
    return <LpRotator2 key={'d03' + dl} campaign={D03_CAMPAIGN(dl)} base={'#d03/' + dl + '/'} ids={D03_PAGE_IDS} />
  }

  if (page === 'd03') {
    const [, dl, did] = window.location.hash.split('/')
    return <LandingD03 key={dl + did} lang={dl} id={(did || '').slice(0, 2)} />
  }

  if (page === 'd08rot2') return <LpRotator2 key="d08-2p" campaign={D08_2P.campaign} base="#d08/ar/" ids={D08_2P.ids} />

  if (page === 'd08rot') {
    const dl = D08_LANGS[window.location.hash.slice(1)]
    return <LpRotator2 key={'d08' + dl} campaign={D08_CAMPAIGN(dl)} base={'#d08/' + dl + '/'} ids={D08_PAGE_IDS[dl]} />
  }

  if (page === 'd08') {
    const [, dl, did] = window.location.hash.split('/')
    return <LandingD08 key={dl + did} lang={dl} id={(did || '').slice(0, 2)} />
  }

  if (page === 'g16') {
    const gp = G16_LINKS[window.location.hash.slice(1)]
    return <LandingG16 key={gp} prod={gp} />
  }

  if (page === 'g16p') {
    const [, gp, gid] = window.location.hash.split('/')
    return <LandingG16 key={gp + gid} prod={gp} id={(gid || '').slice(0, 2)} />
  }

  if (page === 'dartaje') return <LandingDarTaje />

  if (page === 'd17rot') return <LpRotator2 key="d17" campaign={D17_CAMPAIGN} base="#d17/" ids={D17_PAGE_IDS} />

  if (page === 'd17') {
    const did = window.location.hash.split('/')[1]
    return <LandingD17 key={'d17' + did} id={(did || '').slice(0, 2)} />
  }

  if (page === 'g16ab') {
    const gp = G16_AB[window.location.hash.slice(1)]
    return <LpRotator2 key={'g16' + gp} campaign={G16_CAMPAIGN(gp)} base={'#g16/' + gp + '/'} ids={G16_PAGE_IDS} />
  }

  if (page === 'g16d17') {
    const gp = G16_LINKS17[window.location.hash.slice(1)]
    return <LandingG16 key={gp + '02'} prod={gp} id="02" />
  }

  if (page === 'gs') {
    const [, gl, gid] = window.location.hash.split('/')
    return <LandingGS099 key={gl + gid} lang={gl} id={(gid || '').slice(0, 2)} />
  }

  if (page === 'lp') return <LandingStephano id={window.location.hash.replace('#lp/', '').slice(0, 2)} />

  if (page === 'product') return (
    <ProductPage
      slug={slug || 'rbati'}
      {...langProps}
      onBack={nav.home}
    />
  )

  // Home — render selected theme or original catalog
  const ThemeComponent = THEMES[theme]
  if (ThemeComponent) return (
    <>
      <FontLoader />
      <ThemeComponent {...langProps} onProduct={nav.product} onAdmin={nav.admin} />
    </>
  )

  return (
    <HomePage
      {...langProps}
      onProduct={nav.product}
      onAdmin={nav.admin}
    />
  )
}
