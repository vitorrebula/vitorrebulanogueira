import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react'
import type { Content } from '../content/pt'
import { useContent } from '../lib/preferences'
import { AmbientGlow } from './ui/AmbientGlow'
import { EditorialHero, type HeroProject } from './ui/editorial-hero'
import { MagneticButton } from './ui/MagneticButton'

const DARK = { cover: '#1d1d22', type: 'var(--color-accent)', spine: '#2a2a31' }
const MINT = { cover: 'var(--color-accent)', type: 'var(--color-ink)', spine: 'var(--color-accent-dim)' }
const PAPER = { cover: 'var(--color-paper)', type: 'var(--color-ink)', spine: '#c9c9c5' }

type ProjectId = keyof Content['hero']['projects']

const PROJECTS: (Omit<HeroProject, 'title' | 'text'> & { id: ProjectId })[] = [
  { id: 'invoices', company: 'LEVTY', topics: ['LangGraph', 'Gemini Flash'], art: 'nodes', colors: MINT },
  { id: 'issqn', company: 'LEVTY', topics: ['Elasticsearch', 'JavaScript'], art: 'grid', colors: DARK },
  { id: 'realtime', company: 'Vetta Tecnologia', topics: ['WebSocket', 'Kafka'], art: 'wave', colors: PAPER },
  { id: 'routes', company: 'Amitran Mudanças', topics: ['Java', 'Spring Boot', 'React'], art: 'route', colors: DARK },
]

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function HeroEditorial({ started }: { started: boolean }) {
  const { hero } = useContent()
  const projects = PROJECTS.map((project) => ({ ...project, ...hero.projects[project.id] }))

  return (
    <section id="top" className="relative overflow-hidden border-b border-line pt-28">
      <AmbientGlow />

      <div className="relative mx-auto w-full max-w-6xl px-6 md:px-10">
        <EditorialHero
          started={started}
          fullName="Vitor Rebula Nogueira"
          name={{ first: 'Vitor', last: 'Rebula' }}
          portrait={{ src: '/vitor-cutout.webp', alt: hero.portraitAlt, width: 546, height: 547 }}
          terminal={{ title: 'vitor@levty ~ zsh', lines: hero.terminal }}
          projects={projects}
          projectsHref="#trajetoria"
          labels={hero.bookLabels}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {hero.badge}
          </span>
          <p className="mt-5 text-xl font-semibold tracking-tight text-paper" aria-hidden>
            Vitor Rebula Nogueira
          </p>
          <p className="mt-2 max-w-[46ch] text-base leading-relaxed text-muted">
            {hero.intro.before}
            <span className="text-paper">{hero.intro.strong}</span>
            {hero.intro.after}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <MagneticButton
              onClick={() => scrollTo('trajetoria')}
              className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink transition-transform"
            >
              {hero.viewExperience}
              <ArrowDown size={14} weight="bold" />
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollTo('contato')}
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-paper transition-colors hover:border-accent hover:text-accent"
            >
              {hero.getInTouch}
              <ArrowUpRight size={14} weight="bold" />
            </MagneticButton>
          </div>
        </EditorialHero>
      </div>

      <div className="relative mt-10 border-t border-line bg-ink/60">
        <dl className="mx-auto grid max-w-6xl grid-cols-3 gap-6 px-6 py-6 md:px-10">
          {hero.stats.map((stat, i) => (
            <div key={i}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-mono text-2xl font-medium text-paper md:text-3xl">{stat.value}</dd>
              <dd className="mt-1.5 text-xs leading-snug text-muted">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
