import { useState } from 'react';
import { useCarrito } from '../lib/CarritoContext';
import { enviarPedido } from '../lib/api';

export function CartDrawer() {
  const { items, total, abierto, setAbierto, cambiarCantidad, quitar, vaciar } = useCarrito();
  const [nombre, setNombre] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!abierto) return null;

  async function confirmarPedido() {
    setEnviando(true);
    setError(null);
    try {
      const { whatsappUrl } = await enviarPedido({
        items: items.map((i) => ({ productoId: i.productoId, nombre: i.nombre, cantidad: i.cantidad, precioUnitario: i.precioUnitario })),
        clienteNombre: nombre || undefined,
      });
      window.open(whatsappUrl, '_blank');
      vaciar();
      setAbierto(false);
    } catch {
      setError('No se pudo enviar el pedido. Intenta de nuevo o escríbenos directo por WhatsApp.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        className="absolute inset-0 bg-ink/40"
        aria-label="Cerrar carrito"
        onClick={() => setAbierto(false)}
      />
      <aside className="relative w-full max-w-md h-full bg-cream-soft border-l border-gold/30 p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl text-burgundy">Tu pedido</h2>
          <button onClick={() => setAbierto(false)} aria-label="Cerrar" className="text-ink/60 hover:text-burgundy text-2xl leading-none">
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <p className="text-ink/60">Todavía no agregaste nada del catálogo.</p>
        ) : (
          <div className="space-y-4">
            {items.map((i) => (
              <div key={i.productoId} className="flex items-center justify-between gap-3 border-b border-gold/10 pb-3">
                <div className="flex-1">
                  <p className="font-medium text-ink">{i.nombre}</p>
                  <p className="text-sm text-ink/60">S/ {i.precioUnitario.toFixed(2)} c/u</p>
                </div>
                <input
                  type="number"
                  min={1}
                  value={i.cantidad}
                  onChange={(e) => cambiarCantidad(i.productoId, Number(e.target.value))}
                  className="w-14 text-center border border-gold/30 rounded-md py-1"
                  aria-label={`Cantidad de ${i.nombre}`}
                />
                <button onClick={() => quitar(i.productoId)} className="text-burgundy/60 hover:text-burgundy text-sm">
                  Quitar
                </button>
              </div>
            ))}

            <div className="flex items-center justify-between font-display text-xl text-burgundy pt-2">
              <span>Total</span>
              <span>S/ {total.toFixed(2)}</span>
            </div>

            <input
              type="text"
              placeholder="Tu nombre (opcional)"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full border border-gold/30 rounded-lg px-4 py-2 mt-4"
            />

            {error && <p className="text-burgundy text-sm">{error}</p>}

            <button
              onClick={confirmarPedido}
              disabled={enviando}
              className="w-full rounded-full bg-burgundy text-cream py-3 font-medium hover:bg-burgundy-deep transition-colors disabled:opacity-60 mt-2"
            >
              {enviando ? 'Enviando…' : 'Confirmar por WhatsApp'}
            </button>
            <p className="text-xs text-ink/50 text-center">
              Se abrirá WhatsApp con tu pedido. El pago se coordina al recoger o al confirmar el pedido.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
