/**
 * Hero editorial: nome gigante em camadas com o retrato, projetos em um livro 3D, terminal que se escreve
 * e uma luz que segue o mouse. Adaptado do componente "Elias" para os tokens e padrões deste site.
 */
import { ArrowUpRight } from '@phosphor-icons/react'
import {
  animate,
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionStyle,
  type Transition,
} from 'framer-motion'
import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent, type ReactNode } from 'react'
import './editorial-hero.css'

export type HeroProject = {
  title: string
  company: string
  topics: string[]
  text: string
  art: 'nodes' | 'grid' | 'wave' | 'route'
  colors: { cover: string; type: string; spine: string }
}

type BookLabels = { open: string; close: string; link: string }

export type TerminalLine = { prompt: string; output: string }

type EditorialHeroProps = {
  /** Nome completo, lido por leitores de tela e buscadores. */
  fullName: string
  name: { first: string; last: string }
  portrait: { src: string; alt: string; width: number; height: number }
  terminal: { title: string; lines: TerminalLine[] }
  projects: HeroProject[]
  projectsHref: string
  /** Textos do livro para leitores de tela. */
  labels: BookLabels
  /** A entrada espera este sinal (aqui, o fim do loader). */
  started: boolean
  /** Apresentação e botões. */
  children: ReactNode
}

const EASE = [0.16, 1, 0.3, 1] as const
const DEPTH = { first: 6, portrait: 14, last: 9 }
const LENS_RADIUS = 100
const BOOK_INTERVAL_MS = 5000
const BOOK_CLOSE_MS = 650
const DEPTH_SPRING = { stiffness: 50, damping: 18, mass: 0.9 }
const LENS_SPRING = { stiffness: 380, damping: 36, mass: 0.6 }
const TURN_SPRING = { stiffness: 160, damping: 20, mass: 0.7 }
const OPEN_SPRING = { stiffness: 90, damping: 17, mass: 0.9 }

// Mouse ou trackpad, em uma tela com a composição larga
const POINTER_QUERY = '(hover: hover) and (pointer: fine) and (min-width: 1200px)'

function subscribePointer(onChange: () => void) {
  const list = window.matchMedia(POINTER_QUERY)
  list.addEventListener('change', onChange)
  return () => list.removeEventListener('change', onChange)
}

function usePointerEffects() {
  const matches = useSyncExternalStore(subscribePointer, () => window.matchMedia(POINTER_QUERY).matches)
  return !useReducedMotion() && matches
}

function reveal(reduced: boolean | null, delay: number, duration = 1): Transition {
  return reduced ? { duration: 0 } : { delay, duration, ease: EASE }
}

