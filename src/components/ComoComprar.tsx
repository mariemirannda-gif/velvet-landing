const PASOS = [
  { titulo: 'Elige tus postres', detalle: 'Recorre el catálogo y agrega lo que quieras a tu pedido.' },
  { titulo: 'Confirma por WhatsApp', detalle: 'Tu pedido se envía directo a nuestro WhatsApp, listo para coordinar.' },
  { titulo: 'Recoge y paga en tienda', detalle: 'Pagas en efectivo, Yape/Plin o tarjeta cuando recoges tu pedido.' },
];

const METODOS = ['Efectivo', 'Yape / Plin', 'Tarjeta Visa y Mastercard'];

export function ComoComprar() {
  return (
    <section id="como-comprar" className="marble-texture">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-3">Cómo comprar</p>
        <h2 className="font-display text-4xl text-burgundy mb-12">Tres pasos, sin complicaciones</h2>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {PASOS.map((p, i) => (
            <div key={p.titulo}>
              <span className="font-display text-5xl text-gold/50">{i + 1}</span>
              <h3 className="font-display text-xl text-burgundy mt-2 mb-2">{p.titulo}</h3>
              <p className="text-ink/70">{p.detalle}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-gold/20 pt-10">
          <h3 className="font-display text-2xl text-burgundy mb-4">Métodos de pago en tienda</h3>
          <div className="flex flex-wrap gap-3">
            {METODOS.map((m) => (
              <span key={m} className="rounded-full border border-gold/40 px-5 py-2 text-sm text-ink/80">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
