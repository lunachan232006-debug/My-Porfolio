import { Prose, Row, SectionTitle } from '@/components/layout'
import { ABOUT } from '@/content/portfolio'

export function About() {
  return (
    <Row id="about" className="pt-20">
      <SectionTitle caption="about">About</SectionTitle>
      <div className="mt-6 flex flex-col gap-5">
        {ABOUT.map((paragraph) => (
          <Prose key={paragraph.lead}>
            <span className="font-bold">{paragraph.lead}</span> {paragraph.body}
          </Prose>
        ))}
      </div>
    </Row>
  )
}
