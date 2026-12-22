import { Reveal } from '@/components/reveal'
import { ArrowRightIcon } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { team } from '@/content/site'
import { cn } from '@/lib/utils'

// Pastels from the brand palette, behind the cut-out portraits.
const backdrops = { teal: 'bg-teal', blush: 'bg-blush', pink: 'bg-pink/65' }

function Focus({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full bg-petal px-3 py-1 text-xs font-semibold">{item}</li>
      ))}
    </ul>
  )
}

export function Team() {
  return (
    <section id="team" className="mx-2.5 rounded-[2rem] bg-petal/60 px-3 pt-20 pb-3 max-sm:rounded-b-[calc(var(--radius-3xl)+0.75rem)] sm:px-7.5 sm:py-24">
      <SectionHeading title="Meet the therapists">
        Each of us brings our own expertise and passion.
      </SectionHeading>
      <Reveal>
        <ul className="mx-auto mt-12 flex max-w-site flex-wrap justify-center gap-5">
          {team.map((member) => (
            <li key={member.name} className="flex w-full max-w-sm sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)] lg:max-w-none">
              <Dialog>
                <DialogTrigger className="group flex w-full cursor-pointer flex-col overflow-hidden rounded-3xl bg-white text-left outline-none transition-shadow hover:shadow-xl hover:shadow-ink/10 focus-visible:ring-3 focus-visible:ring-ring">
                  <span className={cn('block overflow-hidden', backdrops[member.backdrop])}>
                    <img src={member.photo} alt="" loading="lazy" className="aspect-square w-full origin-bottom object-cover object-bottom transition-transform duration-500 motion-safe:group-hover:scale-105" />
                  </span>
                  <span className="flex grow flex-col gap-3 p-6">
                    <span className="text-xl font-bold">{member.name}</span>
                    <span className="text-sm text-muted-foreground">{member.role}</span>
                    <span className="mt-auto flex items-center gap-2 pt-2 text-sm font-bold">
                      Meet {member.name.split(' ')[0]}
                      <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </span>
                </DialogTrigger>

                <DialogContent className="max-h-[calc(100svh-2rem)] gap-0 overflow-y-auto rounded-3xl p-0 sm:max-w-3xl md:grid-cols-[2fr_3fr]">
                  <div className={cn('flex items-end md:h-full', backdrops[member.backdrop])}>
                    <img src={member.photo} alt={member.name} className="mx-auto aspect-square w-full max-w-72 object-cover object-bottom md:aspect-3/4 md:max-w-none" />
                  </div>
                  <div className="p-6 sm:p-8">
                    <DialogTitle className="text-2xl font-extrabold">{member.name}</DialogTitle>
                    <p className="mt-1 mb-4 text-sm text-muted-foreground">{member.role}</p>
                    <Focus items={member.focus} />
                    <DialogDescription className="mt-5 text-sm leading-relaxed text-foreground">{member.bio}</DialogDescription>
                  </div>
                </DialogContent>
              </Dialog>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
