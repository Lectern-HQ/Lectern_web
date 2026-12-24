import { LOST_KEY_COPY } from '../../content/lostKey'
import type { LostKeyState } from '../../lib/licence'
import { Loading, ManageLink, Problem, ReadyKey } from '../thanks/parts'

/** What the page shows for each step of the search */
function Status({ state }: { state: LostKeyState }) {
  switch (state.status) {
    case 'idle':
      return null
    case 'sending':
      return <Loading text={LOST_KEY_COPY.sending} />
    case 'ready':
      return <ReadyKey licence={state} />
    case 'inactive':
      return (
        <>
          <Problem text={LOST_KEY_COPY.inactive} />
          <ManageLink />
        </>
      )
    case 'notFound':
    case 'processing':
    case 'tooManyTries':
    case 'failed':
      return <Problem text={LOST_KEY_COPY[state.status]} />
  }
}

/** Under the form: the key with Copy once found, or one message; when nothing matches it never says which detail was wrong */
export function LostKeyResult({ state }: { state: LostKeyState }) {
  return (
    <div aria-live="polite" className="mt-10 flex max-w-[66ch] flex-col gap-5">
      <Status state={state} />
    </div>
  )
}
