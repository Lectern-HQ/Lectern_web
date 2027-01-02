import { HERO } from '../../content/home'
import { RELEASE, freeTrialNote } from '../../content/site'
import { SECTION_IDS } from '../../routes'
import { DownloadOptions } from './DownloadOptions'
import { HeroFlow } from './HeroFlow'

export function Hero() {
  return (
    <section className="relative z-10 px-8">
      <div id={SECTION_IDS.top} className="pt-10 pb-[clamp(80px,7.5vw,112px)]">
        <h1 className="max-w-[11ch] animate-rise type-display">{HERO.title}</h1>
        <HeroFlow />
      </div>

      <div className="flex flex-wrap items-start justify-between gap-8">
        {/* In em, as ch changes with the font: three full lines that still fit beside the downloads at 1280px */}
        <p className="max-w-[22.6em] animate-rise type-lede text-balance [animation-delay:.25s]">{HERO.lede}</p>
        <div id={SECTION_IDS.download} className="flex scroll-mt-28 animate-rise flex-col gap-4 max-compact:w-full [animation-delay:.4s]">
          <span className="text-[17px] font-medium">{freeTrialNote()}</span>
          <DownloadOptions macUrl={RELEASE.downloadUrl} windowsUrl={RELEASE.windowsUrl} />
        </div>
      </div>
    </section>
  )
}
