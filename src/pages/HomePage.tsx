import { FaqSection } from '../components/home/FaqSection'
import { Hero } from '../components/home/Hero'
import { PricingSection } from '../components/home/PricingSection'
import { HomeFooter } from '../components/home/HomeFooter'
import { YoursSection } from '../components/home/YoursSection'
import { SiteHeader } from '../components/layout/SiteHeader'
import { ScrollStory } from '../components/story/ScrollStory'
import { DOWNLOAD, HOME_NAV } from '../content/home'
import { RELEASE } from '../content/site'
import { usePageTitle } from '../hooks/usePageTitle'
import { SECTION_IDS, anchor } from '../routes'

export function HomePage() {
  usePageTitle('download')

  return (
    <>
      <div className="sticky top-0 z-20 bg-glass px-8 backdrop-blur-[10px] max-compact:px-4">
        <SiteHeader
          homeHref={anchor(SECTION_IDS.top)}
          links={HOME_NAV}
          downloadHref={RELEASE.downloadUrl && anchor(SECTION_IDS.download)}
          downloadLabel={DOWNLOAD.header}
          compactOnNarrow
        />
      </div>
      {/* The margin keeps the title clear of the sticky header after Skip to content */}
      <main id={SECTION_IDS.main} className="scroll-mt-28">
        <Hero />
        <ScrollStory />
        <PricingSection />
        <YoursSection />
        <FaqSection />
      </main>
      <HomeFooter />
    </>
  )
}
