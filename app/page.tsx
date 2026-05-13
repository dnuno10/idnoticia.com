import { ArticleCard } from '@/components/ArticleCard';
import { NewsletterBox } from '@/components/NewsletterBox';
import { AdSlot } from '@/components/AdSlot';
import { articles, featuredArticles, latestArticles } from '@/lib/articles';
import { categories, site } from '@/lib/site';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Noticias de inteligencia artificial para negocios en México',
  description: 'AI Noticia publica noticias, análisis, herramientas y tendencias de inteligencia artificial aplicadas a negocios, automatización y empresas en México.',
  alternates: { canonical: site.domain }
};

export default function HomePage() {
  const [hero, ...side] = featuredArticles;
  return (
    <main>
      <section className="container-news py-12">
        <div className="mb-10 grid gap-6 lg:grid-cols-[1.1fr_1.25fr_.9fr]">
          <ArticleCard article={hero} large />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {side.slice(0, 4).map((article) => <ArticleCard key={article.slug} article={article} />)}
          </div>
          <aside className="bg-ink p-8 text-white">
            <p className="kicker">Tendencias</p>
            <h2 className="mt-2 font-display text-3xl leading-none">Lo más leído en AI y negocios</h2>
            <div className="mt-8 grid gap-5">
              {articles.slice(10, 15).map((article) => (
                <Link key={article.slug} href={`/noticias/${article.slug}`} className="border-b border-white/20 pb-5 last:border-0">
                  <p className="text-xs font-black uppercase tracking-wide text-neon">{categories.find(c => c.slug === article.category)?.name}</p>
                  <h3 className="mt-1 font-display text-lg leading-tight tracking-tight text-white">{article.title}</h3>
                </Link>
              ))}
            </div>
            <Link href="/categoria/negocios-ai" className="mt-12 inline-block border-b-2 border-neon pb-1 text-sm font-black">Ver más →</Link>
          </aside>
        </div>
        <AdSlot label="Banner superior" />
      </section>

      <section className="container-news grid gap-10 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="mb-6 flex items-end justify-between gap-4 border-b border-black/10 pb-3">
            <h1 className="font-display text-4xl tracking-tight">LATEST</h1>
            <Link href="/categoria/mexico" className="border-b-2 border-neon pb-1 text-sm font-semibold">Ver México →</Link>
          </div>
          <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
            {latestArticles.slice(0, 24).map((article) => <ArticleCard key={article.slug} article={article} />)}
          </div>
        </div>
        <aside className="space-y-8">
          <NewsletterBox dark />
          <AdSlot label="AdSense lateral" />
          <div className="bg-paper p-6">
            <h2 className="font-display text-2xl">Categorías</h2>
            <div className="mt-5 grid gap-3">
              {categories.map((category) => <Link key={category.slug} href={`/categoria/${category.slug}`} className="border-b border-black/10 pb-2 text-sm font-bold">{category.name}</Link>)}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
