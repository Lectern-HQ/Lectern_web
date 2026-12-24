import type { ReactNode } from 'react'
import { LostKeyLink } from '../components/lostKey/LostKeyLink'
import { TextLink } from '../components/ui/TextLink'
import { YourMacsLink } from '../components/yourMacs/YourMacsLink'
import { ROUTES } from '../routes'
import { UNSIGNED_WINDOWS } from './home'
import { LANGUAGES, PRICING, RELEASE, SITE, SPEECH_MODEL, formatList, formatPrice } from './site'

export interface FaqEntry {
  question: string
  answer: ReactNode
}

/** How to check a downloaded DMG against `dmgSha256`, the hash the hero shows under Download for Mac */
export function checkDownloadEntry(dmgSha256: string): FaqEntry {
  return {
    question: 'How can I check the Mac download?',
    answer: (
      <>
        Open Terminal, type <code className="font-mono text-[0.85em]">shasum -a 256 </code> with a space after it, drag
        the downloaded file onto the window and press Return. It should print the SHA-256 shown at the top of this
        page, under Download for Mac: <code className="font-mono text-[0.85em] break-all">{dmgSha256}</code>. If it prints
        anything else, delete the file and write to{' '}
        <TextLink inline href={`mailto:${SITE.supportEmail}`}>
          {SITE.supportEmail}
        </TextLink>
        .
      </>
    ),
  }
}

export const FAQ: readonly FaqEntry[] = [
  {
    question: 'What does it cost?',
    answer: `Your first ${PRICING.freeLectures} lectures are free. After that you choose a plan: ${formatPrice(PRICING.monthly)} a month, ${formatPrice(PRICING.semester)} every 6 months or ${formatPrice(PRICING.yearly)} a year. Your transcripts stay yours either way.`,
  },
  {
    question: 'How long does it take?',
    answer:
      'About 4 to 6 minutes for a lecture of 1h45 on a Mac with Apple Silicon, once the speech model is installed. Intel Macs, and PCs that transcribe on the processor, take longer. Lectern skips the silence and the break first, then writes the rest down.',
  },
  {
    question: 'Is it allowed?',
    answer:
      'Lectern only works with recordings your university lets you download. Before each download you confirm that your teacher allows it. Nothing starts without that.',
  },
  {
    question: 'How does it get my lecture?',
    answer:
      "You paste its link. The first time, you log in to the lecture's site in a window inside Lectern, on the site's own login page. Lectern keeps that login on your computer for the next lectures, until you sign out in Settings or the site ends it. If the window does not work for your site, Lectern can use your browser's login instead: that is a choice in Settings, off by default.",
  },
  {
    question: 'Which languages can it transcribe?',
    answer: `${formatList(LANGUAGES)}.`,
  },
  {
    question: 'Which computers does it run on?',
    answer: `Macs with macOS ${RELEASE.minMacOS} or later, with Apple Silicon or Intel; Intel Macs transcribe more slowly, on the processor. PCs with ${RELEASE.windows} and an Intel or AMD processor with AVX2, which most PCs from 2015 onward have. PCs with an ARM processor, such as Snapdragon laptops, are not supported.`,
  },
  { question: UNSIGNED_WINDOWS.question, answer: UNSIGNED_WINDOWS.answer },
  // Only while downloads are open, as there is no file to check before
  ...(RELEASE.downloadSha256 === null ? [] : [checkDownloadEntry(RELEASE.downloadSha256)]),
  {
    question: 'How big is the speech model?',
    answer: `About ${SPEECH_MODEL.size}. Lectern downloads it one time, the first time you use the app, and keeps it on your computer. You need ${SPEECH_MODEL.freeSpace} of free space to install it.`,
  },
  {
    question: 'I lost my licence key. Can I get it back?',
    answer: (
      <>
        Yes. Have the email you used at checkout and the receipt number from Stripe's receipt email ready:{' '}
        <LostKeyLink inline />.
      </>
    ),
  },
  {
    question: 'How do I move my key to another computer?',
    answer: (
      <>
        Your key works on up to {PRICING.macsPerLicence} computers, Mac or Windows. Remove it in Lectern's Settings on a
        computer you no longer use, and enter it on the new one. If you no longer have that computer, paste your key on{' '}
        <YourMacsLink inline /> to free it, up to {PRICING.remoteFreesPerYear} times a year.
      </>
    ),
  },
  {
    question: 'Does anything leave my computer?',
    answer: (
      <>
        Your lectures and transcripts stay on your computer, and your login goes only to the lecture's own site.
        Lectern goes online only for you to log in there and to download the recording, to download the speech model
        once, to check for updates without sending anything that identifies you, and for your licence: when you enter
        or remove your key, when you look at the list of your computers, and to renew your plan. The details are in the{' '}
        <TextLink inline href={ROUTES.privacy}>
          privacy policy
        </TextLink>
        .
      </>
    ),
  },
]
