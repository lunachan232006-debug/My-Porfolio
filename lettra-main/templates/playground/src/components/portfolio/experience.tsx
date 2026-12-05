import { Row, SectionTitle } from '@/components/layout'
import { EXPERIENCE } from '@/content/portfolio'

export function Experience() {
  return (
    <Row id="experience" className="pt-20">
      <SectionTitle caption="record">Experience &amp; achievements</SectionTitle>
      <table className="mt-8 w-full border-collapse text-left">
        <tbody className="divide-y divide-ink-faint/30">
          {EXPERIENCE.map((entry) => (
            <tr key={`${entry.award}-${entry.org}`}>
              <td className="w-[130px] py-[9px] pr-4 align-top font-mono text-[11.5px] font-semibold tracking-[0.02em] text-ink">
                {entry.award}
              </td>
              <td className="w-[200px] py-[9px] pr-4 align-top font-serif text-[14px] font-medium text-ink">
                {entry.org}
              </td>
              <td className="py-[9px] align-top font-serif text-[14px] leading-[1.35] text-[#6b6b6b]">{entry.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Row>
  )
}
