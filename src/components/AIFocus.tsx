import { Brain, FileCode, GitMerge, Receipt, UsersThree } from '@phosphor-icons/react'
import { useContent } from '../lib/preferences'
import { Reveal, RevealGroup, RevealItem } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'
import { SpotlightCard } from './ui/SpotlightCard'

const ICONS = [UsersThree, Receipt, GitMerge, Brain, FileCode]

export function AIFocus() {
  const { ai, nav } = useContent()

  return (
    <section id="ia" className="relative border-b border-line bg-surface/30 py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          index="03"
          label={nav.sections.ia}
          title={ai.title}
          description={ai.description}
        />

        <RevealGroup className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2">
          {ai.pillars.map((pillar, i) => {
            const Icon = ICONS[i % ICONS.length]
            const spanClass = i === 0 ? 'md:col-span-2 md:row-span-1' : 'md:col-span-1'
            return (
              <RevealItem key={i} className={spanClass}>
                <SpotlightCard className="h-full p-8">
                  <Icon size={26} weight="light" className="text-accent" />
                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-paper">{pillar.title}</h3>
                  <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-muted">{pillar.description}</p>
                </SpotlightCard>
              </RevealItem>
            )
          })}
        </RevealGroup>

        <Reveal className="mt-16">
          <h3 className="text-2xl font-semibold tracking-tight text-paper md:text-3xl">
            {ai.pipelineTitle}
          </h3>
          <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-muted md:text-base">
            {ai.pipelineDescription}
          </p>
        </Reveal>

        <RevealGroup className="mt-8 divide-y divide-line border-t border-line">
          {ai.pipelineSteps.map((step, i) => (
            <RevealItem key={i} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[1fr_2fr] sm:gap-8">
              <div>
                <h4 className="font-mono text-sm text-paper">{step.role}</h4>
                {step.model && <p className="mt-1 font-mono text-xs text-accent">{step.model}</p>}
              </div>
              <p className="text-sm leading-relaxed text-muted">{step.task}</p>
            </RevealItem>
          ))}
        </RevealGroup>

        <RevealItem className="mt-6">
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-surface/60 px-6 py-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-2">{ai.toolsLabel}</span>
            <span className="h-4 w-px bg-line" />
            {ai.tools.map((tool) => (
              <span key={tool} className="font-mono text-xs text-muted">
                {tool}
              </span>
            ))}
          </div>
        </RevealItem>
      </div>
    </section>
  )
}
