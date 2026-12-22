import { ArrowUpRightIcon, ClockIcon, MapPinIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { hours, mapsUrl, offices } from '@/content/site'

export function Offices() {
  return (
    <section id="offices" className="px-5 pb-20 sm:px-10 sm:pb-24">
      <SectionHeading title="Find us in Pretoria">
        We have two offices, in Pretoria North and Wonderboom.
      </SectionHeading>

      <Reveal>
        <ul className="mx-auto mt-12 grid max-w-site gap-5 md:grid-cols-2">
          {offices.map((office) => (
            <li key={office.id} className="flex flex-col items-start gap-5 rounded-3xl bg-white p-8 sm:p-10">
              <span className="flex size-12 items-center justify-center rounded-full bg-petal">
                <MapPinIcon className="size-6" aria-hidden />
              </span>
              <div>
                <h3 className="text-xl font-bold">{office.name}</h3>
                <address className="mt-2 leading-relaxed text-muted-foreground not-italic">
                  {office.street}
                  <br />
                  {office.suburb}
                  <br />
                  {office.city}, {office.postalCode}
                </address>
                <p className="mt-4 flex items-center gap-2 text-sm font-semibold">
                  <ClockIcon className="size-4" aria-hidden />
                  {hours.label}
                </p>
              </div>
              <a href={mapsUrl(office)} target="_blank" rel="noreferrer" className="mt-auto flex items-center gap-1 font-bold underline decoration-pink decoration-2 underline-offset-4">
                Get directions
                <ArrowUpRightIcon className="size-4" aria-hidden />
                <span className="sr-only">to the {office.name} office</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
