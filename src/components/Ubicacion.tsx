interface Props {
  direccion: string;
  mapsUrl: string;
}

export function Ubicacion({ direccion, mapsUrl }: Props) {
  return (
    <section id="ubicacion" className="max-w-6xl mx-auto px-6 py-24">
      <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-3">Visítanos</p>
      <h2 className="font-display text-4xl text-burgundy mb-10">Ubicación</h2>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <p className="text-lg text-ink/80 mb-6">{direccion}</p>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-full bg-burgundy text-cream px-6 py-3 font-medium hover:bg-burgundy-deep transition-colors"
          >
            Abrir en Google Maps
          </a>
        </div>
        <a href={mapsUrl} target="_blank" rel="noreferrer" className="block rounded-2xl overflow-hidden border border-gold/30 h-64 marble-texture flex items-center justify-center">
          <span className="text-burgundy/60 font-display text-lg">Ver mapa →</span>
        </a>
      </div>
    </section>
  );
}
