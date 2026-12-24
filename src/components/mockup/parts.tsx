import type { ReactNode } from 'react'
import { SAMPLE_LECTURES } from '../../content/home'
import { cn } from '../../lib/cn'
import { AppIcon } from './AppIcon'

/** Drawn controls for the app mockups, in the app's sizes. They are pictures, not working buttons. */

const BUTTON_VARIANTS = {
  solid: 'h-12 rounded-[10px] border border-app-ink bg-app-ink px-7 text-base font-semibold text-app',
  outline: 'h-10 rounded-[10px] border border-app-edge px-4 font-semibold',
  quiet: 'h-10 border border-transparent px-3 font-medium',
} as const

interface MockButtonProps {
  variant: keyof typeof BUTTON_VARIANTS
  children: ReactNode
  className?: string
}

export function MockButton({ variant, children, className }: MockButtonProps) {
  return (
    <span
      className={cn(
        'inline-flex flex-none items-center justify-center gap-2 whitespace-nowrap',
        BUTTON_VARIANTS[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}

interface ScreenTextProps {
  children: ReactNode
  className?: string
}

export function ScreenTitle({ children }: { children: ReactNode }) {
  return (
    <div className="text-[28px] leading-[1.3] font-bold tracking-[-0.015em] max-compact:text-xl">{children}</div>
  )
}

/** The thin bar under the title of a page at work: the app fills it with yellow as far as the work is. */
export function ProgressBar({ percent }: { percent: number }) {
  return (
    <div className="mt-3 h-1.5 rounded-[3px] bg-app-line">
      <div
        className="a-grow h-full origin-left rounded-[3px] border border-app-edge bg-app-mark"
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}

export function ScreenHint({ children, className }: ScreenTextProps) {
  return <div className={cn('text-app-muted', className)}>{children}</div>
}

/** The home page's header, left out on a phone */
export function HomeHeader() {
  return (
    <div className="flex h-16 items-center justify-end px-5 max-compact:h-3 max-compact:*:hidden">
      <MockButton variant="quiet" className="text-app-muted">
        <AppIcon name="settings" />
        Settings
      </MockButton>
    </div>
  )
}

/** The lectures under the link on the home page, left out where the picture has little height */
export function LectureList() {
  return (
    <div className="mt-9 max-compact:hidden [@media(max-height:690px)]:hidden">
      <div className="mb-1 flex min-h-9 items-center justify-between font-bold">
        Your lectures
        <AppIcon name="search" className="mr-0.5 text-app-muted" />
      </div>
      {SAMPLE_LECTURES.map(({ title, duration, date }) => (
        <div key={title} className="flex h-13 items-center gap-4 text-sm text-app-muted tabular-nums">
          <span className="min-w-0 flex-1 truncate text-[15px] font-medium text-app-ink">{title}</span>
          <span>{duration}</span>
          <span className="w-12 text-right">{date}</span>
          <AppIcon name="more" className="mr-0.5 ml-2" />
        </div>
      ))}
    </div>
  )
}
