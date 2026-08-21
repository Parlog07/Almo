import { ArrowRight, BriefcaseBusiness, Building2, Car, HeartPulse, Scissors, ShoppingBag, Store, Truck, UtensilsCrossed } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import type { Lang } from '../i18n/copy'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Conversion } from './Home'
import { setMeta } from '../lib/seo'

export default function Industries({ lang }: { lang: Lang }) {
  useEffect(() => {
    setMeta(
      lang === 'fr' ? 'Solutions par industrie | AlmoTrust' : 'Industry solutions | AlmoTrust',
      lang === 'fr' ? 'Des solutions adaptées aux restaurants, commerces, professionnels et entreprises mobiles.' : 'Solutions for restaurants, retailers, professionals and mobile businesses.'
    )
  }, [lang])

  const items = lang === 'fr' ? [
    [UtensilsCrossed, 'Restaurants', 'Accélérez le service au comptoir et facilitez le paiement à table, sans casser le rythme de l’équipe.', 'Service à table • Pourboires • Mobilité'],
    [ShoppingBag, 'Commerce de détail', 'Gardez les files en mouvement et reliez les ventes aux outils de suivi utiles.', 'Comptoir • Inventaire • Rapports'],
    [BriefcaseBusiness, 'Services professionnels', 'Encaissez au bureau, par téléphone ou à distance selon votre mode de facturation.', 'À distance • Reçus • Suivi'],
    [Car, 'Automobile', 'Acceptez des montants variés au comptoir de service ou directement auprès du client.', 'Comptoir • Mobile • Rapports'],
    [HeartPulse, 'Santé et bien-être', 'Offrez un paiement calme et clair qui s’intègre naturellement au rendez-vous.', 'Discrétion • Simplicité • Reçus'],
    [Scissors, 'Beauté et salons', 'Passez du rendez-vous au paiement sans ralentir l’expérience client.', 'Mobilité • Pourboires • Catalogue'],
    [Truck, 'Entreprises mobiles', 'Transportez votre point de vente et acceptez le paiement sur le terrain.', 'Sans fil • Portable • Reçus'],
    [Building2, 'Organismes sans but lucratif', 'Simplifiez l’acceptation de contributions et le suivi des transactions.', 'Événements • À distance • Suivi'],
  ] : [
    [UtensilsCrossed, 'Restaurants', 'Speed up counter service and make tableside payment easier without interrupting team flow.', 'Tableside • Tips • Mobility'],
    [ShoppingBag, 'Retail', 'Keep lines moving and connect sales to useful tracking tools.', 'Counter • Inventory • Reports'],
    [BriefcaseBusiness, 'Professional services', 'Accept payments in the office, by phone or remotely to fit your billing process.', 'Remote • Receipts • Tracking'],
    [Car, 'Automotive', 'Accept varied transaction amounts at the service desk or directly with the customer.', 'Counter • Mobile • Reports'],
    [HeartPulse, 'Health and wellness', 'Offer a calm, clear payment moment that fits naturally into the appointment.', 'Privacy • Simplicity • Receipts'],
    [Scissors, 'Beauty and salons', 'Move from appointment to payment without slowing the customer experience.', 'Mobility • Tips • Catalogue'],
    [Truck, 'Mobile businesses', 'Take your point of sale with you and accept payment in the field.', 'Wireless • Portable • Receipts'],
    [Building2, 'Non-profits', 'Simplify contribution acceptance and transaction tracking.', 'Events • Remote • Tracking'],
  ]

  return (
    <>
      <PageHero 
        eyebrow={lang === 'fr' ? 'Solutions par industrie' : 'Industry solutions'} 
        title={lang === 'fr' ? 'La technologie s’adapte au commerce. Jamais l’inverse.' : 'Technology should fit the business. Never the other way around.'} 
        text={lang === 'fr' ? 'Chaque secteur a son rythme, ses moments critiques et sa façon de servir. Nous partons de là.' : 'Every industry has its own pace, critical moments and way of serving. That is where we start.'}
      />

      <section className="section industries-grid">
        {items.map(([Icon, title, body, tags], i) => {
          const I = Icon as typeof Store
          return (
            <Reveal className="industry-detail" key={String(title)} delay={(i % 3) * 0.06}>
              <div className="industry-detail-top">
                <span>{String(i + 1).padStart(2, '0')}</span>
                <I />
              </div>
              <h2>{String(title)}</h2>
              <p>{String(body)}</p>
              <small>{String(tags)}</small>
              <Link 
                to="/contact" 
                aria-label={`${lang === 'fr' ? 'Parler de votre entreprise' : 'Discuss your business'} — ${title}`}
              >
                <ArrowRight />
              </Link>
            </Reveal>
          )
        })}
      </section>

      <Conversion lang={lang} />
    </>
  )
}
