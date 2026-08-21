import { ArrowRight, BarChart3, Check, ChevronDown, CircleDollarSign, Globe2, HeartHandshake, Layers3, LockKeyhole, Radio, ShoppingBag, Store, UtensilsCrossed, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { copy, type Lang } from '../i18n/copy'
import { Reveal } from '../components/Reveal'
import { TerminalVisual } from '../components/TerminalVisual'
import { useEffect, useState } from 'react'
import { setMeta } from '../lib/seo'

const journeyFr = [
  ['01', 'Le client choisit', 'Carte, téléphone ou portefeuille numérique : le paiement commence naturellement.'],
  ['02', 'Le terminal transmet', 'La demande circule rapidement dans un parcours conçu pour protéger les données.'],
  ['03', 'La transaction est traitée', 'Le flux de paiement est acheminé vers les services appropriés.'],
  ['04', 'L’approbation revient', 'Une confirmation claire permet au client et à votre équipe d’avancer.'],
  ['05', 'La donnée devient utile', 'La transaction alimente vos rapports et votre vision de l’entreprise.'],
]
const journeyEn = [
  ['01', 'The customer chooses', 'Card, phone or digital wallet: the payment starts naturally.'],
  ['02', 'The terminal transmits', 'The request moves through a journey designed to protect payment data.'],
  ['03', 'The transaction is processed', 'The payment flow is routed to the appropriate services.'],
  ['04', 'The approval returns', 'A clear confirmation lets your customer and team move forward.'],
  ['05', 'Data becomes useful', 'The transaction feeds your reporting and view of the business.'],
]

export default function Home({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const reduced = useReducedMotion()

  useEffect(() => {
    setMeta(
      lang === 'fr' ? 'AlmoTrust — Solutions de paiement au Canada' : 'AlmoTrust — Payment solutions in Canada',
      lang === 'fr' ? 'Des paiements en magasin, mobiles et en ligne adaptés à votre entreprise.' : 'In-store, mobile and online payments tailored to your business.'
    )
  }, [lang])

  const solutions = lang === 'fr' ? [
    [Store, 'En magasin', 'Des terminaux choisis selon votre volume, votre comptoir et votre façon de servir.', '/terminaux'],
    [Radio, 'En mouvement', 'Au comptoir, en salle ou sur la route : acceptez le paiement là où la vente se conclut.', '/terminaux'],
    [Globe2, 'À distance', 'Terminal virtuel et commerce électronique pour garder votre entreprise ouverte au-delà du comptoir.', '/solutions'],
  ] : [
    [Store, 'In store', 'Terminals selected around your volume, checkout and customer experience.', '/terminaux'],
    [Radio, 'On the move', 'At the counter, tableside or on the road: accept payment where the sale happens.', '/terminaux'],
    [Globe2, 'At a distance', 'Virtual terminal and e-commerce options keep your business open beyond the counter.', '/solutions'],
  ]

  return (
    <>
      {/* Premium Animated Hero */}
      <section className="hero">
        <div className="hero-grid">
          <motion.div 
            className="hero-copy" 
            initial={{ opacity: 0, y: 24 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow eyebrow--light">{t.hero.eyebrow}</span>
            <h1>
              {t.hero.titleA}<br />
              <em>{t.hero.titleB}</em>
            </h1>
            <p>{t.hero.body}</p>
            
            <div className="hero-actions">
              <Link className="button button--mint" to="/contact">
                {t.hero.primary}<ArrowRight />
              </Link>
              <Link className="text-link text-link--light" to="/contact">
                {t.hero.secondary}<ArrowRight />
              </Link>
            </div>

            <div className="hero-proof">
              <span><Check /> {lang === 'fr' ? 'Approche adaptée' : 'Tailored approach'}</span>
              <span><Check /> {lang === 'fr' ? 'Accompagnement humain' : 'Human guidance'}</span>
            </div>
          </motion.div>

          <motion.div 
            className="hero-art" 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <img 
              src="/assets/almotrust-payment-ecosystem.png" 
              alt={lang === 'fr' ? 'Écosystème de paiement AlmoTrust avec terminal, téléphone et carte' : 'AlmoTrust payment ecosystem with terminal, phone and card'} 
            />
            <div className="hero-transaction">
              <span className="live-dot" />
              <small>{lang === 'fr' ? 'FLUX EN DIRECT' : 'LIVE FLOW'}</small>
              <b>{lang === 'fr' ? 'Paiement approuvé' : 'Payment approved'}</b>
              <i><Check /></i>
            </div>
          </motion.div>
        </div>

        <div className="hero-index">
          <span>01</span>
          <i />
          <span>COMMERCE IN MOTION</span>
        </div>
      </section>

      {/* Value Rail */}
      <section className="value-rail" aria-label={lang === 'fr' ? 'Nos valeurs' : 'Our values'}>
        {[
          [LockKeyhole, lang === 'fr' ? 'Paiements sécurisés' : 'Secure payments'],
          [Layers3, lang === 'fr' ? 'Solutions évolutives' : 'Scalable solutions'],
          [HeartHandshake, lang === 'fr' ? 'Conseils humains' : 'Human advice'],
          [BarChart3, lang === 'fr' ? 'Données utiles' : 'Useful insights'],
        ].map(([Icon, label]) => {
          const I = Icon as typeof LockKeyhole
          return (
            <span key={String(label)}>
              <I />
              {String(label)}
            </span>
          )
        })}
      </section>

      {/* Intro Section */}
      <section className="section intro-section">
        <Reveal className="intro-number">
          02—<br />BEYOND<br />PAYMENTS
        </Reveal>
        <Reveal className="intro-copy">
          <span className="eyebrow">{lang === 'fr' ? 'Plus qu’une transaction' : 'More than a transaction'}</span>
          <h2>
            {lang === 'fr' ? (
              <>Le paiement devrait faire avancer <em>tout le commerce.</em></>
            ) : (
              <>Payment should move <em>the whole business</em> forward.</>
            )}
          </h2>
          <p>
            {lang === 'fr'
              ? 'AlmoTrust relie l’acceptation des paiements aux outils qui vous aident à comprendre, organiser et développer vos activités.'
              : 'AlmoTrust connects payment acceptance to tools that help you understand, organize and grow your operations.'}
          </p>
        </Reveal>
      </section>

      {/* Solutions Showcase */}
      <section className="section solutions-showcase">
        <div className="section-heading">
          <span className="eyebrow">{lang === 'fr' ? 'Un écosystème, plusieurs façons de vendre' : 'One ecosystem, many ways to sell'}</span>
          <h2>{lang === 'fr' ? 'Votre commerce ne tient pas en place. Vos paiements non plus.' : 'Your business never stands still. Neither should your payments.'}</h2>
        </div>

        <div className="solution-cards">
          {solutions.map(([Icon, title, body, path], i) => {
            const I = Icon as typeof Store
            return (
              <Reveal key={String(title)} delay={i * 0.1} className={`solution-card solution-card--${i + 1}`}>
                <span className="card-number">0{i + 1}</span>
                <I />
                <h3>{String(title)}</h3>
                <p>{String(body)}</p>
                <Link to={String(path)} aria-label={`${t.common.discover} ${title}`}>
                  {t.common.discover}
                  <ArrowRight />
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Featured Product Showcase */}
      <section className="product-feature">
        <div className="section product-grid">
          <Reveal className="product-copy">
            <span className="eyebrow eyebrow--light">{lang === 'fr' ? 'Terminal vedette' : 'Featured terminal'}</span>
            <h2>{lang === 'fr' ? 'La liberté de servir, jusque dans la main.' : 'The freedom to serve, right in your hand.'}</h2>
            <p>
              {lang === 'fr'
                ? 'Un format mobile, un écran intuitif et les fonctions essentielles pour conclure la vente là où se trouve votre client.'
                : 'A mobile format, intuitive screen and essential tools to complete the sale wherever your customer is.'}
            </p>
            <ul>
              <li><Check />{lang === 'fr' ? 'Idéal pour le service à table' : 'Ideal for tableside service'}</li>
              <li><Check />{lang === 'fr' ? 'Expérience sans contact' : 'Contactless experience'}</li>
              <li><Check />{lang === 'fr' ? 'Reçus et suivi simplifiés' : 'Simplified receipts and tracking'}</li>
            </ul>
            <div className="button-row">
              <Link className="button button--mint" to="/terminaux/pax-a920">
                {t.common.details}<ArrowRight />
              </Link>
              <Link className="text-link text-link--light" to="/terminaux">
                {lang === 'fr' ? 'Tous les terminaux' : 'All terminals'}<ArrowRight />
              </Link>
            </div>
          </Reveal>

          <Reveal className="feature-terminal">
            <TerminalVisual name="PAX A920" />
          </Reveal>
        </div>
      </section>

      {/* Interactive Payment Journey Simulator */}
      <Journey lang={lang} />

      {/* Live Sales Insights Dashboard Preview */}
      <section className="section manage-section">
        <div className="manage-grid">
          <Reveal>
            <span className="eyebrow">{lang === 'fr' ? 'Piloter avec clarté' : 'Manage with clarity'}</span>
            <h2>{lang === 'fr' ? 'Des données qui parlent votre langage d’affaires.' : 'Data that speaks your business language.'}</h2>
            <p>
              {lang === 'fr'
                ? 'Selon la solution retenue, centralisez vos ventes, suivez vos tendances et gardez un œil sur ce qui compte, sans transformer votre journée en tableau de bord.'
                : 'Depending on your solution, centralize sales, follow trends and watch what matters without turning your day into a dashboard.'}
            </p>
            <Link className="text-link" to="/solutions">
              {t.common.learn}<ArrowRight />
            </Link>
          </Reveal>

          <Reveal className="dashboard">
            <div className="dash-head">
              <span>Almo<span>Trust</span> / INSIGHTS</span>
              <small>{lang === 'fr' ? 'APERÇU' : 'OVERVIEW'}</small>
            </div>
            <div className="dash-main">
              <span>{lang === 'fr' ? 'Flux de ventes' : 'Sales flow'}</span>
              <b>+12.8%</b>
              <div className="chart">
                {[35, 48, 42, 65, 56, 78, 92, 72, 88, 98].map((h, i) => (
                  <i key={i} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
            <div className="dash-stats">
              <div>
                <small>{lang === 'fr' ? 'TRANSACTIONS' : 'TRANSACTIONS'}</small>
                <b>1 284</b>
              </div>
              <div>
                <small>{lang === 'fr' ? 'PANIER MOYEN' : 'AVERAGE ORDER'}</small>
                <b>64,20 $</b>
              </div>
              <div>
                <small>{lang === 'fr' ? 'HEURE FORTE' : 'PEAK HOUR'}</small>
                <b>14:00</b>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Industries Preview */}
      <IndustriesPreview lang={lang} />

      {/* Partner Section */}
      <section className="partner-section">
        <div className="section partner-grid">
          <Reveal>
            <div className="partner-mark">
              <HeartHandshake />
            </div>
          </Reveal>
          <Reveal>
            <span className="eyebrow eyebrow--light">{lang === 'fr' ? 'Une relation qui compte' : 'A relationship that matters'}</span>
            <h2>{lang === 'fr' ? 'Un partenaire. Pas seulement un fournisseur.' : 'A partner. Not just a provider.'}</h2>
            <p>
              {lang === 'fr'
                ? 'Une bonne solution commence par une vraie conversation. Nous prenons le temps de comprendre votre environnement, vos priorités et votre façon de servir.'
                : 'A good solution starts with a real conversation. We take time to understand your environment, priorities and customer experience.'}
            </p>
            <Link className="button button--mint" to="/a-propos">
              {lang === 'fr' ? 'Notre approche' : 'Our approach'}<ArrowRight />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Security Section */}
      <section className="section security">
        <Reveal className="security-title">
          <span className="eyebrow">{lang === 'fr' ? 'Confiance intégrée' : 'Built-in trust'}</span>
          <h2>{lang === 'fr' ? 'La sécurité ne se remarque pas. La confiance, oui.' : 'Security goes unnoticed. Trust does not.'}</h2>
        </Reveal>
        <div className="security-grid">
          {[
            [LockKeyhole, lang === 'fr' ? 'Parcours protégé' : 'Protected journey', lang === 'fr' ? 'Des solutions conçues pour traiter les données de paiement avec rigueur.' : 'Solutions designed to handle payment data with care.'],
            [Wrench, lang === 'fr' ? 'Accompagnement' : 'Guidance', lang === 'fr' ? 'Une équipe humaine pour vous guider dans le choix et la mise en place.' : 'A human team to guide your selection and setup.'],
            [CircleDollarSign, lang === 'fr' ? 'Vision claire' : 'Clear visibility', lang === 'fr' ? 'Des outils qui vous aident à suivre vos transactions et vos activités.' : 'Tools that help you monitor transactions and operations.'],
          ].map(([Icon, title, body], i) => {
            const I = Icon as typeof LockKeyhole
            return (
              <Reveal key={String(title)} delay={i * 0.08} className="security-item">
                <I />
                <h3>{String(title)}</h3>
                <p>{String(body)}</p>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Process Steps */}
      <section className="steps">
        <div className="section">
          <div className="section-heading section-heading--center">
            <span className="eyebrow">{lang === 'fr' ? 'Simple pour vrai' : 'Truly simple'}</span>
            <h2>{lang === 'fr' ? 'De la conversation à la première transaction.' : 'From first conversation to first transaction.'}</h2>
          </div>
          <div className="steps-row">
            {(lang === 'fr'
              ? [['01', 'Parlez-nous de votre commerce'], ['02', 'Choisissez votre solution'], ['03', 'Lancez-vous avec accompagnement']]
              : [['01', 'Tell us about your business'], ['02', 'Choose your solution'], ['03', 'Launch with guidance']]
            ).map(([n, s]) => (
              <div key={n}>
                <b>{n}</b>
                <span>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <Faq lang={lang} />

      {/* Conversion CTA Banner */}
      <Conversion lang={lang} />
    </>
  )
}

function Journey({ lang }: { lang: Lang }) {
  const items = lang === 'fr' ? journeyFr : journeyEn
  const [active, setActive] = useState(0)

  return (
    <section className="journey">
      <div className="section">
        <div className="journey-head">
          <span className="eyebrow eyebrow--light">{lang === 'fr' ? 'Anatomie d’un paiement' : 'Anatomy of a payment'}</span>
          <h2>{lang === 'fr' ? 'Un geste simple. Un parcours intelligent.' : 'One simple gesture. One intelligent journey.'}</h2>
        </div>
        <div className="journey-grid">
          <div className="journey-list">
            {items.map(([n, title, body], i) => (
              <button
                key={n}
                onClick={() => setActive(i)}
                className={active === i ? 'active' : ''}
                aria-expanded={active === i}
              >
                <span>{n}</span>
                <div>
                  <b>{title}</b>
                  {active === i && (
                    <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                      {body}
                    </motion.p>
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="journey-visual">
            <div className="orbit orbit--1" />
            <div className="orbit orbit--2" />
            <motion.div
              key={active}
              className="journey-core"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <span>{items[active][0]}</span>
              {[ShoppingBag, Radio, LockKeyhole, Check, BarChart3].map((Icon, i) => (
                i === active && <Icon key={i} />
              ))}
            </motion.div>
            <div className="journey-caption">
              <small>PAYMENT FLOW</small>
              <b>{items[active][1]}</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function IndustriesPreview({ lang }: { lang: Lang }) {
  const items = lang === 'fr'
    ? [
        [UtensilsCrossed, 'Restauration', 'Un service fluide, du comptoir à la table.'],
        [ShoppingBag, 'Commerce de détail', 'Une caisse qui suit le rythme des clients.'],
        [Wrench, 'Services professionnels', 'Encaissez simplement, au bureau ou à distance.'],
      ]
    : [
        [UtensilsCrossed, 'Restaurants', 'Smooth service from counter to table.'],
        [ShoppingBag, 'Retail', 'A checkout that keeps pace with customers.'],
        [Wrench, 'Professional services', 'Accept payments simply, in person or remotely.'],
      ]

  return (
    <section className="section industries-preview">
      <div className="section-heading">
        <span className="eyebrow">{lang === 'fr' ? 'Votre réalité, notre point de départ' : 'Your reality, our starting point'}</span>
        <h2>{lang === 'fr' ? 'Des solutions qui s’adaptent au terrain.' : 'Solutions shaped around the real world.'}</h2>
      </div>
      <div className="industry-cards">
        {items.map(([Icon, title, body], i) => {
          const I = Icon as typeof Store
          return (
            <Reveal className={`industry-card industry-card--${i}`} key={String(title)}>
              <I />
              <span>0{i + 1}</span>
              <h3>{String(title)}</h3>
              <p>{String(body)}</p>
              <Link to="/industries" aria-label={`Explorer ${title}`}>
                <ArrowRight />
              </Link>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function Faq({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(0)
  const items = lang === 'fr'
    ? [
        ['Comment choisir le bon terminal?', 'Nous partons de votre environnement, de votre mobilité, du nombre de points de vente et des outils dont vous avez besoin.'],
        ['Puis-je accepter des paiements à distance?', 'Oui. Le terminal virtuel et les solutions de paiement en ligne peuvent répondre à différents scénarios de vente à distance.'],
        ['AlmoTrust offre-t-elle de l’accompagnement?', 'L’approche proposée inclut une discussion de vos besoins et un accompagnement dans le choix de la solution. Les modalités exactes de soutien seront confirmées dans votre proposition.'],
        ['Quels modes de paiement sont acceptés?', 'Ils varient selon le terminal, la configuration et le fournisseur retenu. Votre conseiller confirmera la compatibilité avant la mise en place.'],
      ]
    : [
        ['How do I choose the right terminal?', 'We start with your environment, mobility needs, number of locations and the tools you use.'],
        ['Can I accept remote payments?', 'Yes. Virtual terminal and online payment options can address different remote-selling scenarios.'],
        ['Does AlmoTrust offer guidance?', 'The proposed approach includes a needs discussion and support choosing a solution. Exact support terms are confirmed in your proposal.'],
        ['Which payment methods are accepted?', 'They vary by terminal, configuration and selected provider. Your advisor will confirm compatibility before setup.'],
      ]

  return (
    <section className="section faq">
      <div>
        <span className="eyebrow">FAQ</span>
        <h2>{lang === 'fr' ? 'Avant de choisir, posez les bonnes questions.' : 'Before choosing, ask the right questions.'}</h2>
        <p>{lang === 'fr' ? 'Et si la vôtre n’est pas ici, parlons-en.' : 'If yours is not here, let’s talk.'}</p>
      </div>

      <div className="faq-list">
        {items.map(([q, a], i) => (
          <button
            key={q}
            onClick={() => setOpen(open === i ? -1 : i)}
            aria-expanded={open === i}
          >
            <span>
              <b>{String(i + 1).padStart(2, '0')}</b>
              {q}
            </span>
            <ChevronDown className={open === i ? 'rotate' : ''} />
            {open === i && (
              <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}>
                {a}
              </motion.p>
            )}
          </button>
        ))}
      </div>
    </section>
  )
}

export function Conversion({ lang }: { lang: Lang }) {
  return (
    <section className="conversion">
      <div className="conversion-ring" />
      <div className="section">
        <span className="eyebrow eyebrow--light">{lang === 'fr' ? 'Prêt à avancer?' : 'Ready to move?'}</span>
        <h2>{lang === 'fr' ? 'Votre prochaine transaction commence ici.' : 'Your next transaction starts here.'}</h2>
        <p>
          {lang === 'fr'
            ? 'Parlez-nous de votre commerce. Nous vous aiderons à définir une solution qui suit votre rythme.'
            : 'Tell us about your business. We will help shape a solution that moves at your pace.'}
        </p>
        <Link className="button button--mint" to="/contact">
          {lang === 'fr' ? 'Obtenir une soumission' : 'Get a quote'}
          <ArrowRight />
        </Link>
      </div>
    </section>
  )
}
