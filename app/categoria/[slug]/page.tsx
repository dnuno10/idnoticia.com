import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArticleCard } from '@/components/ArticleCard';
import { NewsletterBox } from '@/components/NewsletterBox';
import { categories, site } from '@/lib/site';
import { articles, getArticlesByCategory } from '@/lib/articles';

type Props = { params: { slug: string } };
export function generateStaticParams() { return categories.map((category) => ({ slug: category.slug })); }
export function generateMetadata({ params }: Props): Metadata {
  const category = categories.find((c) => c.slug === params.slug);
  if (!category) return {};
  return { title: `${category.name} | Noticias de AI`, description: category.description, alternates: { canonical: `${site.domain}/categoria/${category.slug}` } };
}
export default function CategoryPage({ params }: Props) {
  const category = categories.find((c) => c.slug === params.slug);
  if (!category) notFound();
  const list = getArticlesByCategory(params.slug);
  return (
    <main className="container-news py-12">
      <p className="kicker">Categoría</p>
      <h1 className="mt-2 font-display text-5xl tracking-tight">{category.name}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-black/60">{category.description}</p>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px]">
        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 xl:grid-cols-3">{list.map((article) => <ArticleCard key={article.slug} article={article} />)}</div>
        <aside><NewsletterBox dark /></aside>
      </div>
    </main>
  );
}
