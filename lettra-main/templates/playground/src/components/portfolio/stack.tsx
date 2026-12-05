import { Prose, Row, SectionTitle } from '@/components/layout'
import { STACK } from '@/content/portfolio'

export function Stack() {
  return (
    <Row id="stack" className="pt-20">
      <SectionTitle caption="stack">Tech stack</SectionTitle>
      <Prose className="mt-5">The tools I reach for when turning ideas into working products.</Prose>
      <table className="mt-8 w-full border-collapse text-left">
        <tbody className="divide-y divide-ink-faint/30">
          {STACK.map((group) => (
            <tr key={group.label}>
              <td className="w-[140px] py-[9px] pr-4 align-top font-serif text-[13px] font-medium tracking-normal text-ink-faint">
                {group.label}
              </td>
              <td className="py-[9px] align-top font-mono text-[12px] font-semibold leading-[1.7] tracking-[0.04em] text-ink">
                {group.items.join(' · ')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Row>
  )
}
