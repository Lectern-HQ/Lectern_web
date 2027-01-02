import { SPEECH_MODEL } from '../../content/site'
import { AppScreen } from './AppScreen'
import { MockButton, ProgressBar, ScreenHint, ScreenTitle } from './parts'

const DOWNLOADED_PERCENT = 39

export function ModelDownloadScreen() {
  return (
    <AppScreen label={`Lectern getting ready: it downloads the speech model, ${DOWNLOADED_PERCENT} percent done`}>
      <ScreenTitle>Getting Lectern ready</ScreenTitle>
      <ProgressBar percent={DOWNLOADED_PERCENT} />
      <div className="mt-2.5 font-semibold tabular-nums">640 MB of {SPEECH_MODEL.size}, about 4 min left</div>
      <ScreenHint className="mt-2.5">
        This is the speech model. It downloads once and stays on your computer, which stays awake until it is done.
      </ScreenHint>
      <MockButton variant="outline" className="mt-4.5 self-start">
        Pause
      </MockButton>
    </AppScreen>
  )
}
