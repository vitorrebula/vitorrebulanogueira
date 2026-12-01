import { useContent } from '../lib/preferences'
import { RevealGroup, RevealItem } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function About() {
  const { about, nav } = useContent()

  return (
    <section id="sobre" className="relative border-b border-line py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <SectionHeading index="01" label={nav.sections.sobre} title={about.title} />

          <div className="lg:pt-2">
            <RevealItem>
              {about.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className={`max-w-[62ch] text-base leading-relaxed text-muted md:text-lg ${i > 0 ? 'mt-5' : ''}`}
                >
                  {paragraph}
                </p>
              ))}
            </RevealItem>

            <RevealGroup className="mt-12 divide-y divide-line border-t border-line">
              {about.values.map((value, i) => (
                <RevealItem key={i} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[1fr_2fr] sm:gap-8">
                  <h3 className="font-mono text-sm text-paper">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{value.description}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  )
}
