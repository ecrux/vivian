import Elias from '@/components/ui/elias-author-hero'
import { About } from '@/components/sections/about'
import { Commitments } from '@/components/sections/commitments'
import { Faq } from '@/components/sections/faq'
import { Footer } from '@/components/sections/footer'
import { Join } from '@/components/sections/join'
import { Marquee } from '@/components/sections/marquee'
import { Proposals } from '@/components/sections/proposals'
import { HERO } from '@/data/hero'

// ?capture=1 renders the hero settled (no splash, no entrance), for screenshots and previews
const capture = typeof window !== 'undefined' && /[?&]capture=1/.test(window.location.search)

export default function App() {
  return (
    <>
      <Elias {...HERO} reducedMotion={capture ? true : undefined} />
      <Marquee />
      <About />
      <Proposals />
      <Commitments />
      <Faq />
      <Join />
      <Footer />
    </>
  )
}
