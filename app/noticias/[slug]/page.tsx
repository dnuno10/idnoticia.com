import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { articles, getArticle } from '@/lib/articles';
import { categories, site } from '@/lib/site';
import { NewsletterBox } from '@/components/NewsletterBox';
import { AdSlot } from '@/components/AdSlot';
import { ArticleCard } from '@/components/ArticleCard';

type Props = { params: { slug: string } };

export function generateStaticParams() { return articles.map((article) => ({ slug: article.slug })); }

export function generateMetadata({ params }: Props): Metadata {
  const article = getArticle(params.slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.keywords,
    authors: [{ name: article.author }],
    alternates: { canonical: `${site.domain}/noticias/${article.slug}` },
    openGraph: { type: 'article', url: `${site.domain}/noticias/${article.slug}`, title: article.title, description: article.excerpt, publishedTime: article.date, authors: [article.author], images: [{ url: article.image, width: 1200, height: 675, alt: article.imageAlt }] },
    twitter: { card: 'summary_large_image', title: article.title, description: article.excerpt, images: [article.image] }
  };
}

export default function ArticlePage({ params }: Props) {
  const article = getArticle(params.slug);
  if (!article) notFound();
  const category = categories.find((c) => c.slug === article.category);
  const related = articles.filter((a) => a.slug !== article.slug && (a.category === article.category || a.secondaryCategory === article.category)).slice(0, 3);
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'NewsArticle', headline: article.title, description: article.excerpt, image: `${site.domain}${article.image}`, datePublished: article.date, dateModified: article.date, author: { '@type': 'Person', name: article.author }, publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: `${site.domain}/images/logo-ai-noticia.png` } }, mainEntityOfPage: `${site.domain}/noticias/${article.slug}`
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="container-news grid gap-12 py-12 lg:grid-cols-[minmax(0,820px)_340px]">
        <div>
          <Link href={`/categoria/${article.category}`} className="kicker">{category?.name}</Link>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">{article.title}</h1>
          <p className="mt-5 max-w-3xl text-xl leading-8 text-black/65">{article.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-black/55">
            <span>Por <strong className="text-ink">{article.author}</strong></span><span>•</span><time>{new Date(article.date).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })}</time><span>•</span><span>{article.readTime}</span>
          </div>
          <div className="mt-9 overflow-hidden bg-black">
            <Image src={article.image} alt={article.imageAlt} width={1200} height={675} priority className="h-auto w-full object-cover opacity-95" />
          </div>
          <p className="mt-3 text-xs text-black/45">Imagen referencial: reemplazar por imagen propia o licenciada antes de publicar.</p>
          <AdSlot label="AdSense dentro de nota" />
          <div className="article-body mt-8">
            <h2>Por qué importa</h2>
            {article.body.slice(0, 2).map((p, idx) => <p key={idx}>{p}</p>)}
            <NewsletterBox />
            <h2>Impacto para México</h2>
            {article.body.slice(2, 4).map((p, idx) => <p key={idx}>{p}</p>)}
            <h2>Qué deben observar las empresas</h2>
            {article.body.slice(4).map((p, idx) => <p key={idx}>{p}</p>)}
          </div>
          <div className="mt-10 border-t border-black/10 pt-6 text-sm text-black/60">
            <p><strong>Fuente original:</strong> <a className="font-bold text-neon underline" href={article.sourceUrl} target="_blank" rel="noopener noreferrer">{article.sourceName}</a></p>
            <p className="mt-2">Nota editorial preparada por Daniel Nuño para AI Noticia con enfoque en impacto empresarial en México.</p>
          </div>
        </div>
        <aside className="space-y-8">
          <NewsletterBox dark />
          <AdSlot label="AdSense lateral" />
          <div>
            <h2 className="mb-5 font-display text-2xl">Relacionadas</h2>
            <div className="grid gap-7">{related.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
          </div>
        </aside>
      </article>
    </main>
  );
}
