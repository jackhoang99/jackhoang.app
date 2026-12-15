import { useCallback, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { Intro } from './Intro'
import { Parade } from './Parade'
import { Wall } from './Work'

const github = 'https://github.com/jackhoang99'
const linkedin = 'https://www.linkedin.com/in/jackhoang99/'

function Hero({ go }: { go: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const sun = useTransform(scrollYProgress, [0, 1], ['0%', '55%'])
  const hills = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const text = useTransform(scrollYProgress, [0, 1], [0, 90])
  return (
    <header className="hero" ref={ref} id="top">
      <motion.div className="sun" style={still ? undefined : { y: sun }}>
        <motion.i initial={{ y: '95%' }} animate={{ y: go ? 0 : '95%' }} transition={{ type: 'spring', stiffness: 38, damping: 11, delay: 0.35 }} />
      </motion.div>
      <motion.svg className="hills" style={still ? undefined : { y: hills }} viewBox="0 0 1600 400" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 210C160 60 330 70 470 190S760 300 900 170s320-130 460 10 180 90 240 40V400H0Z" fill="#e0861c" />
        <path d="M0 300c180-110 380-90 560-10s330 70 520-30 360-60 520 30V400H0Z" fill="#17493a" />
      </motion.svg>
      <nav aria-label="Main">
        <a href="#top"><b>Jack Hoang</b></a>
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href={github}>GitHub</a>
        <a href={linkedin}>LinkedIn</a>
      </nav>
      <motion.div className="hello" style={still ? undefined : { y: text }}>
        <h1 lang="vi" aria-label="Xin chào.">
          {['Xin chào.'].map((line, i) => (
            <span className="line" key={line} aria-hidden="true">
              <motion.span
                initial={{ y: '70%', rotate: 5 }}
                animate={go ? { y: 0, rotate: 0 } : { y: '70%', rotate: 5 }}
                transition={{ type: 'spring', stiffness: 90, damping: 11, delay: 0.4 + i * 0.1 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <p>Hi, I’m Jack, a full-stack developer. I build things people do together: watching, chatting, playing and eating.</p>
      </motion.div>
      <Parade />
    </header>
  )
}

function Work() {
  return (
    <section className="work" id="work">
      <div className="lead">
        <h2>Four projects, four folk prints</h2>
        <p>
          Vietnamese prints are often hung as a set of tall panels, side by side. Pick a panel: its print is
          pressed one ink at a time, then turns over to show the real app.
        </p>
      </div>
      <Wall />
    </section>
  )
}

const tools = [
  ['On the page', 'React, Next.js, TypeScript, Tailwind CSS, Motion'],
  ['On the phone', 'React Native, Expo'],
  ['Behind it', 'Node.js, Express, Supabase, MongoDB'],
  ['In real time', 'Socket.IO, WebRTC'],
]

function About() {
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  const x = useTransform(p, [0.05, 0.5, 0.95], ['70%', '0%', '-8%'])
  const y = useTransform(p, [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8], [0, -34, 0, -34, 0, -34, 0, -34])
  const rotate = useTransform(p, [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8], [2, -3, 2, -3, 0, -3, 2, -3])
  return (
    <section className="about" id="about" ref={ref}>
      <div className="words">
        <h2>I like software that puts people in the same room</h2>
        <p>
          A free stool at someone’s lunch table, a game for two, a shared film night: my projects start with the
          people who will use them. I work across the whole stack, from websites and
          phone apps to the servers behind them, usually in React and TypeScript.
        </p>
        <dl>
          {tools.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figure>
        <motion.img
          src="./art/s-giong.webp"
          loading="lazy"
          alt="Thánh Gióng riding his iron horse and swinging bamboo"
          style={still ? undefined : { x, y, rotate }}
          draggable={false}
        />
        <figcaption>
          <b lang="vi">Thánh Gióng</b>, the village boy who grew into a giant overnight, pulled up bamboo and
          rode an iron horse to defend his home.
        </figcaption>
      </figure>
    </section>
  )
}

const credits = [
  ['Đám cưới chuột', 'photo by Daderot, CC0', "Mice%27s_wedding,_Dong_Ho_picture,_paper_-_Vietnam_National_Museum_of_Fine_Arts_-_Hanoi,_Vietnam_-_DSC05290.JPG"],
  ['Gà đàn', 'photo by Daderot, CC0', 'Rooster_and_hen,_Dong_Ho_picture,_paper_-_Vietnam_National_Museum_of_Fine_Arts_-_Hanoi,_Vietnam_-_DSC05287.JPG'],
  ['Ngũ hổ', 'CC0', 'Five_tigers%2C_Hang_Trong_painting%2C_Hanoi%2C_paper%2C_view_3_-_Vietnam_National_Museum_of_Fine_Arts_-_Hanoi%2C_Vietnam_-_DSC05284.JPG'],
  ['Lợn đàn', 'public domain', 'L%E1%BB%A3n_%C3%A2m_d%C6%B0%C6%A1ng.JPG'],
  ['Thánh Gióng', 'public domain', 'Tranh_%C4%90%C3%B4ng_H%E1%BB%93_v%E1%BA%BD_Ph%C3%B9_%C4%90%E1%BB%95ng_Thi%C3%AAn_V%C6%B0%C6%A1ng.jpg'],
]

function Footer() {
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref)
  return (
    <footer id="contact" ref={ref}>
      <div className="bye">
        <h2 lang="vi">Cảm ơn!</h2>
        <p>Thanks for walking with the procession. If you have something people should do together, I’d like to hear about it.</p>
        <a className="btn" href={linkedin}>Find me on LinkedIn</a>
      </div>
      <motion.img
        className="nap"
        src="./art/s-cat.webp"
        alt=""
        loading="lazy"
        animate={{ scaleY: seen ? [1, 1.025, 1] : 1 }}
        transition={seen ? { duration: 3.4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
      />
      <div className="credits">
        <p>
          The artwork is from Vietnamese folk prints, separated into ink layers for this site.{' '}
          <a href="https://hub.catalogit.app/uta-fine-art-collections/folder/entry/cf43ea40-e5fb-11ed-be0b-1b7868f3bc8d" lang="vi">Hứng dừa</a>{' '}
          is from the University of Texas at Arlington’s Fine Art Collections. The rest are from Wikimedia Commons:{' '}
          {credits.map(([n, l, f], i) => (
            <span key={n}>
              <a href={`https://commons.wikimedia.org/wiki/File:${f}`} lang="vi">{n}</a> ({l}){i < credits.length - 1 ? ', ' : '.'}
            </span>
          ))}
        </p>
        <a href="#top">Back to the top</a>
      </div>
    </footer>
  )
}

export default function App() {
  // Plays on every fresh visit, except for links straight to a section or reduced motion.
  const [intro, setIntro] = useState(
    () => !location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const done = useCallback(() => setIntro(false), [])
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{intro && <Intro key="intro" onDone={done} />}</AnimatePresence>
      <Hero go={!intro} />
      <main>
        <Work />
        <About />
      </main>
      <Footer />
    </MotionConfig>
  )
}
