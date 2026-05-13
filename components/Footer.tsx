import Link from 'next/link';
import Image from 'next/image';
import { site, categories } from '@/lib/site';

export function Footer() {
  return (
    <footer className="mt-20 bg-ink py-12 text-white">
      <div className="container-news grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="mb-4">
            <Image src="/images/logo-ai-noticia.png" alt="AI Noticia" width={200} height={36} />
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/70">{site.description} Publicado por Daniel Nuño con enfoque en México, pymes, automatización y negocios.</p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-black uppercase tracking-widest text-neon">Categorías</h3>
          <div className="grid gap-2 text-sm text-white/70">
            {categories.map((c) => <Link key={c.slug} href={`/categoria/${c.slug}`}>{c.name}</Link>)}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-black uppercase tracking-widest text-neon">Sitio</h3>
          <div className="grid gap-2 text-sm text-white/70">
            <Link href="/newsletter">Newsletter</Link><Link href="/acerca">Acerca</Link><Link href="/contacto">Contacto</Link><Link href="/privacidad">Privacidad</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
