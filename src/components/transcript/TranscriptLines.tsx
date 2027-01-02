import type { ReactNode } from 'react'
import { SAMPLE_LECTURE, pauseLabel } from '../../content/home'
import { cn } from '../../lib/cn'

interface TranscriptLinesProps {
  /** The searched term, marked wherever it appears; the first one is the current match */
  highlight: string
  /** Extra classes for each mark, such as the scroll story's animation */
  markClassName?: string
}

function withMarks(text: string, term: string, markClassName: string): ReactNode {
  return text.split(term).flatMap((part, index) =>
    index === 0
      ? [part]
      : [
          <mark key={index} className={cn('rounded-[3px] bg-app-mark py-0.5 whitespace-nowrap text-inherit', markClassName)}>
            {term}
          </mark>,
          part,
        ],
  )
}

/** The sample transcript as the app shows it: a timestamp beside each passage, and the skipped break. A phone has
 *  room for the first two passages. */
export function TranscriptLines({ highlight, markClassName }: TranscriptLinesProps) {
  return (
    <div className="mt-7 flex flex-col gap-5 max-compact:mt-3 max-compact:gap-3 max-compact:[&>:nth-child(n+3)]:hidden">
      {SAMPLE_LECTURE.entries.map((entry, index) =>
        entry.kind === 'pause' ? (
          <div
            key={`pause-${entry.minutes}`}
            className="my-1.5 flex items-center gap-3.5 text-sm text-app-muted before:h-px before:flex-1 before:bg-app-line after:h-px after:flex-1 after:bg-app-line"
          >
            {pauseLabel(entry.minutes)}
          </div>
        ) : (
          <div key={entry.time} className="flex gap-5 max-compact:gap-3">
            <span className="w-14 flex-none pt-1 text-sm text-app-muted tabular-nums max-compact:pt-0.5">
              {entry.time}
            </span>
            <span className="text-lg leading-[1.65] max-compact:text-base max-compact:leading-normal">
              {withMarks(entry.text, highlight, cn(index === 0 && 'outline-[2.4px] outline-app-ink', markClassName))}
            </span>
          </div>
        ),
      )}
    </div>
  )
}
