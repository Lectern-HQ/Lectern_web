import { PRICING } from './site'

/** "1 more computer" or "2 more computers" */
function moreMacs(count: number): string {
  return count === 1 ? '1 more computer' : `${count} more computers`
}

/** Every line of the Your Macs page, and the link to it */
export const YOUR_MACS_COPY = {
  title: 'Your computers',
  subtitle: 'See the computers your licence key is active on, and free one you no longer have.',
  keyLabel: 'Licence key',
  keyHint: 'Paste the key from your thank-you page or from Lectern, Settings, Licence. It is only used to find your computers, and it is not kept.',
  submit: 'Show my computers',
  loading: 'Looking for your computers…',
  activated: (date: string) => `Activated ${date}`,
  free: 'Free',
  confirm: 'Free this computer?',
  confirmFree: 'Yes, free it',
  cancel: 'Cancel',
  freeing: 'Freeing…',
  none: 'Your key is not active on any computer. Enter it in Lectern to activate it.',
  freesLeft: (count: number) =>
    `You can free ${moreMacs(count)} from here this year (${PRICING.remoteFreesPerYear} a year). Removing the key in Lectern, Settings, Licence frees a computer without counting.`,
  noFreesLeft: (date: string) =>
    `You have freed ${PRICING.remoteFreesPerYear} computers from here this year; the next one is possible on ${date}. Until then, remove the key in Lectern on that computer, or write to`,
  stillWorks:
    'Freeing makes room for another computer. A freed computer that is still in use keeps working offline until the key is removed on it.',
  invalid: 'We could not read this key. Check that you pasted all of it, or write to',
  revoked: 'This key is no longer valid. If you think this is a mistake, write to',
  failed: 'We could not reach the licence service just now. Try again in a minute, or write to',
  /** The link from the lost key page, the FAQ, the terms and the footers */
  link: 'Your computers',
} as const