export function EditorialHero({
  fullName,
  name,
  portrait,
  terminal,
  projects,
  projectsHref,
  labels,
  started,
  children,
}: EditorialHeroProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)
  const lensOpen = useRef(false)
  const [settled, setSettled] = useState(false)
  const [onScreen, setOnScreen] = useState(true)
  const reduced = useReducedMotion()
  const pointerEffects = usePointerEffects()
  const lensActive = pointerEffects && settled

  const pointerX = useMotionValue(0)
  const depthX = useSpring(pointerX, DEPTH_SPRING)
  const firstX = useTransform(depthX, (v) => v * -DEPTH.first)
  const portraitX = useTransform(depthX, (v) => v * DEPTH.portrait)
  const lastX = useTransform(depthX, (v) => v * -DEPTH.last)

  const lensX = useMotionValue(0)
  const lensY = useMotionValue(0)
  const radius = useMotionValue(0)
  const springX = useSpring(lensX, LENS_SPRING)
  const springY = useSpring(lensY, LENS_SPRING)
  const lensStyle = {
    '--eh-x': useMotionTemplate`${springX}px`,
    '--eh-y': useMotionTemplate`${springY}px`,
    '--eh-r': useMotionTemplate`${radius}px`,
  } as MotionStyle

  // A luz só liga depois que a entrada termina
  useEffect(() => {
    if (!started) return
    const timer = window.setTimeout(() => setSettled(true), 2000)
    return () => window.clearTimeout(timer)
  }, [started])

  // Terminal e livros pausam fora da tela ou com a aba oculta
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    let visible = true
    const update = () => setOnScreen(visible && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(root)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  function closeLens() {
    if (!lensOpen.current) return
    lensOpen.current = false
    animate(radius, 0, { duration: 0.45, ease: EASE })
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!pointerEffects || !canvasRef.current) return
    pointerX.set((event.clientX / window.innerWidth) * 2 - 1)
    if (!lensActive) return

    // Sobre textos, botões e o livro, a luz fecha para não atrapalhar
    if ((event.target as Element).closest('[data-lens-off]')) {
      closeLens()
      return
    }

    const rect = canvasRef.current.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    lensX.set(x)
    lensY.set(y)

    if (!lensOpen.current) {
      lensOpen.current = true
      if (radius.get() < 1) {
        springX.jump(x)
        springY.jump(y)
      }
      animate(radius, LENS_RADIUS, { duration: 0.6, ease: EASE })
    }
  }

  function handlePointerLeave() {
    pointerX.set(0)
    closeLens()
  }

  const portraitProps = { src: portrait.src, width: portrait.width, height: portrait.height }

  return (
    <div ref={rootRef} className="eh-wrap" onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave}>
      <InkFilters />
      <h1 className="sr-only">{fullName}</h1>

      <motion.div ref={canvasRef} className={`eh-canvas ${lensActive ? 'eh-lens' : ''}`} style={lensStyle}>
        {/* De trás para a frente: primeiro nome, retrato e sobrenome. Cada camada tem sua versão para a luz. */}
        <div className="eh-figure">
          <div className="eh-layer eh-base" aria-hidden>
            <motion.span className="eh-name eh-name-first text-accent" style={{ x: firstX }}>
              <MaskedWord text={name.first} from="below" delay={0.1} started={started} />
            </motion.span>
          </div>
          {lensActive && (
            <div className="eh-layer eh-ink" aria-hidden>
              <motion.span className="eh-name eh-name-first text-accent" style={{ x: firstX }}>
                {name.first}
              </motion.span>
            </div>
          )}

          <div className="eh-layer eh-base">
            <motion.img
              {...portraitProps}
              alt={portrait.alt}
              fetchPriority="high"
              className="eh-portrait"
              style={{ x: portraitX }}
              initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }}
              animate={started ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 } : undefined}
              transition={reveal(reduced, 0.4, 1.3)}
            />
          </div>
          {lensActive && (
            <div className="eh-layer eh-ink" aria-hidden>
              <motion.img {...portraitProps} alt="" className="eh-portrait" style={{ x: portraitX }} />
            </div>
          )}

          <div className="eh-layer eh-base" aria-hidden>
            <motion.span className="eh-name eh-name-last text-paper" style={{ x: lastX }}>
              <MaskedWord text={name.last} from="above" delay={0.25} started={started} reverse />
            </motion.span>
          </div>
          {lensActive && (
            <div className="eh-layer eh-ink" aria-hidden>
              <motion.span className="eh-name eh-name-last text-paper" style={{ x: lastX }}>
                {name.last}
              </motion.span>
            </div>
          )}
        </div>

        <FadeIn className="eh-intro" delay={0.7} started={started}>
          {children}
        </FadeIn>
        <FadeIn className="eh-terminal" delay={0.85} started={started}>
          <TypedTerminal {...terminal} running={started && onScreen} />
        </FadeIn>
        <FadeIn className="eh-projects" delay={1} started={started}>
          <ProjectBooks
            projects={projects}
            href={projectsHref}
            labels={labels}
            running={started && onScreen}
          />
        </FadeIn>
      </motion.div>
    </div>
  )
}

function FadeIn({
  children,
  className,
  delay,
  started,
}: {
  children: ReactNode
  className: string
  delay: number
  started: boolean
}) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      data-lens-off
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={started ? { opacity: 1, y: 0 } : undefined}
      transition={reveal(reduced, delay)}
    >
      {children}
    </motion.div>
  )
}

/** Duotone do preto ao verde-menta e contorno de 2px, aplicados pelo CSS. */
function InkFilters() {
  return (
    <svg width="0" height="0" aria-hidden focusable="false" className="absolute">
      <filter id="eh-duotone" colorInterpolationFilters="sRGB">
        <feColorMatrix
          type="matrix"
          values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
        />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.039 0.08 0.243 0.953" />
          <feFuncG type="table" tableValues="0.039 0.36 0.812 0.953" />
          <feFuncB type="table" tableValues="0.047 0.27 0.62 0.945" />
        </feComponentTransfer>
      </filter>
      <filter id="eh-outline">
        <feMorphology in="SourceAlpha" operator="erode" radius="2" result="inside" />
        <feComposite in="SourceGraphic" in2="inside" operator="out" />
      </filter>
    </svg>
  )
}

/** Separar as letras perde o kerning da fonte; aqui ele é medido e devolvido como margem. */
function measureKerning(element: HTMLElement, text: string): number[] {
  const context = document.createElement('canvas').getContext('2d')
  if (!context) return []
  const style = getComputedStyle(element)
  context.font = `${style.fontWeight} 100px ${style.fontFamily}`
  const width = (value: string) => context.measureText(value).width
  const letters = [...text.toUpperCase()]
  return letters.map((letter, i) => {
    const next = letters[i + 1]
    return next ? (width(letter + next) - width(letter) - width(next)) / 100 : 0
  })
}

