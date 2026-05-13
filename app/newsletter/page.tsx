import type { Metadata } from 'next';
import { NewsletterBox } from '@/components/NewsletterBox';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Newsletter de inteligencia artificial para negocios en México', description: 'Suscríbete gratis a AI Noticia y recibe noticias, herramientas y tendencias de inteligencia artificial para negocios.', alternates: { canonical: `${site.domain}/newsletter` } };
export default function NewsletterPage() {
  return <main className="container-news py-16"><div className="mx-auto max-w-3xl"><p className="kicker">Newsletter</p><h1 className="mt-3 font-display text-6xl leading-none tracking-tight">AI útil para tomar mejores decisiones.</h1><p className="mt-6 text-xl leading-9 text-black/65">Recibe cada semana una selección clara de noticias, herramientas y oportunidades de inteligencia artificial para negocios en México y Latinoamérica.</p><div className="mt-10"><NewsletterBox /></div></div></main>;
}
