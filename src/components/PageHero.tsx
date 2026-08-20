import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text: string; children?: ReactNode }) {
  return <section className="page-hero"><div className="page-hero-orbit" /><Reveal><span className="eyebrow eyebrow--light">{eyebrow}</span><h1>{title}</h1><p>{text}</p>{children}</Reveal></section>
}
