import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useVelocity,
} from 'motion/react'

// Left to right, so the gift bearers lead the way to the cat.
// h: height as a share of the parade, r: width / height of the cutout.
const marchers = [
  { id: 'palanquin', h: 1, r: 1114 / 900 },
  { id: 'guests', h: 0.92, r: 871 / 800 },
  { id: 'groom', h: 0.88, r: 606 / 720 },
  { id: 'horn', h: 0.68, r: 450 / 560 },
  { id: 'oboe', h: 0.68, r: 375 / 560 },
  { id: 'bird', h: 0.7, r: 373 / 560 },
  { id: 'fish', h: 0.7, r: 475 / 560 },
]

export function Parade() {
  const still = useReducedMotion()
  const set = useRef<HTMLDivElement>(null)
  const parade = useRef<HTMLDivElement>(null)
  // Rests while it is off screen, so it takes nothing from the rest of the page.
  const seen = useInView(parade)
  const x = useMotionValue(0)
  const { scrollY } = useScroll()
  const push = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 })
  const [scared, setScared] = useState(false)
  const pace = useRef(1)

  useEffect(() => {
    if (!scared) return
    const t = setTimeout(() => setScared(false), 1500)
    return () => clearTimeout(t)
  }, [scared])

  // Marches on its own, hurries when the page is scrolled, freezes for the cat.
  useAnimationFrame((_, dt) => {
    const w = set.current?.offsetWidth
    if (!w || still || !seen) return
    pace.current += ((scared ? 0 : 1) - pace.current) * Math.min(1, dt / 120)
    const speed = (46 + Math.min(Math.abs(push.get()) * 0.25, 420)) * pace.current
    const next = x.get() + (speed * Math.min(dt, 50)) / 1000
    x.set(next >= 0 ? next - w : next)
  })
  useEffect(() => {
    x.set(-(set.current?.offsetWidth ?? 0))
  }, [x])

  return (
    <div className="parade" ref={parade}>
      <motion.div className="march" style={{ x }} aria-hidden="true">
        {[0, 1, 2].map((copy) => (
          <div className="set" key={copy} ref={copy ? undefined : set}>
            {marchers.map((m, i) => (
              <motion.img
                key={m.id}
                src={`./art/s-${m.id}.webp`}
                alt=""
                draggable={false}
                style={{ height: `calc(var(--ph) * ${m.h})`, aspectRatio: m.r }}
                animate={
                  still || !seen
                    ? { y: 0, rotate: 0 }
                    : scared
                      ? { y: [0, -26, 0], rotate: [0, -5, 4, -3, 2, 0] }
                      : { y: [0, -9, 0, -9, 0], rotate: [-1.6, 0, 1.6, 0, -1.6] }
                }
                transition={
                  !seen
                    ? { duration: 0 }
                    : scared
                    ? { duration: 0.5, delay: (marchers.length - i) * 0.04 }
                    : { duration: 1.3, repeat: Infinity, ease: 'easeInOut', delay: i * -0.37 }
                }
              />
            ))}
          </div>
        ))}
      </motion.div>
      <motion.button
        type="button"
        id="cat"
        className="cat"
        aria-label="Wake the cat"
        onClick={() => setScared(true)}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        <motion.img
          src="./art/s-cat.webp"
          alt="A striped cat waiting for the wedding procession"
          draggable={false}
          animate={
            still || !seen
              ? { scaleY: 1 }
              : scared
                ? { x: [0, -46, -40, 0], rotate: [0, -9, -7, 0], scale: [1, 1.1, 1.08, 1] }
                : { scaleY: [1, 1.022, 1] }
          }
          transition={
            scared
              ? { duration: 1.2, times: [0, 0.15, 0.6, 1] }
              : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
          }
        />
      </motion.button>
    </div>
  )
}
