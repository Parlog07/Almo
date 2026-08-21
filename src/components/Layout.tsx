import { Menu, X, ArrowUpRight, Mail, MapPin, Phone, ChevronRight } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Logo } from './Logo'
import { copy, type Lang } from '../i18n/copy'
import { businessConfig } from '../data/config'

export function Layout({ children, lang, setLang }: { children: ReactNode; lang: Lang; setLang: (lang: Lang) => void }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const t = copy[lang]
  
  const links: [string, string][] = [
    ['/', t.nav.home],
    ['/solutions', t.nav.solutions],
    ['/terminaux', t.nav.terminals],
    ['/industries', t.nav.industries],
    ['/a-propos', t.nav.about],
    ['/contact', t.nav.contact]
  ]

  useEffect(() => {
    window.scrollTo({ top: 0 })
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <a className="skip" href="#content">
        {lang === 'fr' ? 'Aller au contenu' : 'Skip to content'}
      </a>

      {/* Top Banner Announcement */}
      <div className="announce">
        <span className="pulse" />
        <span>{lang === 'fr' ? 'Des paiements pensés pour les entreprises d’ici' : 'Payments designed for Canadian businesses'}</span>
        <Link to="/contact">
          {t.nav.quote} <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* Sticky Header Nav */}
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav-wrap">
          <Logo />
          
          <nav className="desktop-nav" aria-label={lang === 'fr' ? 'Navigation principale' : 'Main navigation'}>
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === '/'}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <button 
              className="lang" 
              onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')} 
              aria-label={lang === 'fr' ? 'Switch to English' : 'Passer au français'}
            >
              <b>{lang.toUpperCase()}</b>
              <span>/</span>
              {lang === 'fr' ? 'EN' : 'FR'}
            </button>
            
            <Link className="button button--small" to="/contact">
              {t.nav.quote}
            </Link>

            <button 
              className="menu-button" 
              aria-expanded={open} 
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} 
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Overlay Drawer */}
        <AnimatePresence>
          {open && (
            <motion.nav 
              className="mobile-nav" 
              initial={{ opacity: 0, y: -16 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25 }}
            >
              {links.map(([to, label], i) => (
                <motion.div 
                  key={to} 
                  initial={{ opacity: 0, x: -16 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  transition={{ delay: i * 0.04 }}
                >
                  <NavLink onClick={() => setOpen(false)} to={to} end={to === '/'}>
                    {label}
                    <ChevronRight size={18} />
                  </NavLink>
                </motion.div>
              ))}
              <Link onClick={() => setOpen(false)} className="button button--mint" to="/contact">
                {t.nav.quote}
              </Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Main Page Content */}
      <main id="content">{children}</main>

      {/* Modern Navy Footer */}
      <footer className="footer">
        <div className="footer-top">
          <div>
            <Logo light />
            <p>
              {lang === 'fr' 
                ? 'La technologie de paiement, avec une approche profondément humaine.' 
                : 'Payment technology, with a deeply human approach.'}
            </p>
          </div>

          <div>
            <h3>{lang === 'fr' ? 'Explorer' : 'Explore'}</h3>
            {links.slice(1).map(([to, label]) => (
              <Link key={to} to={to}>{label}</Link>
            ))}
          </div>

          <div>
            <h3>{lang === 'fr' ? 'Nous joindre' : 'Contact us'}</h3>
            <span><Phone size={16} />{businessConfig.phone}</span>
            <span><Mail size={16} />{businessConfig.email}</span>
            <span><MapPin size={16} />{businessConfig.address}</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} AlmoTrust</span>
          <div>
            <Link to="/confidentialite">{lang === 'fr' ? 'Confidentialité' : 'Privacy'}</Link>
            <Link to="/conditions">{lang === 'fr' ? 'Conditions' : 'Terms'}</Link>
          </div>
          <span>{lang === 'fr' ? 'Conçu pour le commerce canadien' : 'Built for Canadian commerce'} <b>✦</b></span>
        </div>
      </footer>
    </>
  )
}
