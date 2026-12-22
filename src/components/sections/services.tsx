import { Reveal } from '@/components/reveal'
import {
  AudioLinesIcon, BabyIcon, BookOpenIcon, ChevronDownIcon, EarIcon, GraduationCapIcon, MessageCircleIcon,
  MessagesSquareIcon, MicIcon, PencilLineIcon, SpeechIcon, UsersIcon, UtensilsIcon, type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { serviceCategories } from '@/content/site'
import { cn } from '@/lib/utils'

const icons: Record<string, LucideIcon> = {
  'Articulation/Speech sound production': SpeechIcon,
  Stuttering: AudioLinesIcon,
  'Voice problems': MicIcon,
  'Receptive Language': MessageCircleIcon,
  'Expressive Language': MessagesSquareIcon,
  'Academic language': GraduationCapIcon,
  Pragmatics: UsersIcon,
  'Auditory Processing': EarIcon,
  'Reading abilities': BookOpenIcon,
  'Spelling abilities': PencilLineIcon,
  'Early Communication Development': BabyIcon,
  'Swallowing and feeding disorders': UtensilsIcon,
}

type Services = (typeof serviceCategories)[number]['services']

function ServiceList({ services, className }: { services: Services; className?: string }) {
  return (
    <ul className={cn('divide-y', className)}>
      {services.map((service) => {
        const Icon = icons[service.title]
        return (
          <li key={service.title} className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 py-6 md:grid-cols-[auto_1fr_2fr] md:gap-x-6">
            <span className="flex size-11 items-center justify-center rounded-full bg-petal">
              <Icon className="size-5" aria-hidden />
            </span>
            <h3 className="text-lg leading-snug font-bold">{service.title}</h3>
            <p className="col-span-2 text-sm leading-relaxed text-muted-foreground md:col-span-1">{service.description}</p>
          </li>
        )
      })}
    </ul>
  )
}

// Closing the panel above can push the one just opened off the top of the screen.
function keepInView(summary: HTMLElement) {
  requestAnimationFrame(() => {
    const panel = summary.parentElement
    if (panel && panel.getBoundingClientRect().top < 96) panel.scrollIntoView({ block: 'start' })
  })
}

export function Services() {
  return (
    <section id="services" className="px-5 sm:px-10 py-20 sm:py-24">
      <SectionHeading title="How we can help">
        From first words to reading, writing and feeding.
      </SectionHeading>

      {/* Phones: an accordion keeps every category visible. A shared name means one is open at a time. */}
      <Reveal delay={0.1}>
        <div className="mt-10 flex flex-col gap-3 md:hidden">
          {serviceCategories.map((category) => (
            <details key={category.id} name="services" className="group scroll-mt-24 overflow-hidden rounded-3xl bg-white">
              <summary
                onClick={(e) => keepInView(e.currentTarget)}
                className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 px-6 font-bold group-open:bg-teal [&::-webkit-details-marker]:hidden"
              >
                {category.label}
                <ChevronDownIcon className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <ServiceList services={category.services} className="px-6" />
            </details>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <Tabs defaultValue={serviceCategories[0].id} className="mx-auto mt-10 max-w-site items-center gap-6 max-md:hidden">
          <TabsList
            aria-label="Service categories"
            className="w-fit gap-1 rounded-full bg-white p-2 shadow-lg shadow-ink/5 group-data-horizontal/tabs:h-auto"
          >
            {serviceCategories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="h-11 cursor-pointer rounded-full px-6 font-bold text-ink hover:bg-petal data-active:bg-teal data-active:hover:bg-teal"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {serviceCategories.map((category) => (
            <TabsContent key={category.id} value={category.id} keepMounted className="w-full">
              <ServiceList services={category.services} className="rounded-3xl bg-white px-6 sm:px-8" />
            </TabsContent>
          ))}
        </Tabs>
      </Reveal>
    </section>
  )
}
