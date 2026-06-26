import { GoldSeal } from './GoldSeal';
import { useCarrito } from '../lib/CarritoContext';

const ENLACES = [
  { href: '#historia', label: 'Nuestra historia' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#como-comprar', label: 'Cómo comprar' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#galeria', label: 'Galería' },
];

export function Header() {
  const { items, setAbierto } = useCarrito();
  const totalItems = items.reduce((a, i) => a + i.cantidad, 0);

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-cream-soft/90 border-b border-gold/20">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3 group">
          <GoldSeal size={40} />
          <span className="font-display text-2xl tracking-wide text-burgundy">Velvet</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 font-body text-sm text-ink/80">
          {ENLACES.map((e) => (
            <a key={e.href} href={e.href} className="hover:text-burgundy transition-colors">
              {e.label}
            </a>
          ))}
        </nav>

        <button
          onClick={() => setAbierto(true)}
          className="relative inline-flex items-center gap-2 rounded-full border border-gold px-4 py-2 text-sm font-medium text-burgundy hover:bg-gold/10 transition-colors"
          aria-label="Abrir carrito de pedido"
        >
          Tu pedido
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-burgundy text-cream text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
