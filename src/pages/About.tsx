import { ArrowRight, Compass, HeartHandshake, ScanSearch, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import type { Lang } from '../i18n/copy'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Conversion } from './Home'
import { setMeta } from '../lib/seo'

export default function About({ lang }: { lang: Lang }) {
  useEffect(() => {
    setMeta(
      lang === 'fr' ? 'À propos | AlmoTrust' : 'About | AlmoTrust',
      lang === 'fr' ? 'Découvrez l’approche AlmoTrust pour les paiements d’entreprise.' : 'Discover AlmoTrust’s approach to business payments.'
    )
  }, [lang])

  const values = lang === 'fr' ? [
    [ScanSearch, 'Écouter avant de proposer', 'Votre quotidien détermine la solution, pas l’inverse.'],
    [Compass, 'Clarifier le complexe', 'Nous transformons les choix techniques en décisions compréhensibles.'],
    [HeartHandshake, 'Rester humain', 'La technologie est utile lorsqu’elle sert mieux les personnes.'],
    [Sparkles, 'Faire place au progrès', 'Votre solution doit pouvoir suivre l’évolution de vos activités.'],
  ] : [
    [ScanSearch, 'Listen before proposing', 'Your day-to-day reality shapes the solution, not the other way around.'],
    [Compass, 'Make complexity clear', 'We turn technical choices into understandable decisions.'],
    [HeartHandshake, 'Stay human', 'Technology is useful when it helps people serve people.'],
    [Sparkles, 'Make room for progress', 'Your solution should keep pace as your business evolves.'],
  ]

  return (
    <>
      <PageHero 
        eyebrow={lang === 'fr' ? 'À propos d’AlmoTrust' : 'About AlmoTrust'} 
        title={lang === 'fr' ? 'La confiance ne se déclare pas. Elle se construit, transaction après transaction.' : 'Trust is not declared. It is built, transaction after transaction.'} 
        text={lang === 'fr' ? 'AlmoTrust accompagne les entreprises canadiennes dans le choix de solutions de paiement adaptées à leurs opérations et à leur expérience client.' : 'AlmoTrust helps Canadian businesses choose payment solutions suited to their operations and customer experience.'}
      />

      <section className="section about-story">
        <Reveal>
          <span className="eyebrow">{lang === 'fr' ? 'Notre rôle' : 'Our role'}</span>
          <h2>{lang === 'fr' ? 'Faire circuler le commerce avec plus de clarté.' : 'Help commerce move with greater clarity.'}</h2>
        </Reveal>

        <Reveal>
          <p>
            {lang === 'fr' 
              ? 'Un terminal n’est qu’un point du parcours. Notre rôle est de comprendre ce qui arrive avant, pendant et après le paiement afin de vous orienter vers une solution cohérente.' 
              : 'A terminal is only one point in the journey. Our role is to understand what happens before, during and after payment so we can guide you toward a coherent solution.'}
          </p>
          <p>
            {lang === 'fr' 
              ? 'Nous ne publions pas de promesses génériques sur les taux, les délais ou les partenariats. Les détails applicables à votre entreprise sont présentés clairement dans votre proposition.' 
              : 'We do not publish generic promises about rates, timelines or partnerships. Details applicable to your business are presented clearly in your proposal.'}
          </p>
        </Reveal>
      </section>

      <section className="about-values">
        <div className="section">
          <div className="section-heading section-heading--center">
            <span className="eyebrow eyebrow--light">{lang === 'fr' ? 'Nos principes' : 'Our principles'}</span>
            <h2>{lang === 'fr' ? 'Une approche qui tient la route.' : 'An approach built to hold up.'}</h2>
          </div>

          <div className="values-grid">
            {values.map(([Icon, title, body], i) => {
              const I = Icon as typeof Compass
              return (
                <Reveal className="value-card" key={String(title)} delay={i * 0.08}>
                  <span>0{i + 1}</span>
                  <I />
                  <h3>{String(title)}</h3>
                  <p>{String(body)}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section about-cta">
        <div>
          <span className="eyebrow">{lang === 'fr' ? 'Une vraie conversation' : 'A real conversation'}</span>
          <h2>{lang === 'fr' ? 'Parlez-nous de ce qui ralentit vos paiements aujourd’hui.' : 'Tell us what is slowing down your payments today.'}</h2>
        </div>
        <Link className="button button--dark" to="/contact">
          {lang === 'fr' ? 'Parler à un expert' : 'Talk to an expert'}
          <ArrowRight />
        </Link>
      </section>

      <Conversion lang={lang} />
    </>
  )
}
