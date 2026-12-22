import { SAMPLE_LECTURE, SAMPLE_SEARCH } from '../../content/home'
import { TranscriptLines } from '../transcript/TranscriptLines'
import { AppIcon } from './AppIcon'
import { AppScreen } from './AppScreen'
import { MockButton, ScreenHint, ScreenTitle } from './parts'

/** The transcript's header with the search open; narrower pictures leave out what does not fit */
function SearchHeader() {
  return (
    <div className="flex h-16 items-center gap-2 px-5 max-compact:h-14">
      <MockButton variant="quiet" className="mr-auto pl-1.5 max-compact:hidden">
        <AppIcon name="back" />
        Lectures
      </MockButton>
      <span className="flex h-10 items-center gap-2 rounded-[10px] border-2 border-app-ink px-3 whitespace-nowrap max-compact:flex-1">
        <AppIcon name="search" />
        <span className="a-type flex-1">{SAMPLE_SEARCH.term}</span>
        <span className="a-fade ml-4 text-sm text-app-muted">{SAMPLE_SEARCH.position}</span>
        <span className="ml-1 flex gap-4 text-app-muted max-xl:hidden">
          <AppIcon name="up" />
          <AppIcon name="down" />
          <AppIcon name="close" />
        </span>
      </span>
      <MockButton variant="outline" className="max-lg:hidden">
        Copy all
      </MockButton>
      <MockButton variant="outline" className="max-compact:hidden">
        Save a copy
        <AppIcon name="down" size={16} />
      </MockButton>
    </div>
  )
}

export function TranscriptScreen() {
  const { title, language, date, duration } = SAMPLE_LECTURE
  return (
    <AppScreen
      label={`A transcript in Lectern, searched for ${SAMPLE_SEARCH.term}: match ${SAMPLE_SEARCH.position}, each marked in yellow, with the time beside every passage`}
      header={<SearchHeader />}
    >
      <ScreenTitle>{title}</ScreenTitle>
      <ScreenHint className="mt-1.5 max-compact:hidden">
        {language}, {date}, {duration}. <u className="text-app-ink">Show in Finder</u>
      </ScreenHint>
      <TranscriptLines highlight={SAMPLE_SEARCH.term} markClassName="a-hit" />
    </AppScreen>
  )
}
