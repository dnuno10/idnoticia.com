import Image from 'next/image';
import Link from 'next/link';
import { Article } from '@/lib/articles';
import { categories } from '@/lib/site';

export function ArticleCard({ article, large = false }: { article: Article; large?: boolean }) {
  const category = categories.find((c) => c.slug === article.category)?.name ?? article.category;
  return (
    <article className="group">
      <Link href={`/noticias/${article.slug}`} className="block overflow-hidden bg-black">
        <Image src={article.image} alt={article.imageAlt} width={large ? 850 : 520} height={large ? 520 : 300} className={large ? 'h-[390px] w-full object-cover opacity-90 transition group-hover:scale-[1.03]' : 'h-[220px] w-full object-cover opacity-90 transition group-hover:scale-[1.03]'} />
      </Link>
      <div className="mt-3 flex items-center justify-between gap-3 text-xs">
        <Link href={`/categoria/${article.category}`} className="font-black uppercase tracking-wide text-neon">{category}</Link>
        <time className="text-black/50">{new Date(article.date).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' })}</time>
      </div>
      <h2 className={large ? 'mt-2 font-display text-4xl leading-tight tracking-tight' : 'mt-2 card-title'}>
        <Link href={`/noticias/${article.slug}`} className="transition hover:text-neon">{article.title}</Link>
      </h2>
      {large && <p className="mt-3 max-w-2xl text-sm leading-7 text-black/60">{article.excerpt}</p>}
    </article>
  );
}
