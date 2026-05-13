export function AdSlot({ label = 'Advertisement' }: { label?: string }) {
  return (
    <div className="my-10 flex min-h-[90px] items-center justify-center border border-dashed border-black/20 bg-paper text-xs font-bold uppercase tracking-[0.18em] text-black/40">
      {label} · Reemplaza este bloque con Google AdSense
    </div>
  );
}
