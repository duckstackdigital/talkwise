import { MotionConfig } from 'motion/react'
import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Hero } from '@/components/sections/hero'
import { Intro } from '@/components/sections/intro'
import { Services } from '@/components/sections/services'
import { Team } from '@/components/sections/team'
import { Testimonials } from '@/components/sections/testimonials'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top">
        <SiteHeader />
        <main>
          <Hero />
          <Intro />
          <About />
          <Services />
          <Team />
          <Testimonials />
          <Contact />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  )
}
