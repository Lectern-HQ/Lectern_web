import { SAMPLE_LECTURE, SAMPLE_LINK } from '../../content/home'
import { AppScreen } from './AppScreen'
import { FilledTitle, HomeHeader, LectureList, MockButton, ScreenHint } from './parts'

const TRANSCRIBED_PERCENT = 62

export function ProgressScreen() {
  return (
    <AppScreen
      label={`Lectern's home page while it transcribes: the lecture's title filled with yellow to ${TRANSCRIBED_PERCENT} percent, and about 2 min left`}
      header={<HomeHeader />}
    >
      <ScreenHint className="text-sm">{SAMPLE_LINK}</ScreenHint>
      <div className="mt-2.5">
        <FilledTitle percent={TRANSCRIBED_PERCENT}>{SAMPLE_LECTURE.title}</FilledTitle>
      </div>
      <div className="mt-2.5 font-semibold tabular-nums">{TRANSCRIBED_PERCENT}%, about 2 min left</div>
      <ScreenHint className="mt-2.5">Transcribing. Your computer stays awake, and you can keep using it.</ScreenHint>
      <MockButton variant="outline" className="mt-4.5 self-start">
        Stop
      </MockButton>
      <div className="mt-7 flex h-12 items-center rounded-xl border border-app-edge px-3.5 text-app-muted max-compact:hidden">
        Paste another lecture link
      </div>
      <LectureList />
    </AppScreen>
  )
}
