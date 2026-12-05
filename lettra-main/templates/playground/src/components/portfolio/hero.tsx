import { Caption, Prose } from '@/components/layout'
import { OWNER } from '@/content/portfolio'

/** Masthead content: name, title and intro. Rendered inside the existing
 * masthead Row on the page; the GPU specimen figure below it is the hero
 * visual. */
export function Hero() {
  return (
    <>
      <div className="flex items-start gap-1 pt-14">
        <h1 className="font-serif text-[32px] leading-[1.05] font-bold tracking-[-0.02em] text-ink">{OWNER.name}</h1>
        <Caption>[{OWNER.tag}]</Caption>
      </div>
      <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-faint">
        {OWNER.title}
      </p>
      <Prose className="mt-7 text-[18px] leading-[1.35]">{OWNER.intro}</Prose>
    </>
  )
}
