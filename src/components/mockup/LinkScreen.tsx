import { SAMPLE_LECTURE, SAMPLE_LINK } from '../../content/home'
import { AppIcon } from './AppIcon'
import { AppScreen } from './AppScreen'
import { HomeHeader, LectureList, MockButton, ScreenHint, ScreenTitle } from './parts'

export function LinkScreen() {
  return (
    <AppScreen
      label="Lectern's home page with a lecture link pasted, the message Link looks fine, and the Transcribe button"
      header={<HomeHeader />}
    >
      <ScreenTitle>Paste a lecture link</ScreenTitle>
      <div className="mt-4 flex h-14 items-center gap-2 rounded-[14px] border-[2.4px] border-app-ink pr-5 pl-4.5 text-[17px] max-compact:h-12 max-compact:text-[15px]">
        <span className="a-type min-w-0 flex-1 truncate">https://{SAMPLE_LINK}</span>
        <AppIcon name="close" size={16} className="flex-none text-app-muted max-compact:hidden" />
      </div>
      <div className="a-fade mt-3.5 flex gap-2">
        <AppIcon name="check" className="mt-0.5 flex-none" />
        Link looks fine. You will log in to your lecture site inside Lectern.
      </div>
      <div className="mt-4.5 flex gap-3">
        <span className="mt-px flex size-5 flex-none items-center justify-center rounded-[5px] bg-app-ink text-app">
          <AppIcon name="check" size={18} />
        </span>
        <div>
          <div className="font-semibold">My teacher allows downloading this recording</div>
          <ScreenHint className="max-compact:hidden">
            Teachers decide this for each recording. Lectern cannot check it.
          </ScreenHint>
        </div>
      </div>
      <div className="mt-5.5 flex items-center justify-between gap-3">
        <span className="flex items-center gap-3">
          <span className="max-compact:hidden">Spoken language</span>
          <span className="flex h-10 w-48 items-center justify-between rounded-[10px] border border-app-edge pr-3 pl-3.5 font-medium max-compact:w-30">
            {SAMPLE_LECTURE.language}
            <AppIcon name="down" size={16} />
          </span>
        </span>
        <MockButton variant="solid">Transcribe</MockButton>
      </div>
      <LectureList />
    </AppScreen>
  )
}
