import {
  AudioLinesIcon, BabyIcon, BookOpenIcon, EarIcon, GraduationCapIcon, MessageCircleIcon,
  MessagesSquareIcon, MicIcon, PencilLineIcon, SpeechIcon, UsersIcon, UtensilsIcon, type LucideIcon,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { serviceCategories } from '@/content/site'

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

export function Services() {
  return (
    <section id="services" className="px-5 sm:px-10 py-20 sm:py-24">
      <SectionHeading title="How we can help">
        From first words to reading, writing and feeding.
      </SectionHeading>

      <Tabs defaultValue={serviceCategories[0].id} className="mx-auto mt-10 max-w-site items-center gap-6">
        <TabsList
          aria-label="Service categories"
          className="grid w-full grid-cols-2 gap-1 rounded-3xl bg-white p-2 shadow-lg shadow-ink/5 group-data-horizontal/tabs:h-auto md:flex md:w-fit md:rounded-full"
        >
          {serviceCategories.map((category) => (
            <TabsTrigger
              key={category.id}
              value={category.id}
              className="h-11 cursor-pointer rounded-full px-3 font-bold text-ink hover:bg-petal data-active:bg-teal data-active:hover:bg-teal md:px-6"
            >
              {category.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {serviceCategories.map((category) => (
          <TabsContent key={category.id} value={category.id} keepMounted className="w-full">
            <ul className="divide-y rounded-3xl bg-white px-6 sm:px-8">
              {category.services.map((service) => {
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
          </TabsContent>
        ))}
      </Tabs>
    </section>
  )
}
