import { lazy, Suspense, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import type { Lang } from './i18n/copy'

const Home = lazy(() => import('./pages/Home'))
const Solutions = lazy(() => import('./pages/Solutions'))
const Terminals = lazy(() => import('./pages/Terminals'))
const Product = lazy(() => import('./pages/Product'))
const Industries = lazy(() => import('./pages/Industries'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Legal = lazy(() => import('./pages/Legal'))
const NotFound = lazy(() => import('./pages/NotFound'))

export function App() {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('almotrust-lang') as Lang) || 'fr')
  const changeLang = (value: Lang) => { setLang(value); localStorage.setItem('almotrust-lang', value); document.documentElement.lang = value }
  return <Layout lang={lang} setLang={changeLang}><Suspense fallback={<div className="route-loader" aria-label="Chargement"><span /></div>}><Routes>
    <Route path="/" element={<Home lang={lang} />} />
    <Route path="/solutions" element={<Solutions lang={lang} />} />
    <Route path="/terminal-virtuel" element={<Solutions lang={lang} focus="virtual" />} />
    <Route path="/paiements-en-ligne" element={<Solutions lang={lang} focus="online" />} />
    <Route path="/terminaux" element={<Terminals lang={lang} />} />
    <Route path="/terminaux/:slug" element={<Product lang={lang} />} />
    <Route path="/industries" element={<Industries lang={lang} />} />
    <Route path="/a-propos" element={<About lang={lang} />} />
    <Route path="/contact" element={<Contact lang={lang} />} />
    <Route path="/confidentialite" element={<Legal lang={lang} type="privacy" />} />
    <Route path="/conditions" element={<Legal lang={lang} type="terms" />} />
    <Route path="*" element={<NotFound lang={lang} />} />
  </Routes></Suspense></Layout>
}