function MaskedWord({
  text,
  from,
  delay,
  started,
  reverse = false,
}: {
  text: string
  from: 'below' | 'above'
  delay: number
  started: boolean
  reverse?: boolean
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [kerning, setKerning] = useState<number[]>([])
  const reduced = useReducedMotion()
  const letters = [...text]

  useEffect(() => {
    let active = true
    void document.fonts.ready.then(() => {
      if (active && ref.current) setKerning(measureKerning(ref.current, text))
    })
    return () => {
      active = false
    }
  }, [text])

  return (
    <span ref={ref}>
      {letters.map((letter, i) => {
        const order = reverse ? letters.length - 1 - i : i
        return (
          <span key={`${letter}-${i}`} className="eh-letter" style={{ marginRight: `${kerning[i] ?? 0}em` }}>
            <motion.span
              className="inline-block"
              initial={{ y: from === 'below' ? '105%' : '-105%' }}
              animate={started ? { y: '0%' } : undefined}
              transition={reveal(reduced, delay + order * 0.055, 1.05)}
            >
              {letter}
            </motion.span>
          </span>
        )
      })}
    </span>
  )
}

/** O terminal do site em altura fixa: um comando por vez, digitado caractere a caractere. */
function TypedTerminal({ title, lines, running }: { title: string; lines: TerminalLine[]; running: boolean }) {
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState(0)
  const reduced = useReducedMotion()
  const line = lines[index]

  useEffect(() => {
    if (!running || reduced) return
    const done = typed >= line.output.length
    const timer = window.setTimeout(
      () => {
        if (!done) {
          setTyped(typed + 1)
          return
        }
        setIndex((index + 1) % lines.length)
        setTyped(0)
      },
      done ? 2600 : 34,
    )
    return () => window.clearTimeout(timer)
  }, [running, reduced, typed, index, line, lines.length])

  return (
    <div className="rounded-2xl border border-line bg-surface/80 shadow-[0_30px_80px_-30px_var(--color-shade),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
      <div className="flex items-center gap-2 border-b border-line px-5 py-3">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="h-2.5 w-2.5 rounded-full bg-[#5c5c62]" />
        ))}
        <span className="ml-2 font-mono text-[11px] tracking-wide text-muted">{title}</span>
      </div>

      {/* Leitores de tela recebem o conteúdo inteiro, e não cada caractere */}
      <p className="sr-only">{lines.map((item) => item.output).join('. ')}</p>
      <div aria-hidden className="min-h-26 px-5 py-4 font-mono text-[13px] leading-6">
        <p>
          <span className="text-accent">➜ </span>
          {line.prompt}
        </p>
        <p className="text-paper/80">
          {reduced ? line.output : line.output.slice(0, typed)}
          {!reduced && (
            <span className="ml-0.5 inline-block h-[1em] w-[7px] translate-y-[2px] animate-pulse bg-accent" />
          )}
        </p>
      </div>
    </div>
  )
}

