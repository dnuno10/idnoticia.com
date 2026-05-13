import type { Metadata } from 'next';
import { site } from '@/lib/site';
export const metadata: Metadata = { title: 'Contacto', description: 'Contacto editorial y comercial de AI Noticia.', alternates: { canonical: `${site.domain}/contacto` } };
export default function ContactPage(){return <main className="container-news py-16"><div className="max-w-2xl"><p className="kicker">Contacto</p><h1 className="mt-3 font-display text-5xl tracking-tight">Contacto editorial y patrocinios</h1><p className="mt-6 text-lg leading-9 text-black/65">Para alianzas, patrocinios, correcciones editoriales o propuestas comerciales, escribe a <a className="font-bold text-neon underline" href="mailto:contacto@ainoticia.com">contacto@ainoticia.com</a>.</p></div></main>}
