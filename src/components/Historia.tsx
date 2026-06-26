interface Props {
  historia: string;
}

export function Historia({ historia }: Props) {
  return (
    <section id="historia" className="max-w-4xl mx-auto px-6 py-24">
      <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-3">Nuestra historia</p>
      <h2 className="font-display text-4xl text-burgundy mb-8">De una idea propia a Velvet</h2>
      <p className="font-display text-xl md:text-2xl leading-relaxed text-ink/85 italic">
        {historia || 'Cargando la historia de Velvet…'}
      </p>
    </section>
  );
}
