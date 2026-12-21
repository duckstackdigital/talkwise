import logo from '@/assets/logo.webp'
import { site } from '@/content/site'
import { navLinks } from '@/lib/links'

const year = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="bg-ink px-5 py-12 text-center text-sm text-white">
      <img src={logo} alt="" className="mx-auto size-14 rounded-full bg-white p-1.5" />
      <p className="mt-3 font-bold italic">{site.motto}</p>
      <nav aria-label="Footer" className="mt-5 flex flex-wrap justify-center gap-6 font-semibold">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} className="hover:underline">{link.label}</a>
        ))}
      </nav>
      <p className="mt-5 text-white/70">© {year} {site.practice}</p>
    </footer>
  )
}
