import { Reveal } from '@/components/reveal'
import { siWhatsapp } from 'simple-icons'
import dog from '@/assets/card-contact.webp'
import { buttonVariants } from '@/components/ui/button'
import { site } from '@/content/site'
import { cn } from '@/lib/utils'

// Without a number there is no link, so the button can't send anyone to the wrong chat.
const whatsappUrl = site.whatsappNumber
  ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappMessage)}`
  : undefined

export function Contact() {
  return (
    <section id="contact" className="bg-petal px-5 sm:px-10">
      <Reveal>
        <div className="mx-auto flex max-w-site flex-col gap-8 pt-16 text-center lg:flex-row lg:items-end lg:justify-between lg:pt-0 lg:text-left">
          <div className="lg:self-center lg:py-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-5xl">Let’s see what we can do for you</h2>
            <p className="mx-auto mt-4 max-w-md text-pretty sm:text-lg lg:mx-0">
              Send us a WhatsApp and tell us a little about your child.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-disabled={!whatsappUrl}
              className={cn(buttonVariants(), 'mt-8 h-14 gap-3 rounded-full px-8 text-base font-bold')}
            >
              <svg viewBox="0 0 24 24" aria-hidden className="size-6 fill-current">
                <path d={siWhatsapp.path} />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
          <img src={dog} alt="" loading="lazy" className="mx-auto mb-10 h-64 w-auto sm:h-80 lg:mx-0 lg:mt-10 lg:mb-0" />
        </div>
      </Reveal>
    </section>
  )
}
