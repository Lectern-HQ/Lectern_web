import { StrokeIcon } from '../ui/icons'

/** The app's own icons, as paths in a 24 by 24 box */
const PATHS = {
  settings:
    'M4 7h9M19 7h1M4 17h1M11 17h9M13.4 7a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0M5.4 17a2.6 2.6 0 1 0 5.2 0a2.6 2.6 0 1 0-5.2 0',
  search: 'M4.5 11a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0-13 0M16 16l4 4',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  close: 'M6 6l12 12M18 6L6 18',
  back: 'M15 5l-7 7 7 7',
  down: 'M7 10l5 5 5-5',
  up: 'M7 14l5-5 5 5',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
} as const

interface AppIconProps {
  name: keyof typeof PATHS
  size?: number
  className?: string
}

export function AppIcon({ name, size = 18, className }: AppIconProps) {
  return (
    // The dots of "more" are drawn as round line ends, so they need a thicker line
    <StrokeIcon size={size} strokeWidth={name === 'more' ? 2.6 : 1.8} className={className}>
      <path d={PATHS[name]} />
    </StrokeIcon>
  )
}
