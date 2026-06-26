const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api';

export interface Producto {
  id: string;
  codigo: string;
  nombre: string;
  tipo: 'PORCION' | 'ENTERO' | 'UNICO';
  precio: number;
  categoria_id: string;
  categoria_nombre: string;
  imagen_principal: string | null;
}

export interface EspacioImagen {
  id: string;
  nombre: string;
  descripcion: string | null;
  imagenes: Array<{ id: string; url: string; visible_landing: boolean; es_referencial: boolean }>;
}

export async function obtenerProductos(): Promise<Producto[]> {
  const res = await fetch(`${API_URL}/productos`);
  if (!res.ok) throw new Error('No se pudo cargar el catálogo.');
  return res.json();
}

export async function obtenerConfig(): Promise<Record<string, string>> {
  const res = await fetch(`${API_URL}/config`);
  if (!res.ok) throw new Error('No se pudo cargar la configuración.');
  return res.json();
}

export async function obtenerEspacios(): Promise<EspacioImagen[]> {
  const res = await fetch(`${API_URL}/espacios`);
  if (!res.ok) throw new Error('No se pudo cargar la galería.');
  return res.json();
}

export async function enviarPedido(payload: {
  items: Array<{ productoId: string; nombre: string; cantidad: number; precioUnitario: number }>;
  clienteNombre?: string;
  clienteContacto?: string;
}): Promise<{ whatsappUrl: string }> {
  const res = await fetch(`${API_URL}/pedidos-landing`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('No se pudo enviar el pedido.');
  return res.json();
}

export function urlImagen(path: string | null): string | null {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  const base = 'http://localhost:4000';
  return `${base}${path}`;
}

