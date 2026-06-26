import { GoldSeal } from './GoldSeal';

interface Props {
  whatsapp: string;
  instagram: string;
  correo: string;
}

export function Footer({ whatsapp, instagram, correo }: Props) {
  return (
    <footer className="bg-burgundy-deep text-cream">
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <GoldSeal size={36} />
            <span className="font-display text-xl">Velvet</span>
          </div>
          <p className="text-cream/70 text-sm">Cheesecakes, helados, frappés y café en Trujillo, Perú.</p>
        </div>

        <div>
          <h3 className="font-display text-lg mb-3 text-gold-bright">Contacto</h3>
          <ul className="space-y-2 text-cream/80 text-sm">
            <li>
              <a href={`https://wa.me/51${whatsapp}`} target="_blank" rel="noreferrer" className="hover:text-gold-bright">
                WhatsApp: +51 {whatsapp}
              </a>
            </li>
            <li>
              <a href={`https://instagram.com/${instagram}`} target="_blank" rel="noreferrer" className="hover:text-gold-bright">
                Instagram: @{instagram}
              </a>
            </li>
            <li>
              <a href={`mailto:${correo}`} className="hover:text-gold-bright">
                {correo}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg mb-3 text-gold-bright">Velvet S.A.C.</h3>
          <p className="text-cream/60 text-sm">Trujillo, La Libertad, Perú.</p>
        </div>
      </div>
      <div className="border-t border-cream/10 py-4 text-center text-xs text-cream/40">
        © {new Date().getFullYear()} Velvet S.A.C. Todos los derechos reservados.
      </div>
    </footer>
  );
}
