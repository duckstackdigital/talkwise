import { Reveal } from '@/components/reveal'
import { ArrowRightIcon, XIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/section-heading'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { team } from '@/content/site'
import { cn } from '@/lib/utils'

// Pastels from the brand palette, behind the cut-out portraits.
const backdrops = { teal: 'bg-teal', blush: 'bg-blush', pink: 'bg-pink/65', mint: 'bg-teal/45' }

function Focus({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full bg-petal px-3 py-1 text-sm font-semibold">{item}</li>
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
            <li key={member.name} className="flex w-full max-w-sm sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)] lg:max-w-none">
              {member.bio ? (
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
  
                  <DialogContent showCloseButton={false} className="max-h-[calc(100svh-2rem)] gap-0 overflow-y-auto rounded-[2rem] p-0 sm:max-w-[min(68rem,calc(100%-3rem))] md:min-h-[min(38rem,calc(100svh-2rem))] md:grid-cols-[1fr_1.25fr]">
                    <DialogClose render={<Button variant="ghost" size="icon" className="absolute top-4 right-4 z-10 size-11 rounded-full bg-white" />}>
                      <XIcon className="size-6" />
                      <span className="sr-only">Close</span>
                    </DialogClose>
                    <div className={cn('flex items-end md:h-full', backdrops[member.backdrop])}>
                      <img src={member.photo} alt={member.name} className="mx-auto aspect-square w-full max-w-80 object-cover object-bottom md:aspect-3/4 md:max-w-none" />
                    </div>
                    <div className="self-center p-6 sm:p-10 lg:p-12">
                      <DialogTitle className="pr-10 text-3xl font-extrabold lg:text-4xl">{member.name}</DialogTitle>
                      <p className="mt-2 mb-5 text-base text-muted-foreground lg:text-lg">{member.role}</p>
                      <Focus items={member.focus ?? []} />
                      <DialogDescription className="mt-6 text-base leading-relaxed text-foreground lg:text-lg">{member.bio}</DialogDescription>
                    </div>
                  </DialogContent>
                </Dialog>
            ) : (
              <div className="flex w-full flex-col overflow-hidden rounded-3xl bg-white">
                <span className={cn('block', backdrops[member.backdrop])}>
                  <img src={member.photo} alt={member.name} loading="lazy" className="aspect-square w-full object-cover object-bottom" />
                </span>
                <span className="flex grow flex-col gap-3 p-6">
                  <span className="text-xl font-bold">{member.name}</span>
                  <span className="text-sm text-muted-foreground">{member.role}</span>
                  <span className="mt-auto pt-2 text-sm text-muted-foreground italic">Bio coming soon</span>
                </span>
              </div>
            )}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
