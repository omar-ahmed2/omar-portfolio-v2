import { Icon } from './Icon'
import { HAS_3D } from '../data/stack3d'

interface Props {
  icon: string
  label: string
  size?: 'sm' | 'md' | 'lg'
}

/** Official technology glyph only. The name appears on hover/focus, never in the row. */
export function TechChip({ icon, label, size = 'md' }: Props) {
  return (
    <span className={size === 'sm' ? 'tchip tchip-sm' : size === 'lg' ? 'tchip tchip-lg' : 'tchip'} tabIndex={0} role="img" aria-label={label} data-label={label}>
      {HAS_3D.has(icon) ? (
        <img src={`/assets/3d/${icon}.webp`} alt="" width={96} height={96} loading="lazy" decoding="async" />
      ) : (
        <Icon name={icon} />
      )}
    </span>
  )
}
