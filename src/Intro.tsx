import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const blocks = [
  { id: 'yellow', x: -90, r: -7 },
  { id: 'red', x: 90, r: 6 },
  { id: 'black', x: 0, r: -3 },
]
const lift = [0.76, 0, 0.24, 1] as const
// Phones get a smaller copy; index.html starts fetching the right one before the code runs.
const art = matchMedia('(max-width: 640px)').matches ? './art/m' : './art'

/** Opening: three blocks stamp the rooster print, then the sheet is peeled off the page. */
export function Intro({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    let timers: ReturnType<typeof setTimeout>[] = []
    let live = true
    // Wait for the ink layers, but never hold the visitor for long.
    const ready = Promise.all(
      blocks.map((b) => {
        const im = new Image()
        im.src = `${art}/hens-${b.id}.webp`
        return im.decode().catch(() => {})
      }),
    )
    const cap = new Promise((r) => timers.push(setTimeout(r, 2500)))
    Promise.race([ready, cap]).then(() => {
      if (!live) return
      timers = timers.concat(
        [250, 800, 1350, 1800].map((t, i) => setTimeout(() => setStep(i + 1), t)),
        setTimeout(onDone, 2900),
      )
    })
    const skip = () => onDone()
    addEventListener('keydown', skip)
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      live = false
      timers.forEach(clearTimeout)
      removeEventListener('keydown', skip)
      document.documentElement.style.overflow = overflow
    }
  }, [onDone])

  return (
    <motion.div className="intro" onClick={onDone} exit={{ opacity: 1, transition: { duration: 1.15 } }}>
      <motion.i className="under" exit={{ y: '-115%' }} transition={{ duration: 0.95, ease: lift, delay: 0.14 }} />
      <motion.div className="cover" exit={{ y: '-115%', rotate: -3 }} transition={{ duration: 0.95, ease: lift }}>
        {/* the sheet gives a little each time a block lands */}
        <motion.div
          className="stamp"
          key={`hit-${Math.min(step, 3)}`}
          initial={{ scale: step ? 0.965 : 1 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 13, delay: step ? 0.13 : 0 }}
        >
          {blocks.map((b, i) =>
            step > i ? (
              <motion.img
                key={b.id}
                src={`${art}/hens-${b.id}.webp`}
                alt=""
                draggable={false}
                initial={step === i + 1 ? { scale: 1.5, x: b.x, rotate: b.r, opacity: 0 } : false}
                animate={{ scale: 1, x: 0, rotate: 0, opacity: 1 }}
                transition={{ duration: 0.2, ease: 'easeIn' }}
              />
            ) : null,
          )}
        </motion.div>
        <p className="name">
          {'Jack Hoang'.split('').map((c, i) => (
            <motion.span
              key={i}
              initial={false}
              animate={step > 3 ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 18, delay: i * 0.03 }}
            >
              {c === ' ' ? ' ' : c}
            </motion.span>
          ))}
        </p>
        <button type="button" id="skip-intro">Skip</button>
      </motion.div>
    </motion.div>
  )
}
