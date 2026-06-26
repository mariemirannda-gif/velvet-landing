import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Producto } from '../lib/api';

interface ItemCarrito {
  productoId: string;
  nombre: string;
  precioUnitario: number;
  cantidad: number;
}

interface CarritoContexto {
  items: ItemCarrito[];
  total: number;
  agregar: (producto: Producto) => void;
  quitar: (productoId: string) => void;
  cambiarCantidad: (productoId: string, cantidad: number) => void;
  vaciar: () => void;
  abierto: boolean;
  setAbierto: (v: boolean) => void;
}

const Contexto = createContext<CarritoContexto | null>(null);

export function CarritoProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([]);
  const [abierto, setAbierto] = useState(false);

  const agregar = (producto: Producto) => {
    setItems((prev) => {
      const existente = prev.find((i) => i.productoId === producto.id);
      if (existente) {
        return prev.map((i) => (i.productoId === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i));
      }
      return [...prev, { productoId: producto.id, nombre: producto.nombre, precioUnitario: producto.precio, cantidad: 1 }];
    });
    setAbierto(true);
  };

  const quitar = (productoId: string) => setItems((prev) => prev.filter((i) => i.productoId !== productoId));
  const cambiarCantidad = (productoId: string, cantidad: number) =>
    setItems((prev) => prev.map((i) => (i.productoId === productoId ? { ...i, cantidad: Math.max(1, cantidad) } : i)));
  const vaciar = () => setItems([]);

  const total = useMemo(() => items.reduce((acc, i) => acc + i.precioUnitario * i.cantidad, 0), [items]);

  return (
    <Contexto.Provider value={{ items, total, agregar, quitar, cambiarCantidad, vaciar, abierto, setAbierto }}>
      {children}
    </Contexto.Provider>
  );
}

export function useCarrito() {
  const ctx = useContext(Contexto);
  if (!ctx) throw new Error('useCarrito debe usarse dentro de <CarritoProvider>');
  return ctx;
}
