import { CopyAction, Prose, Row, SectionTitle } from '@/components/layout'
import { CONTACT } from '@/content/portfolio'

export function Contact() {
  return (
    <Row id="contact" className="pt-20">
      <SectionTitle caption="contact">Get in touch</SectionTitle>
      <Prose className="mt-5">{CONTACT.blurb}</Prose>
      <table className="mt-8 w-full border-collapse text-left">
        <tbody className="divide-y divide-ink-faint/30">
          {CONTACT.links.map((link) => (
            <tr key={link.label}>
              <td className="w-[150px] py-[9px] align-top">
                <a
                  href={link.href}
                  className="font-mono text-[12px] font-semibold tracking-[0.04em] text-ink underline decoration-1 underline-offset-2 hover:text-ink-faint"
                >
                  {link.label}
                </a>
              </td>
              <td className="py-[9px] align-top font-serif text-[14px] text-[#6b6b6b]">{link.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-8 flex items-center gap-2">
        <CopyAction text={CONTACT.email} label="copy email" tone="outline" />
        <span className="font-serif text-[14px] text-[#84847f]">{CONTACT.email}</span>
      </div>
    </Row>
  )
}
