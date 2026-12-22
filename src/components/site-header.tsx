import { MenuIcon, XIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import logo from '@/assets/logo.webp'
import { Button, buttonVariants } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { site } from '@/content/site'
import { navLinks } from '@/lib/links'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const [active, setActive] = useState('')

  // Mark the section crossing the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`
          if (entry.isIntersecting) setActive(href)
          else setActive((current) => (current === href ? '' : current))
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-5 pt-2.5 sm:px-10">
      <div
        className={cn(
          'mx-auto flex h-16 max-w-site items-center justify-between gap-4 rounded-full transition-all duration-300',
          scrolled ? 'bg-white pr-3 pl-4 shadow-lg shadow-ink/10' : 'bg-transparent px-0',
        )}
      >
        <a href="#top" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
          <img src={logo} alt="" className="size-10" />
          {site.name}
        </a>

        <nav aria-label="Main" className="hidden items-center gap-5 text-sm lg:gap-8 font-semibold md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? 'location' : undefined}
              className="decoration-pink decoration-2 underline-offset-8 hover:underline aria-[current]:underline"
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className={cn(buttonVariants(), 'h-10 rounded-full px-5 font-bold')}>
            Get in touch
          </a>
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger render={<Button variant="ghost" size="icon" className="size-11 rounded-full md:hidden" />}>
            <MenuIcon className="size-6" />
            <span className="sr-only">Open menu</span>
          </SheetTrigger>
          <SheetContent showCloseButton={false}>
            {/* Sits exactly over the menu button, which moves in when the header becomes a pill. */}
            <SheetClose
              render={<Button variant="ghost" size="icon" className={cn('absolute top-5 size-11 rounded-full', scrolled ? 'right-8 sm:right-13' : 'right-5 sm:right-10')} />}
            >
              <XIcon className="size-6" />
              <span className="sr-only">Close menu</span>
            </SheetClose>
            {/* The dialog still needs a name for screen readers. */}
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 pt-20 text-lg font-semibold">
              {[...navLinks, { href: '#contact', label: 'Get in touch' }].map((link) => (
                <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 hover:bg-petal">
                  {link.label}
                </a>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