/** Um projeto por vez em um livro 3D. O clique abre; o seguinte fecha e traz o próximo. */
function ProjectBooks({
  projects,
  href,
  labels,
  running,
}: {
  projects: HeroProject[]
  href: string
  labels: BookLabels
  running: boolean
}) {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const [held, setHeld] = useState(false)
  const swapTimer = useRef<number | undefined>(undefined)
  const reduced = useReducedMotion()
  const pointerEffects = usePointerEffects()

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const peek = useMotionValue(0)
  const openness = useMotionValue(0)
  const turnX = useSpring(pointerX, TURN_SPRING)
  const turnY = useSpring(pointerY, TURN_SPRING)
  const peekSpring = useSpring(peek, TURN_SPRING)
  const openSpring = useSpring(openness, OPEN_SPRING)

  // Fechado, descansa em ângulo e segue o mouse; aberto, fica de frente e centraliza as duas páginas
  const rotateY = useTransform([turnX, openSpring], ([x, o]: number[]) => (26 + x * 14) * (1 - o) + x * 3 * o)
  const rotateX = useTransform([turnY, openSpring], ([y, o]: number[]) => (6 - y * 7) * (1 - o) - y * 2 * o)
  const x = useTransform(openSpring, (o) => `${o * 50}%`)
  const coverRotate = useTransform([peekSpring, openSpring], ([p, o]: number[]) => -Math.max(p * 30, o * 178))

  const project = projects[index]
  const bookStyle = {
    rotateX,
    rotateY,
    x,
    '--eh-cover': project.colors.cover,
    '--eh-type': project.colors.type,
    '--eh-spine': project.colors.spine,
  } as MotionStyle

  useEffect(() => () => window.clearTimeout(swapTimer.current), [])

  useEffect(() => {
    if (!running || held || open || reduced) return
    const timer = window.setTimeout(() => setIndex((index + 1) % projects.length), BOOK_INTERVAL_MS)
    return () => window.clearTimeout(timer)
  }, [running, held, open, reduced, index, projects.length])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      openness.set(0)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, openness])

  function toggle() {
    window.clearTimeout(swapTimer.current)
    peek.set(0)
    const next = !open
    setOpen(next)
    openness.set(next ? 1 : 0)
    if (reduced) openSpring.jump(next ? 1 : 0)
    if (!next) {
      swapTimer.current = window.setTimeout(
        () => setIndex((current) => (current + 1) % projects.length),
        reduced ? 0 : BOOK_CLOSE_MS,
      )
    }
  }

  function handleMove(event: PointerEvent<HTMLButtonElement>) {
    if (!pointerEffects) return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1)
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  function release() {
    setHeld(false)
    pointerX.set(0)
    pointerY.set(0)
    peek.set(0)
  }

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-label={`${open ? labels.close : labels.open}: ${project.title}`}
        className="eh-book-frame rounded-2xl border border-line bg-surface/60 transition-colors hover:border-accent/60"
        onPointerEnter={() => {
          setHeld(true)
          if (pointerEffects && !open) peek.set(1)
        }}
        onPointerMove={handleMove}
        onPointerLeave={release}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
        onClick={toggle}
      >
        <span aria-hidden className="eh-book-stage">
          <AnimatePresence initial={false}>
            <motion.span
              key={index}
              className="eh-book-slot"
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '-100%' }}
              transition={reduced ? { duration: 0 } : { duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            >
              <motion.span className="eh-book" style={bookStyle}>
                <span className="eh-book-back" />
                <span className="eh-book-edge" />
                <span className="eh-book-spine" />
                <span className="eh-book-page">{project.text}</span>
                <span className="eh-book-hinge">
                  <motion.span className="eh-book-cover" style={{ rotateY: coverRotate }}>
                    <span className="eh-book-front">
                      <CoverArt art={project.art} />
                      <span className="eh-book-title">{project.title}</span>
                    </span>
                    <span className="eh-book-inside">
                      <span className="block font-mono text-[10px] text-accent">{project.company}</span>
                      <span className="eh-book-title mt-2">{project.title}</span>
                    </span>
                  </motion.span>
                </span>
              </motion.span>
            </motion.span>
          </AnimatePresence>
        </span>
      </button>
      <p className="sr-only" aria-live="polite">
        {open ? `${project.title}, ${project.company}. ${project.text}` : ''}
      </p>

      <div className="mt-3 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-paper">{project.company}</p>
          <p className="truncate font-mono text-[11px] text-muted">{project.topics.join(' / ')}</p>
        </div>
        <a
          href={href}
          aria-label={labels.link}
          className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-paper transition-colors hover:border-accent hover:text-accent"
        >
          <ArrowUpRight size={16} weight="bold" />
        </a>
      </div>
    </div>
  )
}

/** Capas em traço único, com a cor do texto de cada capa. */
function CoverArt({ art }: { art: HeroProject['art'] }) {
  return (
    <svg
      viewBox="0 0 100 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      preserveAspectRatio="xMidYMax slice"
      className="eh-book-art"
    >
      {art === 'nodes' && (
        <>
          <path d="M22 40h20M58 40h20M50 48v16" />
          <circle cx="50" cy="40" r="8" fill="currentColor" />
          <circle cx="16" cy="40" r="6" />
          <circle cx="84" cy="40" r="6" />
          <rect x="42" y="64" width="16" height="10" rx="1" />
        </>
      )}
      {art === 'grid' &&
        Array.from({ length: 35 }, (_, i) => (
          <circle
            key={i}
            cx={14 + (i % 7) * 12}
            cy={18 + Math.floor(i / 7) * 12}
            r={2.6}
            fill={i === 17 || i === 25 ? 'currentColor' : 'none'}
          />
        ))}
      {art === 'wave' && (
        <>
          <path d="M0 44h22l6-18 10 38 9-28 6 8h47" strokeWidth="2.4" />
          <path d="M0 70h100" opacity="0.5" />
        </>
      )}
      {art === 'route' && (
        <>
          <path d="M18 70c0-22 30-10 32-28S70 34 82 16" strokeDasharray="5 4" strokeWidth="2.2" />
          <circle cx="18" cy="70" r="4.5" fill="currentColor" />
          <circle cx="82" cy="16" r="5.5" />
        </>
      )}
    </svg>
  )
}
