const year = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="bg-white px-5 py-5 text-sm text-muted-foreground sm:px-10">
      <div className="mx-auto flex max-w-site flex-col items-center gap-1 text-center text-balance md:flex-row md:justify-between md:text-left">
        <p>© {year} Sienet Heyns Speech and Language Therapists</p>
        <p>
          Website by{' '}
          <a
            href="https://duckstack.co.za"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-ink underline decoration-pink decoration-2 underline-offset-4"
          >
            DuckStack (Pty) Ltd
          </a>
        </p>
      </div>
    </footer>
  )
}
