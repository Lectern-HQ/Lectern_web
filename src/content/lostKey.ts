/** Every line of the lost key page, and the link to it */
export const LOST_KEY_COPY = {
  title: 'Lost your key?',
  subtitle: 'Get your licence key back with the details of your purchase.',
  emailLabel: 'Email used at checkout',
  receiptLabel: 'Receipt number',
  receiptHint: 'It is in the receipt email from Stripe, after "Receipt #", for example 1234-5678. Use your first or your latest receipt; the ones in between cannot be matched.',
  submit: 'Get my key',
  sending: 'Looking for your purchase…',
  notFound: 'We could not find a purchase with these details. Check the email and the receipt number, or write to',
  inactive: 'We found your purchase, but its plan is not active or not paid, so there is no key to show. Check it with the link below, or write to',
  processing: 'Your payment is still going through. Try again once it has cleared, or write to',
  tooManyTries: 'That was too many tries in a short time. Wait a minute and try again, or write to',
  failed: 'We could not reach the licence service just now. Try again in a minute, or write to',
  /** Before the link to Your Macs, for a buyer who has the key */
  yourMacs: 'Have your key, and want to free a computer you no longer have? Go to',
  /** The link from the thank-you page, the FAQ and the footers */
  link: 'Get your key back',
} as const
