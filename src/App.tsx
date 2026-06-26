import { useEffect, useState } from 'react';
import { CarritoProvider } from './lib/CarritoContext';
import { obtenerProductos, obtenerConfig, obtenerEspacios, type Producto, type EspacioImagen } from './lib/api';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Historia } from './components/Historia';
import { Catalogo } from './components/Catalogo';
import { ComoComprar } from './components/ComoComprar';
import { Ubicacion } from './components/Ubicacion';
import { Galeria } from './components/Galeria';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';

export default function App() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [config, setConfig] = useState<Record<string, string>>({});
  const [espacios, setEspacios] = useState<EspacioImagen[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([obtenerProductos(), obtenerConfig(), obtenerEspacios()])
      .then(([p, c, e]) => {
        setProductos(p);
        setConfig(c);
        setEspacios(e);
      })
      .catch(() => setError('No se pudo conectar con el servidor de Velvet. Verifica que el backend esté corriendo.'));
  }, []);

  return (
    <CarritoProvider>
      <Header />
      <main>
        <Hero />
        {error && (
          <div className="max-w-4xl mx-auto px-6 py-6 text-center text-burgundy bg-gold/10 rounded-xl my-6">
            {error}
          </div>
        )}
        <Historia historia={config.historia_corporativa ?? ''} />
        <Catalogo productos={productos} />
        <ComoComprar />
        <Ubicacion
          direccion={config.direccion ?? 'Av. Fátima, Trujillo, La Libertad, Perú'}
          mapsUrl={config.ubicacion_maps_url ?? 'https://maps.app.goo.gl/Rk4MeRDPZHjQLfiW7'}
        />
        <Galeria espacios={espacios} />
      </main>
      <Footer
        whatsapp={config.whatsapp ?? '939515621'}
        instagram={config.instagram ?? 'velvettpatisserie'}
        correo={config.correo ?? 'velvet.admn@gmail.com'}
      />
      <CartDrawer />
    </CarritoProvider>
  );
}
