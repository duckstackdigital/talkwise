import { Reveal } from '@/components/reveal'
import { ArrowRightIcon } from 'lucide-react'
import cardAbout from '@/assets/card-about.webp'
import cardContact from '@/assets/card-contact.webp'
import cardServices from '@/assets/card-services.webp'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'
import './puzzle.css'

const cards = [
  { label: 'Start here', title: 'Who we are & what we do', image: cardAbout, href: '#about', color: '[--piece:var(--teal)]' },
  { label: 'Our services', title: 'How we help your child grow', image: cardServices, href: '#services', color: '[--piece:var(--blush)]' },
  { label: 'Contact us', title: 'Drop us your message', image: cardContact, href: '#contact', color: '[--piece:var(--pink)]' },
]

export function Intro() {
  return (
    <section className="px-5 py-20 sm:px-10 sm:py-24">
      <SectionHeading title="Welcome to TalkWise">
        A team of passionate speech therapists, making a difference one small step at a time.
      </SectionHeading>
      <Reveal delay={0.1}>
        <ul className="puzzle mx-auto mt-12 mb-12 max-w-site lg:mt-32">
          {cards.map((card, i) => (
            <li key={card.href} className={cn('piece', `piece-${i + 1}`, card.color)}>
              <span aria-hidden className="piece-shape" />
              <span aria-hidden className="knob knob-main" />
              <span aria-hidden className="knob knob-extra" />
              <div className="absolute inset-0 z-20 flex flex-col items-center overflow-hidden rounded-lg pt-[calc(var(--r)+1rem)] text-center">
                <p className="text-xs font-bold tracking-widest uppercase">{card.label}</p>
                <h3 className="mt-2 max-w-52 px-4 text-lg leading-snug font-extrabold text-balance xl:text-xl">{card.title}</h3>
                <div className="relative mt-3 min-h-0 w-full grow">
                  <img src={card.image} alt="" loading="lazy" className="absolute inset-0 size-full object-contain object-bottom" />
                </div>
                {/* The link covers the whole piece; the arrow only shows where it goes. */}
                <a href={card.href} className="absolute inset-0 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ink focus-visible:ring-inset">
                  <span aria-hidden className="absolute right-3 bottom-3 flex size-12 items-center justify-center rounded-full bg-white shadow-lg shadow-ink/15">
                    <ArrowRightIcon className="size-5" />
                  </span>
                  <span className="sr-only">{card.title}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
