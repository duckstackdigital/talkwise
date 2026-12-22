import { Reveal } from '@/components/reveal'
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from 'lucide-react'
import { useState } from 'react'
import { SectionHeading } from '@/components/section-heading'
import { Button } from '@/components/ui/button'
import { testimonials } from '@/content/site'
import { cn } from '@/lib/utils'

const arrow = 'size-12 cursor-pointer rounded-full border-transparent bg-white shadow-lg shadow-ink/10'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)

  const step = (by: number) => {
    setIndex((i) => (i + by + testimonials.length) % testimonials.length)
    setExpanded(false)
  }

  return (
    <section id="testimonials" className="px-5 py-20 sm:px-10 sm:py-24">
      <SectionHeading title="What parents say" />

      <Reveal delay={0.1}>
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Testimonials"
          className="mx-auto mt-12 grid max-w-site grid-cols-2 items-center gap-4 sm:grid-cols-[auto_1fr_auto]"
        >
          {/* All quotes share one cell, so the card keeps its height between slides. */}
          <div aria-live="polite" className="col-span-2 grid sm:col-span-1 sm:col-start-2 sm:row-start-1">
            {testimonials.map((t, i) => {
              const active = i === index
              const long = t.quote.length > 500
              const full = !long || (active && expanded)
              return (
                <figure
                  key={t.author}
                  className={cn(
                    'col-start-1 row-start-1 flex flex-col items-center justify-center rounded-3xl bg-white p-8 text-center transition-opacity duration-300 sm:p-12',
                    !active && 'invisible opacity-0',
                  )}
                >
                  <div role="img" aria-label={`${t.stars} out of 5 stars`} className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <StarIcon key={n} aria-hidden className={cn('size-6', n <= t.stars ? 'fill-pink text-pink' : 'text-blush')} />
                    ))}
                  </div>
                  <blockquote className={cn('mt-6 max-w-4xl leading-relaxed text-pretty', !expanded && 'text-lg sm:text-2xl')}>
                    <p>“{full ? t.quote : t.quote.slice(0, t.quote.indexOf('. ') + 1)}”</p>
                  </blockquote>
                  {long && (
                    <button
                      type="button"
                      aria-expanded={active && expanded}
                      onClick={() => setExpanded((e) => !e)}
                      className="mt-4 cursor-pointer text-sm font-bold underline decoration-pink decoration-2 underline-offset-4"
                    >
                      {full ? 'Show less' : 'Read the full story'}
                    </button>
                  )}
                  <figcaption className="mt-6 font-bold">{t.author}</figcaption>
                </figure>
              )
            })}
          </div>

          <Button variant="outline" size="icon" className={cn(arrow, 'justify-self-end sm:col-start-1 sm:row-start-1')} onClick={() => step(-1)}>
            <ChevronLeftIcon className="size-6" />
            <span className="sr-only">Previous testimonial</span>
          </Button>
          <Button variant="outline" size="icon" className={cn(arrow, 'justify-self-start sm:col-start-3 sm:row-start-1')} onClick={() => step(1)}>
            <ChevronRightIcon className="size-6" />
            <span className="sr-only">Next testimonial</span>
          </Button>
        </div>
      </Reveal>
    </section>
  )
}
