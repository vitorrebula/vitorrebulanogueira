import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react'
import { AmbientGlow } from './ui/AmbientGlow'
import { EditorialHero, type HeroProject, type TerminalLine } from './ui/editorial-hero'
import { MagneticButton } from './ui/MagneticButton'

const STATS = [
  { value: '3+', label: 'anos de experiência' },
  { value: '28→40', label: 'pontos por sprint, em média aproximada do time' },
  { value: '1M+', label: 'registros em estimativas em tempo real' },
]

const TERMINAL_LINES: TerminalLine[] = [
  { prompt: 'whoami', output: 'Vitor Rebula Nogueira' },
  { prompt: 'role --current', output: 'Engenheiro de Software @ LEVTY' },
  { prompt: 'stack --core', output: 'React · TypeScript · Node.js · Spring Boot' },
  { prompt: 'focus --ai', output: 'LangChain · LangGraph · RAG · Spec-Driven Dev' },
  { prompt: 'status', output: 'shipping · mentorando · faixa azul' },
]

const DARK = { cover: '#1d1d22', type: 'var(--color-accent)', spine: '#2a2a31' }
const MINT = { cover: 'var(--color-accent)', type: 'var(--color-ink)', spine: 'var(--color-accent-dim)' }
const PAPER = { cover: 'var(--color-paper)', type: 'var(--color-ink)', spine: '#c9c9c5' }

const PROJECTS: HeroProject[] = [
  {
    title: 'Agente de notas fiscais',
    company: 'LEVTY',
    topics: ['LangGraph', 'Gemini Flash'],
    text: 'Identifica o projeto e o centro de custo e faz a importação com a SEFAZ/SEFIN. Antes, a triagem era manual.',
    art: 'nodes',
    colors: MINT,
  },
  {
    title: 'Estimativas de ISSQN',
    company: 'LEVTY',
    topics: ['Elasticsearch', 'JavaScript'],
    text: 'Cruza dados municipais e do Banco Central em tempo real, sobre mais de 1 milhão de registros.',
    art: 'grid',
    colors: DARK,
  },
  {
    title: 'Monitoramento em tempo real',
    company: 'Vetta Tecnologia',
    topics: ['WebSocket', 'Kafka'],
    text: 'WebSocket e Kafka no lugar do polling: mais de 1 segundo a menos por requisição.',
    art: 'wave',
    colors: PAPER,
  },
  {
    title: 'Monitoramento de rotas',
    company: 'Amitran Mudanças',
    topics: ['Java', 'Spring Boot', 'React'],
    text: 'Sistema feito de ponta a ponta, com 15% mais reutilização de rotas e menos viagens ociosas.',
    art: 'route',
    colors: DARK,
  },
]

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export function HeroEditorial({ started }: { started: boolean }) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line pt-28">
      <AmbientGlow />

      <div className="relative mx-auto w-full max-w-6xl px-6 md:px-10">
        <EditorialHero
          started={started}
          fullName="Vitor Rebula Nogueira"
          name={{ first: 'Vitor', last: 'Rebula' }}
          portrait={{ src: '/vitor-cutout.webp', alt: 'Retrato de Vitor Rebula Nogueira', width: 546, height: 547 }}
          terminal={{ title: 'vitor@levty ~ zsh', lines: TERMINAL_LINES }}
          projects={PROJECTS}
          projectsHref="#trajetoria"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Disponível para novos desafios
          </span>
          <p className="mt-5 text-xl font-semibold tracking-tight text-paper" aria-hidden>
            Vitor Rebula Nogueira
          </p>
          <p className="mt-2 max-w-[46ch] text-base leading-relaxed text-muted">
            Engenheiro de software full stack. Desenvolvo APIs, integrações e interfaces com Node.js, Java e React, e
            coloquei em produção um <span className="text-paper">agente de IA</span> que faz a triagem de notas
            fiscais.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <MagneticButton
              onClick={() => scrollTo('trajetoria')}
              className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink transition-transform"
            >
              Ver trajetória
              <ArrowDown size={14} weight="bold" />
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollTo('contato')}
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-paper transition-colors hover:border-accent hover:text-accent"
            >
              Entrar em contato
              <ArrowUpRight size={14} weight="bold" />
            </MagneticButton>
          </div>
        </EditorialHero>
      </div>

      <div className="relative mt-10 border-t border-line bg-ink/60">
        <dl className="mx-auto grid max-w-6xl grid-cols-3 gap-6 px-6 py-6 md:px-10">
          {STATS.map((stat) => (
            <div key={stat.label}>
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
