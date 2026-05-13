export function NewsletterBox({ dark = false }: { dark?: boolean }) {
  return (
    <section className={dark ? 'bg-neon p-8 text-white' : 'border border-black/10 bg-paper p-8 text-ink'}>
      <p className={dark ? 'mb-2 text-xs font-black uppercase tracking-[0.16em] text-white/90' : 'kicker'}>Newsletter gratuito</p>
      <h2 className="font-display text-3xl leading-none tracking-tight">Recibe AI Noticia en tu correo</h2>
      <p className={dark ? 'mt-4 max-w-xl text-sm leading-7 text-white/90' : 'mt-4 max-w-xl text-sm leading-7 text-black/70'}>Noticias, herramientas y oportunidades de inteligencia artificial para negocios en México. Sin ruido, explicado claro.</p>
      <form className="mt-6 flex flex-col gap-3 sm:flex-row" action="#" method="post">
        <input className="focus-ring min-h-12 flex-1 border border-black/10 px-4 text-ink" type="email" placeholder="tu@email.com" aria-label="Correo electrónico" />
        <button className="focus-ring min-h-12 bg-ink px-6 text-sm font-black uppercase tracking-wide text-white" type="submit">Suscribirme</button>
      </form>
    </section>
  );
}
