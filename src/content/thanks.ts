export const THANKS_COPY = {
  title: 'Your licence',
  subtitle: 'Thank you for buying Lectern.',
  loading: 'Fetching your licence key…',
  processing: 'Your payment is still going through. This page will show your key as soon as it clears.',
  missing: 'This page shows your licence key after you buy a plan. If you have just paid, use the link from the payment page.',
  expired:
    'This link has expired, so the page can no longer show the key. You can get it back with the email you used at checkout and your receipt number.',
  inactive: 'This plan is not active or not paid, so there is no key to show. Check it with the link below.',
  failed: 'We could not fetch your key just now. Your payment is safe; reload the page in a minute, or write to us.',
  /** How to put the key into the app, in the app's own labels; Settings had tabs up to 0.4.1 */
  steps: [
    'Press Copy key.',
    'Open Lectern, go to Settings and press Add licence key. In an older Lectern, open the Licence tab there.',
    'Paste the key and press Activate.',
  ],
  openInApp: 'Open in Lectern',
  openInAppNote: 'Lectern opens and asks you to activate this licence. It needs Lectern installed and opened once.',
  /** After a press of Open in Lectern, around the link to the download */
  notOpened: 'Lectern did not open?',
  download: 'Download Lectern',
  notOpenedAfter: ', open it once, then try again.',
  pasteInstead: 'or paste the key yourself',
  stepsTitle: 'Activate Lectern',
  saveNote: 'Keep a copy of this key somewhere safe, such as your password manager. You need it again on a new computer.',
  copy: 'Copy key',
  copied: 'Copied',
  manage: 'Manage or cancel your plan',
  lostKey: 'Lost your key?',
  orWrite: 'or write to',
} as const
