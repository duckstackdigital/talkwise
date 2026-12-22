import { Reveal } from '@/components/reveal'
import type { ReactNode } from 'react'

export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {children && <p className="mt-3 text-pretty text-muted-foreground">{children}</p>}
    </Reveal>
  )
}
