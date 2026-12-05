import { Prose, Row, SectionTitle } from '@/components/layout'
import { PROJECTS } from '@/content/portfolio'

export function Works() {
  return (
    <Row id="works" className="pt-20">
      <SectionTitle caption="works">Selected works</SectionTitle>
      <Prose className="mt-5">
        A selection of projects across AI, agentic systems, sustainability and IoT — each one an ambitious idea turned
        into a working product.
      </Prose>
      <table className="mt-8 w-full border-collapse text-left">
        <tbody className="divide-y divide-ink-faint/30">
          {PROJECTS.map((project) => (
            <tr key={project.name}>
              <td className="w-[150px] py-[10px] pr-4 align-top">
                <span className="font-mono text-[11.5px] font-semibold tracking-[0.02em] text-ink">
                  {project.name}
                </span>
                <span className="mt-1 block font-mono text-[10px] font-medium tracking-[0.02em] text-ink-faint">
                  {project.kind}
                </span>
              </td>
              <td className="py-[10px] align-top">
                <p className="font-serif text-[14px] leading-[1.35] text-[#6b6b6b]">{project.description}</p>
                <p className="mt-1.5 font-mono text-[10px] font-medium tracking-[0.02em] text-ink-faint">
                  {project.tags.join(' · ')}
                </p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Row>
  )
}
