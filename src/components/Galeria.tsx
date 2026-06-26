import type { EspacioImagen } from '../lib/api';
import { urlImagen } from '../lib/api';
import { GoldSeal } from './GoldSeal';

interface Props {
  espacios: EspacioImagen[];
}

export function Galeria({ espacios }: Props) {
  const todasLasImagenes = espacios.flatMap((e) =>
    e.imagenes.filter((img) => img.visible_landing).map((img) => ({ ...img, espacioNombre: e.nombre }))
  );

  return (
    <section id="galeria" className="max-w-6xl mx-auto px-6 py-24">
      <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-3">Conócenos</p>
      <h2 className="font-display text-4xl text-burgundy mb-3">Galería</h2>
      <p className="text-ink/60 mb-10 max-w-xl">
        El sello dorado marca las imágenes que todavía son representaciones conceptuales, no fotografías reales del local.
      </p>

      {todasLasImagenes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gold/40 p-12 text-center text-ink/50">
          Todavía no hay fotos cargadas. Se suben desde el módulo de Layout en el ERP.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {todasLasImagenes.map((img) => (
            <figure key={img.id} className="relative rounded-2xl overflow-hidden border border-gold/20">
              <img src={urlImagen(img.url) ?? undefined} alt={img.espacioNombre} className="w-full h-56 object-cover" />
              {img.es_referencial && (
                <div className="absolute top-3 right-3 flex items-center gap-2 bg-cream-soft/95 rounded-full pl-2 pr-3 py-1">
                  <GoldSeal size={24} />
                  <span className="text-xs font-medium text-burgundy">Imagen referencial</span>
                </div>
              )}
              <figcaption className="absolute bottom-0 inset-x-0 bg-ink/60 text-cream text-sm px-4 py-2">
                {img.espacioNombre}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
