import { Reveal } from '@/components/reveal'
import { ArrowRightIcon } from 'lucide-react'
import heroKids from '@/assets/hero-kids-talking.webp'
import { buttonVariants } from '@/components/ui/button'
import { site } from '@/content/site'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section className="relative mx-2.5 mt-21 mb-2.5 flex flex-col overflow-hidden rounded-3xl bg-linear-to-b from-[#fde2e2] to-petal lg:min-h-[calc(100svh-5.25rem-10px)]">
      <Reveal>
        <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pt-12 text-center">
          <p className="text-[0.6875rem] font-bold tracking-[0.12em] uppercase sm:text-xs sm:tracking-[0.2em]">Speech &amp; language therapy since {site.established}</p>
          <h1 className="mt-5 text-[2rem] leading-[1.08] font-extrabold tracking-tight text-balance sm:text-6xl">
            Developing communication and learning for life
          </h1>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#contact" className={cn(buttonVariants(), 'h-12 gap-2 rounded-full px-5 text-sm font-bold sm:px-7')}>
              Get in touch <ArrowRightIcon className="size-4" />
            </a>
            <a href="#services" className={cn(buttonVariants({ variant: 'outline' }), 'h-12 rounded-full border-transparent bg-white px-5 text-sm font-bold sm:px-7')}>
              Our services
            </a>
          </div>
        </div>
      </Reveal>

      {/* The children sit on the bottom edge. On desktop their size follows the
          height left under the buttons, so the whole hero fits on one screen. */}
      <img
        src={heroKids}
        alt="Two children talking to each other through a tin can telephone"
        width={1669}
        height={754}
        fetchPriority="high"
        className="mx-auto mt-auto block h-auto w-full max-w-6xl pt-8 lg:w-[min(92%,72rem,max(40rem,calc((100svh-27rem)*2.2)))]"
      />
    </section>
  )
}
