# AI Noticia — Next.js + Tailwind + SEO

Proyecto base para www.ainoticia.com: canal de noticias de inteligencia artificial aplicado a negocios en México/LATAM.

## Instalación

```bash
npm install
npm run dev
```

## Producción en Vercel

1. Sube este proyecto a GitHub.
2. Importa el repositorio en Vercel.
3. Configura el dominio `www.ainoticia.com`.
4. Cambia los placeholders de imágenes en `/public/images/` por imágenes reales optimizadas.
5. Conecta Beehiiv/ConvertKit en el formulario de newsletter.
6. Agrega tu ID real de Google AdSense en `components/AdSlot.tsx`.

## Contenido

Las notas viven en `lib/articles.ts`. Cada nota incluye SEO, fuentes, categoría, cuerpo editorial y URL canónica.
