import Link from 'next/link';
import { Search, Menu } from 'lucide-react';
import { Logo } from './Logo';
import { categories } from '@/lib/site';

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink text-white">
      <div className="container-news flex h-[72px] items-center justify-between gap-6">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm font-semibold text-white/80 lg:flex">
          <Link href="/">Noticias</Link>
          <div className="group relative py-6">
            <span className="cursor-default">Categorías</span>
            <div className="absolute left-0 top-full hidden w-64 border border-white/10 bg-ink p-3 shadow-xl group-hover:block">
              {categories.map((category) => (
                <Link key={category.slug} href={`/categoria/${category.slug}`} className="block px-3 py-2 text-white/80 hover:bg-white/10 hover:text-white">
                  {category.name}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/newsletter">Newsletter</Link>
          <Link href="/acerca">Acerca</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Search size={19} className="hidden text-white/80 md:block" />
          <span className="hidden text-xs font-bold text-white/80 md:block">in</span>
          <span className="hidden text-xs font-bold text-white/80 md:block">▶</span>
          <Link href="/newsletter" className="hidden bg-neon px-8 py-3 text-sm font-bold text-white transition hover:bg-sky-500 md:block">Subscribe</Link>
          <Menu className="lg:hidden" />
        </div>
      </div>
    </header>
  );
}
