import { useMemo, useState } from 'react';
import type { Producto } from '../lib/api';
import { urlImagen } from '../lib/api';
import { useCarrito } from '../lib/CarritoContext';

interface Props {
  productos: Producto[];
}

const ORDEN_CATEGORIAS = ['Cheesecakes', 'Helados', 'Frappés', 'Cafés'];
const TIPO_LABELS: Record<string, string> = { PORCION: 'Porción individual', ENTERO: 'Entero', UNICO: 'Vaso / taza' };

export function Catalogo({ productos }: Props) {
  const categorias = useMemo(
    () => ORDEN_CATEGORIAS.filter((c) => productos.some((p) => p.categoria_nombre === c)),
    [productos]
  );
  const [activa, setActiva] = useState(categorias[0] ?? '');
  const { agregar } = useCarrito();

  const visibles = productos.filter((p) => p.categoria_nombre === (activa || categorias[0]));

  return (
    <section id="catalogo" className="max-w-6xl mx-auto px-6 py-24">
      <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-3">El menú</p>
      <h2 className="font-display text-4xl text-burgundy mb-10">Catálogo</h2>

      {/* Pestañas de categoría */}
      <div className="flex flex-wrap gap-3 mb-10" role="tablist" aria-label="Categorías del catálogo">
        {categorias.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={activa === c}
            onClick={() => setActiva(c)}
            className={`rounded-full px-5 py-2 text-sm font-medium border transition-colors ${
              activa === c
                ? 'bg-burgundy text-cream border-burgundy'
                : 'border-gold/50 text-burgundy hover:bg-gold/10'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {productos.length === 0 ? (
        <p className="text-ink/60">Cargando catálogo…</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibles.map((p) => {
            const fotoUrl = urlImagen(p.imagen_principal);
            return (
              <article
                key={p.id}
                className="rounded-2xl bg-cream-soft border border-gold/20 overflow-hidden hover:border-gold/60 hover:shadow-lg hover:shadow-burgundy/5 transition-all flex flex-col"
              >
                {/* Imagen del producto */}
                <div className="h-44 overflow-hidden bg-marble relative">
                  {fotoUrl ? (
                    <img
                      src={fotoUrl}
                      alt={p.nombre}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-ink/20">
                      <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
                        <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="1.5" />
                        <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="1" />
                        <path d="M32 18 C38 26, 38 38, 32 46 C26 38, 26 26, 32 18 Z" fill="currentColor" opacity="0.5" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Info del producto */}
                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-display text-xl text-ink mb-1">{p.nombre}</h3>
                    <p className="text-xs uppercase tracking-wide text-gold">
                      {TIPO_LABELS[p.tipo] ?? p.tipo}
                    </p>
                  </div>
                  <div className="flex items-end justify-between mt-5">
                    <span className="font-display text-2xl text-burgundy">S/ {p.precio.toFixed(2)}</span>
                    <button
                      onClick={() => agregar(p)}
                      className="rounded-full bg-burgundy text-cream text-sm px-4 py-2 hover:bg-burgundy-deep transition-colors"
                    >
                      Agregar
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
