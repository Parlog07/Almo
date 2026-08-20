import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Lang } from '../i18n/copy'

export default function NotFound({lang}:{lang:Lang}){return <section className="not-found"><span>404</span><div><p>TRANSACTION INTERRUPTED</p><h1>{lang==='fr'?'Cette page a quitté le flux.':'This page left the flow.'}</h1><p>{lang==='fr'?'La bonne destination est probablement à un clic.':'The right destination is probably one click away.'}</p><Link className="button button--mint" to="/"><ArrowLeft/>{lang==='fr'?'Retour à l’accueil':'Back home'}</Link></div></section>}
