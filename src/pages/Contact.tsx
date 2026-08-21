import { ArrowLeft, ArrowRight, Check, Mail, Phone } from 'lucide-react'
import { FormEvent, useEffect, useState } from 'react'
import type { Lang } from '../i18n/copy'
import { businessConfig } from '../data/config'
import { setMeta } from '../lib/seo'

type FormData = {
  businessType: string
  currentSetup: string
  solution: string
  volume: string
  locations: string
  name: string
  company: string
  phone: string
  email: string
  contactMethod: string
  consent: boolean
}

const initial: FormData = {
  businessType: '',
  currentSetup: '',
  solution: '',
  volume: '',
  locations: '',
  name: '',
  company: '',
  phone: '',
  email: '',
  contactMethod: '',
  consent: false,
}

export default function Contact({ lang }: { lang: Lang }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(initial)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    setMeta(
      lang === 'fr' ? 'Obtenir une soumission | AlmoTrust' : 'Get a quote | AlmoTrust',
      lang === 'fr' ? 'Parlez-nous de votre entreprise et de vos besoins de paiement.' : 'Tell us about your business and payment needs.'
    )
  }, [lang])

  const update = (key: keyof FormData, value: string | boolean) => {
    setForm({ ...form, [key]: value })
  }

  const validate = () => {
    const fields = step === 1 
      ? ['businessType', 'currentSetup'] 
      : step === 2 
      ? ['solution', 'volume', 'locations'] 
      : ['name', 'company', 'phone', 'email', 'contactMethod', 'consent']

    const ok = fields.every(k => Boolean(form[k as keyof FormData]))
    setError(ok ? '' : lang === 'fr' ? 'Veuillez remplir tous les champs de cette étape.' : 'Please complete every field in this step.')
    return ok
  }

  const next = () => {
    if (validate()) setStep(step + 1)
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      if (businessConfig.quoteEndpoint) {
        await fetch(businessConfig.quoteEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
      } else {
        await new Promise(r => setTimeout(r, 900))
      }
      setDone(true)
    } catch {
      setError(lang === 'fr' ? 'Une erreur est survenue. Veuillez réessayer.' : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const opts = (values: [string, string][]) =>
    values.map(([v, label]) => (
      <option value={v} key={v}>
        {label}
      </option>
    ))

  return (
    <section className="quote-page">
      <div className="quote-intro">
        <span className="eyebrow eyebrow--light">{lang === 'fr' ? 'Commençons' : 'Let’s begin'}</span>
        <h1>
          {lang === 'fr' ? (
            <>Une solution qui part de <em>votre réalité.</em></>
          ) : (
            <>A solution that starts with <em>your reality.</em></>
          )}
        </h1>
        <p>
          {lang === 'fr'
            ? 'Quelques questions suffisent pour préparer une conversation utile. Aucune pression, aucun jargon inutile.'
            : 'A few questions are all it takes to prepare a useful conversation. No pressure and no needless jargon.'}
        </p>

        <div className="contact-lines">
          <span><Phone />{businessConfig.phone}</span>
          <span><Mail />{businessConfig.email}</span>
        </div>
      </div>

      <div className="quote-panel">
        {done ? (
          <div className="success">
            <i><Check /></i>
            <span className="eyebrow">{lang === 'fr' ? 'Demande reçue' : 'Request received'}</span>
            <h2>{lang === 'fr' ? 'Merci. La conversation peut commencer.' : 'Thank you. The conversation can begin.'}</h2>
            <p>
              {lang === 'fr'
                ? 'Vos renseignements ont été enregistrés dans cette démonstration. Connectez un véritable point d’API avant la mise en production.'
                : 'Your details were recorded in this demo. Connect a live API endpoint before production.'}
            </p>
            <button
              className="button button--dark"
              onClick={() => {
                setDone(false)
                setStep(1)
                setForm(initial)
              }}
            >
              {lang === 'fr' ? 'Nouvelle demande' : 'New request'}
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="progress">
              <span>{lang === 'fr' ? `Étape ${step} sur 3` : `Step ${step} of 3`}</span>
              <div>
                {[1, 2, 3].map(n => (
                  <i className={n <= step ? 'active' : ''} key={n} />
                ))}
              </div>
            </div>

            {step === 1 && (
              <fieldset>
                <legend>{lang === 'fr' ? 'Parlez-nous de votre commerce.' : 'Tell us about your business.'}</legend>
                <label>
                  {lang === 'fr' ? 'Type d’entreprise' : 'Business type'}
                  <select value={form.businessType} onChange={e => update('businessType', e.target.value)}>
                    <option value="">{lang === 'fr' ? 'Sélectionner' : 'Select'}</option>
                    {opts(
                      lang === 'fr'
                        ? [['restaurant', 'Restaurant'], ['retail', 'Commerce de détail'], ['services', 'Services professionnels'], ['mobile', 'Entreprise mobile'], ['other', 'Autre']]
                        : [['restaurant', 'Restaurant'], ['retail', 'Retail'], ['services', 'Professional services'], ['mobile', 'Mobile business'], ['other', 'Other']]
                    )}
                  </select>
                </label>

                <label>
                  {lang === 'fr' ? 'Configuration actuelle' : 'Current payment setup'}
                  <select value={form.currentSetup} onChange={e => update('currentSetup', e.target.value)}>
                    <option value="">{lang === 'fr' ? 'Sélectionner' : 'Select'}</option>
                    {opts(
                      lang === 'fr'
                        ? [['new', 'Je démarre'], ['switch', 'Je souhaite changer'], ['expand', 'Je souhaite ajouter une solution'], ['unsure', 'Je ne sais pas encore']]
                        : [['new', 'Starting fresh'], ['switch', 'Looking to switch'], ['expand', 'Adding a solution'], ['unsure', 'Not sure yet']]
                    )}
                  </select>
                </label>
              </fieldset>
            )}

            {step === 2 && (
              <fieldset>
                <legend>{lang === 'fr' ? 'De quoi avez-vous besoin?' : 'What do you need?'}</legend>
                <label>
                  {lang === 'fr' ? 'Solution recherchée' : 'Solution needed'}
                  <select value={form.solution} onChange={e => update('solution', e.target.value)}>
                    <option value="">{lang === 'fr' ? 'Sélectionner' : 'Select'}</option>
                    {opts(
                      lang === 'fr'
                        ? [['counter', 'Terminal au comptoir'], ['mobile', 'Terminal portable'], ['virtual', 'Terminal virtuel'], ['online', 'Paiement en ligne'], ['advice', 'Conseil requis']]
                        : [['counter', 'Countertop terminal'], ['mobile', 'Portable terminal'], ['virtual', 'Virtual terminal'], ['online', 'Online payments'], ['advice', 'Advice needed']]
                    )}
                  </select>
                </label>

                <label>
                  {lang === 'fr' ? 'Volume mensuel approximatif' : 'Approximate monthly volume'}
                  <select value={form.volume} onChange={e => update('volume', e.target.value)}>
                    <option value="">{lang === 'fr' ? 'Sélectionner une plage' : 'Select a range'}</option>
                    {opts([
                      ['under10', '< 10 000 $'],
                      ['10-50', '10 000 $ – 50 000 $'],
                      ['50-100', '50 000 $ – 100 000 $'],
                      ['100plus', '100 000 $ +'],
                      ['unknown', lang === 'fr' ? 'Je ne sais pas' : 'Not sure'],
                    ])}
                  </select>
                </label>

                <label>
                  {lang === 'fr' ? 'Nombre d’emplacements' : 'Number of locations'}
                  <input
                    type="number"
                    min="1"
                    value={form.locations}
                    onChange={e => update('locations', e.target.value)}
                    placeholder="1"
                  />
                </label>
              </fieldset>
            )}

            {step === 3 && (
              <fieldset>
                <legend>{lang === 'fr' ? 'Où pouvons-nous vous joindre?' : 'How can we reach you?'}</legend>
                <div className="field-row">
                  <label>
                    {lang === 'fr' ? 'Nom complet' : 'Full name'}
                    <input value={form.name} onChange={e => update('name', e.target.value)} autoComplete="name" />
                  </label>
                  <label>
                    {lang === 'fr' ? 'Entreprise' : 'Company'}
                    <input value={form.company} onChange={e => update('company', e.target.value)} autoComplete="organization" />
                  </label>
                </div>

                <div className="field-row">
                  <label>
                    {lang === 'fr' ? 'Téléphone' : 'Phone'}
                    <input type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} autoComplete="tel" />
                  </label>
                  <label>
                    {lang === 'fr' ? 'Courriel' : 'Email'}
                    <input type="email" value={form.email} onChange={e => update('email', e.target.value)} autoComplete="email" />
                  </label>
                </div>

                <label>
                  {lang === 'fr' ? 'Méthode de contact préférée' : 'Preferred contact method'}
                  <select value={form.contactMethod} onChange={e => update('contactMethod', e.target.value)}>
                    <option value="">{lang === 'fr' ? 'Sélectionner' : 'Select'}</option>
                    <option value="phone">{lang === 'fr' ? 'Téléphone' : 'Phone'}</option>
                    <option value="email">{lang === 'fr' ? 'Courriel' : 'Email'}</option>
                  </select>
                </label>

                <label className="checkbox">
                  <input type="checkbox" checked={form.consent} onChange={e => update('consent', e.target.checked)} />
                  <span>
                    {lang === 'fr'
                      ? 'J’accepte qu’AlmoTrust communique avec moi au sujet de cette demande.'
                      : 'I agree that AlmoTrust may contact me about this request.'}
                  </span>
                </label>
              </fieldset>
            )}

            {error && <p className="form-error" role="alert">{error}</p>}

            <div className="form-actions">
              {step > 1 && (
                <button
                  type="button"
                  className="text-link"
                  onClick={() => {
                    setStep(step - 1)
                    setError('')
                  }}
                >
                  <ArrowLeft />
                  {lang === 'fr' ? 'Retour' : 'Back'}
                </button>
              )}

              <button
                type={step === 3 ? 'submit' : 'button'}
                className="button button--dark"
                onClick={step < 3 ? next : undefined}
                disabled={loading}
              >
                {loading
                  ? (lang === 'fr' ? 'Envoi…' : 'Sending…')
                  : step === 3
                  ? (lang === 'fr' ? 'Envoyer ma demande' : 'Send my request')
                  : (lang === 'fr' ? 'Continuer' : 'Continue')}
                <ArrowRight />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
