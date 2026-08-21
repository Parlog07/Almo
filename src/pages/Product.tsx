import { ArrowLeft, ArrowRight, Check, Wifi, Radio, ReceiptText, ShieldCheck } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import type { Lang } from '../i18n/copy'
import { products } from '../data/products'
import { TerminalVisual } from '../components/TerminalVisual'
import { Conversion } from './Home'
import { setMeta } from '../lib/seo'
import { Reveal } from '../components/Reveal'

export default function Product({ lang }: { lang: Lang }) {
  const { slug } = useParams()
  const product = products.find(p => p.slug === slug)

  useEffect(() => {
    if (product) {
      setMeta(`${product.name} | AlmoTrust`, product.summary[lang])
    }
  }, [product, lang])

  if (!product) {
    return (
      <div className="section missing" style={{ padding: '120px 0', textAlign: 'center' }}>
        <h1>{lang === 'fr' ? 'Terminal introuvable' : 'Terminal not found'}</h1>
        <Link className="button button--mint" to="/terminaux" style={{ marginTop: '20px' }}>
          {lang === 'fr' ? 'Retour au catalogue' : 'Back to catalogue'}
        </Link>
      </div>
    )
  }

  return (
    <>
      <section className="product-hero">
        <div className="section product-detail-grid">
          <div>
            <Link className="back-link" to="/terminaux">
              <ArrowLeft />
              {lang === 'fr' ? 'Tous les terminaux' : 'All terminals'}
            </Link>
            <span className="eyebrow eyebrow--light">{product.category}</span>
            <h1>{product.name}</h1>
            <p>{product.summary[lang]}</p>
            <Link className="button button--mint" to="/contact" style={{ marginTop: '28px' }}>
              {lang === 'fr' ? 'Obtenir une soumission' : 'Get a quote'}
              <ArrowRight />
            </Link>
          </div>

          <TerminalVisual accent={product.color} name={product.name} />
        </div>
      </section>

      <section className="section product-benefits">
        <Reveal>
          <span className="eyebrow">{lang === 'fr' ? 'Pensé pour le service' : 'Designed for service'}</span>
          <h2>{lang === 'fr' ? 'Une expérience claire pour l’équipe et le client.' : 'A clear experience for your team and customer.'}</h2>
        </Reveal>

        <div className="benefit-grid">
          {[
            [Wifi, lang === 'fr' ? 'Paiement intuitif' : 'Intuitive payment'],
            [Radio, lang === 'fr' ? 'Connectivité adaptée' : 'Adapted connectivity'],
            [ReceiptText, lang === 'fr' ? 'Suivi simplifié' : 'Simplified tracking'],
            [ShieldCheck, lang === 'fr' ? 'Parcours protégé' : 'Protected journey'],
          ].map(([Icon, title], i) => {
            const I = Icon as typeof Wifi
            return (
              <Reveal key={String(title)} delay={i * 0.08}>
                <div>
                  <I />
                  <h3>{String(title)}</h3>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="spec-section">
        <div className="section">
          <Reveal className="section-heading">
            <span className="eyebrow">{lang === 'fr' ? 'Aperçu technique' : 'Technical overview'}</span>
            <h2>{lang === 'fr' ? 'L’essentiel, en un coup d’œil.' : 'The essentials, at a glance.'}</h2>
            <p className="spec-note">
              {lang === 'fr' 
                ? 'Les spécifications exactes et la disponibilité doivent être confirmées dans votre proposition.' 
                : 'Exact specifications and availability must be confirmed in your proposal.'}
            </p>
          </Reveal>

          <dl className="spec-grid">
            {product.specs.map(s => (
              <div key={s.label[lang]}>
                <dt>{s.label[lang]}</dt>
                <dd>{s.value[lang]}</dd>
              </div>
            ))}
          </dl>

          <div className="methods">
            <h3>{lang === 'fr' ? 'Fonctions clés' : 'Key features'}</h3>
            {product.features[lang].map(f => (
              <span key={f}>
                <Check />
                {f}
              </span>
            ))}
          </div>
        </div>
      </section>

      <Conversion lang={lang} />
    </>
  )
}
