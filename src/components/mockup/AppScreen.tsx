import type { ReactNode } from 'react'
import { SITE } from '../../content/site'
import { cn } from '../../lib/cn'

const TRAFFIC_LIGHTS = ['bg-[#FF5F57]', 'bg-[#FEBC2E]', 'bg-[#28C840]'] as const

interface AppScreenProps {
  /** Describes the whole screen for screen readers; the mockup itself is one image. */
  label: string
  /** The page's header; the first run has none, and its content is centred */
  header?: ReactNode
  /** The transcript's page, which the app sets wider and lower than the others */
  reading?: boolean
  children: ReactNode
}

/**
 * A drawn Lectern window: macOS title bar, the page's header, and its content. Everything inside has the app's own
 * sizes; the zoom fits a window of about 700 px, near the app's smallest, into the 600 px of the picture. On a phone
 * there is no zoom, and the screens leave parts out instead. The app's 2 px edges are 2.4 px here, or the zoom
 * would round them down to 1 px.
 */
export function AppScreen({ label, header, reading = false, children }: AppScreenProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative w-full max-w-[600px] overflow-hidden rounded-[10px] border border-frame bg-app text-left shadow-[0_22px_44px_-28px_rgba(18,22,24,.5)]"
    >
      <div className="font-app antialiased text-[15px] leading-normal text-app-ink [zoom:.85] max-compact:[zoom:1]">
        <div className="relative flex h-9 items-center border-b border-app-line px-3.5">
          <div className="flex gap-2">
            {TRAFFIC_LIGHTS.map((color) => (
              <i key={color} className={cn('block size-3 rounded-full', color)} />
            ))}
          </div>
          <div className="absolute inset-x-0 text-center text-[13px] font-semibold text-app-muted">{SITE.name}</div>
        </div>
        {header}
        <div
          className={cn(
            'flex flex-col px-6',
            header
              ? cn('mx-auto w-full pb-7 max-compact:pt-2 max-compact:pb-4', reading ? 'max-w-[728px] pt-4' : 'max-w-[688px] pt-2')
              : 'mx-auto min-h-[380px] max-w-[508px] justify-center py-8 max-compact:min-h-0',
          )}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
