import { GoldSeal } from './GoldSeal';

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden marble-texture">
      <div className="max-w-6xl mx-auto px-6 py-28 md:py-36 flex flex-col items-center text-center relative z-10">
        <GoldSeal size={96} spin label="Velvet" className="mb-8" />
        <p className="font-body text-xs tracking-[0.3em] uppercase text-burgundy/70 mb-4">
          Trujillo · Cheesecakes · Helados · Frappés · Café
        </p>
        <h1 className="font-display text-5xl md:text-7xl leading-[1.05] text-burgundy max-w-3xl">
          Postres con la textura del terciopelo
        </h1>
        <p className="font-body text-ink/75 text-lg md:text-xl mt-6 max-w-xl">
          Cheesecakes artesanales, helados cremosos y café de especialidad, hechos a mano en Trujillo.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <a
            href="#catalogo"
            className="rounded-full bg-burgundy text-cream px-8 py-3 font-medium hover:bg-burgundy-deep transition-colors"
          >
            Ver catálogo
          </a>
          <a
            href="#ubicacion"
            className="rounded-full border border-gold px-8 py-3 font-medium text-burgundy hover:bg-gold/10 transition-colors"
          >
            Cómo llegar
          </a>
        </div>
      </div>

      {/* Vetas doradas decorativas — parte de la textura de mármol, no contenido */}
      <svg className="absolute -bottom-10 left-0 w-full opacity-40" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60 Q300 10 600 60 T1200 60" stroke="#B68D40" strokeWidth="1" fill="none" />
      </svg>
    </section>
  );
}
