import { Reveal } from '@/components/reveal'
import reading from '@/assets/about-reading.webp'
import { about, site } from '@/content/site'

export function About() {
  return (
    <section id="about" className="bg-white px-5 py-16 sm:px-10 sm:py-20">
      <Reveal>
        <div className="mx-auto grid max-w-site items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl">
              Empowering parents, helping children find their voice
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">{about}</p>
            <dl className="mt-8 flex gap-8 sm:gap-10">
              <div>
                <dt className="text-sm text-muted-foreground">Established</dt>
                <dd className="text-2xl font-extrabold whitespace-nowrap sm:text-3xl">{site.established}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Our approach</dt>
                <dd className="text-2xl font-extrabold whitespace-nowrap sm:text-3xl">Parent-centred</dd>
              </div>
            </dl>
          </div>
          <div className="relative mx-auto flex aspect-square w-full max-w-xl items-center justify-center">
            <span aria-hidden className="absolute inset-[4%] rounded-full bg-petal" />
            <img
              src={reading}
              alt="A dad reading a picture book with his daughter, who points at an animal and says its name"
              loading="lazy"
              className="relative w-[84%]"
            />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
