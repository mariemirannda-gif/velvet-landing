interface Props {
  size?: number;
  spin?: boolean;
  label?: string;
  className?: string;
}

/**
 * El sello dorado: el isotipo circular de Velvet convertido en gramática visual.
 * Se reutiliza en dos sentidos relacionados — ambos significan "esto es auténtico/oficial":
 *  1) como marca de la página (header, divisores de sección)
 *  2) como etiqueta obligatoria sobre los renders de IA ("imagen referencial", REQ-LAY-05)
 */
export function GoldSeal({ size = 56, spin = false, label, className = '' }: Props) {
  return (
    <span
      className={`gold-seal ${spin ? 'seal-spin-slow' : ''} ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={label ?? 'Sello Velvet'}
    >
      <svg viewBox="0 0 100 100" width={size * 0.62} height={size * 0.62} fill="none">
        <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="36" stroke="currentColor" strokeWidth="1" />
        <path d="M50 30 C58 42, 58 58, 50 70 C42 58, 42 42, 50 30 Z" fill="currentColor" opacity="0.85" />
        <circle cx="50" cy="50" r="4" fill="currentColor" />
      </svg>
    </span>
  );
}
