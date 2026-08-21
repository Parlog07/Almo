import { ArrowRight, Check, SlidersHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import type { Lang } from '../i18n/copy'
import { PageHero } from '../components/PageHero'
import { TerminalVisual } from '../components/TerminalVisual'
import { products } from '../data/products'
import { setMeta } from '../lib/seo'
import { Reveal } from '../components/Reveal'

const filters = ['all', 'countertop', 'portable', 'smart', 'virtual'] as const

export default function Terminals({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('all')

  useEffect(() => {
    setMeta(
      lang === 'fr' ? 'Terminaux de paiement | AlmoTrust' : 'Payment terminals | AlmoTrust',
      lang === 'fr' ? 'Comparez des terminaux au comptoir, portables, intelligents et virtuels.' : 'Compare countertop, portable, smart and virtual terminals.'
    )
  }, [lang])

  const labels = lang === 'fr' 
    ? { all: 'Tous', countertop: 'Comptoir', portable: 'Portable', smart: 'Intelligent', virtual: 'Virtuel' }
    : { all: 'All', countertop: 'Countertop', portable: 'Portable', smart: 'Smart', virtual: 'Virtual' }

  const shown = filter === 'all' ? products : products.filter(p => p.category === filter)

  return (
    <>
      <PageHero 
        eyebrow={lang === 'fr' ? 'Catalogue de terminaux' : 'Terminal catalogue'} 
        title={lang === 'fr' ? 'Le bon terminal ne se choisit pas sur une fiche technique.' : 'The right terminal is more than a spec sheet.'} 
        text={lang === 'fr' ? 'Il se choisit selon vos clients, votre équipe et le rythme de votre commerce. Comparez les formats, puis parlons de votre réalité.' : 'It should fit your customers, your team and the pace of your business. Compare formats, then let’s talk about your reality.'}
      />

      <section className="section catalogue">
        {/* Interactive Filter Bar */}
        <div className="filter-bar">
          <span>
            <SlidersHorizontal />
            {lang === 'fr' ? 'Filtrer par format' : 'Filter by format'}
          </span>

          <div role="group" aria-label={lang === 'fr' ? 'Filtres de terminaux' : 'Terminal filters'}>
            {filters.map(f => (
              <button 
                key={f} 
                onClick={() => setFilter(f)} 
                className={filter === f ? 'active' : ''}
              >
                {labels[f]}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="catalogue-grid">
          {shown.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <article className="product-card">
                <div className="product-card-visual">
                  <span className="product-index">0{i + 1}</span>
                  <TerminalVisual compact accent={p.color} name={p.name} />
                </div>

                <div className="product-card-copy">
                  <span>{labels[p.category as keyof typeof labels]}</span>
                  <h2>{p.name}</h2>
                  <p>{p.summary[lang]}</p>

                  <ul>
                    {p.features[lang].map(f => (
                      <li key={f}>
                        <Check />{f}
                      </li>
                    ))}
                  </ul>

                  <div>
                    <Link className="text-link" to={`/terminaux/${p.slug}`}>
                      {lang === 'fr' ? 'Voir les détails' : 'View details'}
                      <ArrowRight />
                    </Link>

                    <Link className="button button--small button--dark" to="/contact">
                      {lang === 'fr' ? 'Soumission' : 'Get quote'}
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
