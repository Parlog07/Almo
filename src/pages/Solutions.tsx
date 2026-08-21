import { ArrowRight, BarChart3, Cloud, CreditCard, Globe2, Laptop, Radio, ShoppingCart, Store, TabletSmartphone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import type { Lang } from '../i18n/copy'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Conversion } from './Home'
import { setMeta } from '../lib/seo'

export default function Solutions({ lang, focus }: { lang: Lang; focus?: 'virtual' | 'online' }) {
  useEffect(() => {
    setMeta(
      lang === 'fr' ? 'Solutions de paiement | AlmoTrust' : 'Payment solutions | AlmoTrust',
      lang === 'fr' ? 'Paiements en magasin, mobiles, virtuels et en ligne.' : 'In-store, mobile, virtual and online payments.'
    )
  }, [lang])

  const content = lang === 'fr' ? {
    eyebrow: 'Solutions de paiement',
    title: focus === 'virtual' 
      ? 'Votre comptoir, accessible de partout.' 
      : focus === 'online' 
      ? 'Transformez les visites en ventes.' 
      : 'Un parcours de paiement pour chaque façon de vendre.',
    text: focus === 'virtual' 
      ? 'Traitez des paiements à distance depuis une interface Web, selon les modalités de la solution retenue.' 
      : focus === 'online' 
      ? 'Créez un parcours de paiement en ligne clair, connecté à la réalité de votre commerce.' 
      : 'Du comptoir au commerce électronique, construisons une expérience cohérente pour votre équipe et vos clients.',
    cards: [
      ['En magasin', 'Des terminaux fixes, portables ou intelligents adaptés à votre environnement.'],
      ['Terminal virtuel', 'Acceptez des paiements à distance depuis un ordinateur ou un appareil compatible.'],
      ['En ligne', 'Intégrez le paiement à votre boutique et facilitez le passage à la caisse.'],
      ['Gestion', 'Suivez les transactions, rapports et tendances selon les outils de votre solution.'],
    ],
  } : {
    eyebrow: 'Payment solutions',
    title: focus === 'virtual' 
      ? 'Your checkout, accessible anywhere.' 
      : focus === 'online' 
      ? 'Turn visits into sales.' 
      : 'A payment journey for every way you sell.',
    text: focus === 'virtual' 
      ? 'Process remote payments through a web interface, subject to the selected solution.' 
      : focus === 'online' 
      ? 'Create a clear online checkout connected to the reality of your business.' 
      : 'From counter to e-commerce, build a consistent experience for your team and customers.',
    cards: [
      ['In store', 'Fixed, portable or smart terminals adapted to your environment.'],
      ['Virtual terminal', 'Accept remote payments from a computer or compatible device.'],
      ['Online', 'Connect payment to your store and simplify checkout.'],
      ['Management', 'Follow transactions, reports and trends using the tools in your solution.'],
    ],
  }

  const icons = [Store, Laptop, Globe2, BarChart3]

  return (
    <>
      <PageHero eyebrow={content.eyebrow} title={content.title} text={content.text}>
        <Link className="button button--mint" to="/contact">
          {lang === 'fr' ? 'Trouver ma solution' : 'Find my solution'}
          <ArrowRight />
        </Link>
      </PageHero>

      <section className="section solution-page-grid">
        {content.cards.map(([title, body], i) => {
          const Icon = icons[i]
          return (
            <Reveal className="solution-page-card" key={title} delay={i * 0.08}>
              <span>0{i + 1}</span>
              <Icon />
              <h2>{title}</h2>
              <p>{body}</p>
              <Link to={i === 0 ? '/terminaux' : i === 1 ? '/terminal-virtuel' : i === 2 ? '/paiements-en-ligne' : '/contact'}>
                {lang === 'fr' ? 'Explorer' : 'Explore'}
                <ArrowRight />
              </Link>
            </Reveal>
          )
        })}
      </section>

      <section className="dark-feature">
        <div className="section split-feature">
          <Reveal>
            <span className="eyebrow eyebrow--light">{lang === 'fr' ? 'Une expérience continue' : 'One continuous experience'}</span>
            <h2>{lang === 'fr' ? 'Un paiement peut commencer n’importe où. Votre vision reste réunie.' : 'A payment can start anywhere. Your view stays together.'}</h2>
            <p>{lang === 'fr' ? 'Nous vous aidons à réfléchir à l’ensemble du parcours : le moment de payer, le suivi des transactions et les informations utiles après la vente.' : 'We help you think through the whole journey: the payment moment, transaction follow-up and useful information after the sale.'}</p>
          </Reveal>

          <Reveal className="channel-map">
            <div>
              <CreditCard />
              <span>{lang === 'fr' ? 'Comptoir' : 'Counter'}</span>
            </div>
            <i />
            <div>
              <Radio />
              <span>{lang === 'fr' ? 'Mobile' : 'Mobile'}</span>
            </div>
            <i />
            <div>
              <ShoppingCart />
              <span>{lang === 'fr' ? 'En ligne' : 'Online'}</span>
            </div>
            <i />
            <div>
              <Cloud />
              <span>{lang === 'fr' ? 'Données' : 'Data'}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section feature-list">
        <div className="section-heading">
          <span className="eyebrow">{lang === 'fr' ? 'À votre rythme' : 'At your pace'}</span>
          <h2>{lang === 'fr' ? 'La bonne technologie, sans complexité inutile.' : 'The right technology, without needless complexity.'}</h2>
        </div>

        {(lang === 'fr' ? [
          ['01', 'Comprendre', 'Nous commençons par votre réalité opérationnelle.'],
          ['02', 'Composer', 'Nous rapprochons les fonctions et formats pertinents.'],
          ['03', 'Accompagner', 'Nous clarifions les prochaines étapes de la mise en place.'],
        ] : [
          ['01', 'Understand', 'We start from your operational reality.'],
          ['02', 'Shape', 'We bring relevant formats and features together.'],
          ['03', 'Guide', 'We clarify the next steps in setup.'],
        ]).map(([n, title, text]) => (
          <Reveal className="feature-row" key={n}>
            <b>{n}</b>
            <h3>{title}</h3>
            <p>{text}</p>
            <TabletSmartphone />
          </Reveal>
        ))}
      </section>

      <Conversion lang={lang} />
    </>
  )
}
