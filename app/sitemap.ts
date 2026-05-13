import { MetadataRoute } from 'next';
import { site, categories } from '@/lib/site';
import { articles } from '@/lib/articles';
export default function sitemap(): MetadataRoute.Sitemap { const staticRoutes = ['', '/newsletter', '/acerca', '/contacto', '/privacidad'].map((path) => ({ url: `${site.domain}${path}`, lastModified: new Date() })); const categoryRoutes = categories.map((c) => ({ url: `${site.domain}/categoria/${c.slug}`, lastModified: new Date() })); const articleRoutes = articles.map((a) => ({ url: `${site.domain}/noticias/${a.slug}`, lastModified: new Date(a.date) })); return [...staticRoutes, ...categoryRoutes, ...articleRoutes]; }
