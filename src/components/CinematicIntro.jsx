import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { SkipForward } from 'lucide-react'

const characters = Array.from('SANA BHATT')
const flightPaths = [
  [-0.74, -0.62, -1, -104, 76, -24],
  [0.12, 0.84, 0.6, 82, -96, 18],
  [-0.5, 0.72, -0.4, -78, 114, -35],
  [0.78, -0.52, 1, 108, 72, 30],
  [-0.1, -0.86, -0.7, -96, -118, -14],
  [0.84, 0.58, 0.8, 118, 92, 32],
  [-0.66, -0.78, -0.4, -108, -54, -28],
  [0.32, 0.88, 0.9, 94, 120, 21],
  [-0.84, 0.24, -0.8, -122, 42, -38],
  [0.62, -0.78, 0.7, 86, -112, 26]
]

function CinematicIntro({ onFinish }) {
  const reduceMotion = useReducedMotion()
  const skipButtonRef = useRef(null)
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    skipButtonRef.current?.focus({ preventScroll: true })
    const nameImpact = window.setTimeout(() => setPhase(1), reduceMotion ? 80 : 1700)
    const taglineReveal = window.setTimeout(() => setPhase(2), reduceMotion ? 180 : 2110)
    const autoFinish = window.setTimeout(onFinish, reduceMotion ? 1350 : 3900)
    const onKeyDown = event => {
      if (event.key === 'Escape') onFinish()
      if (event.key === 'Tab') {
        event.preventDefault()
        skipButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(nameImpact)
      window.clearTimeout(taglineReveal)
      window.clearTimeout(autoFinish)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onFinish, reduceMotion])

  const particles = Array.from({ length: 22 }, (_, index) => ({
    left: `${(index * 47 + 13) % 100}%`,
    top: `${(index * 67 + 7) % 100}%`,
    animationDelay: `${-((index % 8) * 0.7)}s`,
    animationDuration: `${7 + (index % 6)}s`
  }))

  return <motion.div
    className="cinematic-intro"
    role="dialog"
    aria-modal="true"
    aria-label="Cinematic introduction for Sana Bhatt"
    initial={reduceMotion ? false : { opacity: 1 }}
    animate={{ opacity: 1 }}
    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.035, filter: 'blur(13px)' }}
    transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
  >
    <div className="cinematic-spotlight" aria-hidden="true"/>
    <div className="cinematic-vignette" aria-hidden="true"/>
    <div className="cinematic-particles" aria-hidden="true">
      {particles.map((particle, index) => <i key={index} style={particle}/>)}
    </div>
    <AnimatePresence>
      {phase === 1 && <motion.div
        className="cinematic-impact"
        key="impact"
        initial={{ opacity: 0, scale: 0.18 }}
        animate={{ opacity: [0, 0.8, 0], scale: [0.18, 1.15, 1.8] }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.85, ease: 'easeOut' }}
        style={{ x: '-50%', y: '-50%' }}
        aria-hidden="true"
      />}
    </AnimatePresence>

    <button className="cinematic-skip" type="button" ref={skipButtonRef} onClick={onFinish}>
      Skip intro <SkipForward size={15}/>
    </button>

    <div className="cinematic-center">
      <motion.div
        className="cinematic-title-lockup"
        animate={phase >= 1 && !reduceMotion ? { scale: [1, 1.14, 0.96, 1] } : { scale: 1 }}
        transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.h1
          className="cinematic-name"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.72 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Sana Bhatt"
        >
          {characters.map((character, index) => {
            const [x, y, z, rotateX, rotateY, rotateZ] = flightPaths[index]
            const distanceX = typeof window === 'undefined' ? 0 : window.innerWidth * x
            const distanceY = typeof window === 'undefined' ? 0 : window.innerHeight * y
            return <motion.span
              className="cinematic-letter"
              key={`${character}-${index}`}
              aria-hidden="true"
              initial={reduceMotion ? false : {
                opacity: 0,
                x: distanceX,
                y: distanceY,
                z: window.innerWidth * z,
                rotateX,
                rotateY,
                rotateZ,
                scale: 0.12,
                filter: 'blur(20px)'
              }}
              animate={{ opacity: 1, x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1, filter: 'blur(0px)' }}
              transition={reduceMotion ? { duration: 0 } : {
                default: { type: 'spring', stiffness: 92, damping: 14, mass: 0.72, delay: 0.35 + index * 0.055 },
                filter: { type: 'tween', duration: 0.42, ease: 'easeOut', delay: 0.35 + index * 0.055 }
              }}
            >
              {character === ' ' ? '\u00a0' : character}
            </motion.span>
          })}
        </motion.h1>
      </motion.div>

      <AnimatePresence>
        {phase >= 2 && <motion.div
          className="cinematic-intro-copy"
          key="intro-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 28, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -14, filter: 'blur(5px)' }}
          transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="cinematic-rule"/>
          <p className="cinematic-tagline">THE MIND BEHIND INTELLIGENT INNOVATION.</p>
          <p className="cinematic-roles">
            <span>AI/ML ENGINEER</span><i/>
            <span>GENERATIVE AI DEVELOPER</span><i/>
            <span>SOFTWARE DEVELOPER</span>
          </p>
        </motion.div>}
      </AnimatePresence>
    </div>
    <div className="cinematic-index" aria-hidden="true"><span>SB</span> / INTRODUCTION <i/></div>
  </motion.div>
}

export default CinematicIntro
