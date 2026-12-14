import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { animate, AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { projects } from './projects'
import type { Project } from './projects'

// Where each ink block comes in from before it lands in register.
const from = [
  { x: -150, y: 30, rotate: -5 },
  { x: 150, y: -40, rotate: 5 },
  { x: -60, y: 120, rotate: 4 },
  { x: 120, y: 80, rotate: -4 },
  { x: 0, y: -130, rotate: 2 },
]
const landed = { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }

// Seconds before the first ink lands, between one ink and the next, for an ink to settle,
// and that the finished print stays up before the sheet turns over to the app.
const START = 0.5
const STEP = 0.34
const SETTLE = 0.7
const REST = 1.2

/** The open panel: the print lands ink by ink, then the sheet turns over to the real app. */
function Open({ project: j, go, focus }: { project: Project; go: boolean; focus: boolean }) {
  const still = useReducedMotion()
  // The print is on the front of the sheet, the app's screenshots on the back.
  const [real, setReal] = useState(!!still)
  const [shot, setShot] = useState(0)
  const [up, setUp] = useState<string[]>([])
  const touched = useRef(false)
  const title = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (focus) title.current?.focus({ preventScroll: true })
  }, [focus])
  useEffect(() => {
    if (!go || still) return
    const id = setTimeout(() => !touched.current && setReal(true), (START + (j.inks.length - 1) * STEP + SETTLE + REST) * 1000)
    return () => clearTimeout(id)
  }, [go, still, j.inks.length])

  const turn = (toApp: boolean) => {
    touched.current = true
    setReal(toApp)
  }
  // The ink blocks belong to the print, so using one turns the sheet back over.
  const toggle = (id: string) => {
    turn(false)
    setUp((u) => (u.includes(id) ? u.filter((k) => k !== id) : [...u, id]))
  }

  return (
    <motion.div
      className="open"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.3, delay: 0.15 } }}
      exit={{ opacity: 0, transition: { duration: 0.22 } }}
    >
      <div className="stand">
        <div className="stage">
          <motion.div
            className="card"
            initial={false}
            animate={{ rotateY: real ? 180 : 0 }}
            transition={still ? { duration: 0 } : { type: 'spring', stiffness: 70, damping: 13 }}
            onClick={() => turn(!real)}
          >
            <div className="sheet front" role="img" aria-label={j.print.alt} aria-hidden={real}>
              <div className="inks">
                {/* faint key lines, so the subject reads before the blocks land */}
                <img className="ghost" src={`./art/${j.id}-black.webp`} alt="" draggable={false} />
                {j.inks.map((k, i) => (
                  <motion.div
                    className="block"
                    key={k.id}
                    initial={still ? false : { ...from[i % from.length], scale: 1.14, opacity: 0 }}
                    animate={go || still ? landed : undefined}
                    transition={{ type: 'spring', stiffness: 80, damping: 15, delay: START + i * STEP, opacity: { duration: 0.25, delay: START + i * STEP } }}
                  >
                    <motion.img
                      src={`./art/${j.id}-${k.id}.webp`}
                      alt=""
                      draggable={false}
                      initial={false}
                      animate={up.includes(k.id) ? { opacity: 0, scale: 1.12, y: -40 } : { opacity: 1, scale: 1, y: 0 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
            <figure className="sheet back" aria-hidden={!real}>
              <div className="shots">
                {j.shots.map((s, i) => (
                  <motion.img
                    key={s}
                    src={`./art/r-${j.id}-${i + 1}.webp`}
                    alt={i === shot ? `Screenshot of ${j.title}: ${s}` : ''}
                    draggable={false}
                    initial={false}
                    animate={{ x: `${(i - shot) * 100}%` }}
                    transition={still ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 25 }}
                  />
                ))}
              </div>
              <figcaption aria-live="polite">{j.shots[shot]}</figcaption>
            </figure>
          </motion.div>
        </div>
        <button type="button" className="turn" id={`${j.id}-turn`} onClick={() => turn(!real)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5" />
          </svg>
          {real ? 'See the print' : 'See the app'}
        </button>
        {/* The app side only. It keeps its space on the print side so nothing jumps. */}
        {j.shots.length > 1 && (
          <div className={`deal${real ? '' : ' off'}`} role="group" aria-label={`Screenshots of ${j.title}`}>
            {j.shots.map((s, n) => (
              <button
                type="button"
                key={s}
                id={`${j.id}-shot-${n + 1}`}
                aria-label={`Screenshot: ${s}`}
                aria-pressed={shot === n}
                onClick={() => setShot(n)}
              >
                <img src={`./art/r-${j.id}-${n + 1}.webp`} alt="" draggable={false} />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="copy">
        <h3 ref={title} tabIndex={-1}>{j.title}</h3>
        <p>{j.blurb}</p>
        <p className="tech">{j.tech}</p>
        <a className="btn" href={j.link.href}>{j.link.label}</a>
        <div className="story">
          <p>
            <b lang="vi">{j.print.vi}</b>, {j.print.en.charAt(0).toLowerCase() + j.print.en.slice(1)}. {j.print.why}
          </p>
          <div className="pots" role="group" aria-label={`Ink blocks for ${j.print.en}`}>
            {j.inks.map((k) => (
              <button type="button" key={k.id} id={`${j.id}-${k.id}`} aria-pressed={!up.includes(k.id)} onClick={() => toggle(k.id)}>
                <i style={{ background: k.hex }} />
                {k.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/** All the projects on one screen, like a set of hanging panels: one open, the rest as strips of artwork. */
export function Wall() {
  const ref = useRef<HTMLDivElement>(null)
  const go = useInView(ref, { amount: 0.35, once: true })
  const [open, setOpen] = useState(0)
  const [chosen, setChosen] = useState(false)
  const still = useReducedMotion()
  // Where everything was on screen when a panel was tapped, so it can glide from there.
  const before = useRef<{ heights: number[]; top: number } | null>(null)
  const stop = useRef<() => void>(undefined)

  const pick = (i: number) => {
    const panels = [...ref.current!.children] as HTMLElement[]
    before.current = { heights: panels.map((p) => p.offsetHeight), top: panels[i].getBoundingClientRect().top }
    setOpen(i)
    setChosen(true)
  }

  // Stacked on small screens, the old panel folds shut while the new one unfolds and glides to the top.
  useLayoutEffect(() => {
    const was = before.current
    before.current = null
    if (!was || !matchMedia('(max-width: 980px)').matches) return
    stop.current?.()
    const panels = [...ref.current!.children] as HTMLElement[]
    const heights = panels.map((p, i) => p.querySelector<HTMLElement>(i === open ? '.open' : '.strip')!.offsetHeight)
    let follow = true
    const letGo = () => void (follow = false)
    const step = (t: number) => {
      panels.forEach((p, i) => (p.style.height = `${was.heights[i] + (heights[i] - was.heights[i]) * t}px`))
      // Keeps the tapped panel moving in a straight line, whatever folds above it.
      if (follow) scrollBy({ top: panels[open].getBoundingClientRect().top - was.top * (1 - t), behavior: 'instant' })
    }
    const done = () => {
      panels.forEach((p) => (p.style.height = ''))
      removeEventListener('touchstart', letGo)
      removeEventListener('wheel', letGo)
    }
    // Touching the page takes the scroll back.
    addEventListener('touchstart', letGo, { passive: true })
    addEventListener('wheel', letGo, { passive: true })
    step(0)
    const run = animate(0, 1, { duration: still ? 0 : 0.65, ease: [0.3, 0.9, 0.25, 1], onUpdate: step, onComplete: done })
    stop.current = () => {
      run.stop()
      done()
    }
  }, [open, still])
  useEffect(() => () => stop.current?.(), [])

  // Fetch the other prints early, so a panel never opens onto empty paper.
  useEffect(() => {
    if (!go) return
    const id = setTimeout(() => {
      for (const j of projects)
        for (const src of [...j.inks.map((k) => `${j.id}-${k.id}`), ...j.shots.map((_, n) => `r-${j.id}-${n + 1}`)])
          new Image().src = `./art/${src}.webp`
    }, 1200)
    return () => clearTimeout(id)
  }, [go])

  return (
    <div className="wall" ref={ref}>
      {projects.map((j, i) => (
        <section
          key={j.id}
          aria-label={j.title}
          className={`panel${i === open ? ' on' : ''}`}
          style={{ '--g': j.ground, '--i': j.ink, '--r': j.print.ratio, '--sr': j.shotRatio ?? 1.6 } as CSSProperties}
        >
          <AnimatePresence initial={false}>
            {i === open ? (
              <Open key="open" project={j} go={go} focus={chosen} />
            ) : (
              <motion.button
                key="strip"
                type="button"
                className="strip"
                id={`open-${j.id}`}
                aria-label={`Open ${j.title}`}
                onClick={() => pick(i)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.3, delay: 0.25 } }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                <span className="art">
                  <picture>
                    <source media="(max-width: 980px)" srcSet={`./art/t-${j.id}.webp`} />
                    <img src={`./art/p-${j.id}.webp`} alt="" draggable={false} />
                  </picture>
                </span>
                <b>{j.title}</b>
              </motion.button>
            )}
          </AnimatePresence>
        </section>
      ))}
    </div>
  )
}
