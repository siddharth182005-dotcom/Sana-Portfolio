import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

const ease = [0.22, 1, 0.36, 1]

const revealVariants = {
  rise: {
    hidden: { opacity: 0, y: '0.65em', filter: 'blur(7px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease } }
  },
  slide: {
    hidden: { opacity: 0, x: -24, filter: 'blur(5px)' },
    visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.75, ease } }
  },
  flip: {
    hidden: { opacity: 0, y: '0.45em', rotateX: -78, filter: 'blur(8px)' },
    visible: { opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } }
  },
  mask: {
    hidden: { opacity: 0, y: '0.8em', rotateX: -38, filter: 'blur(7px)' },
    visible: { opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease } }
  },
  blur: {
    hidden: { opacity: 0, y: 11, filter: 'blur(10px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.85, ease } }
  }
}

const splitCharacter = {
  hidden: { opacity: 0, y: '110%', rotateX: -88, rotateY: -24, scale: 0.78, filter: 'blur(9px)' },
  visible: { opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.8, ease } }
}

function addDelay(variants, delay) {
  return {
    ...variants,
    visible: {
      ...variants.visible,
      transition: { ...variants.visible.transition, delay }
    }
  }
}

export function SplitTextReveal({ text, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion()
  const variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.045, delayChildren: delay } }
  }
  return <motion.span
    className={`split-text-reveal ${className}`.trim()}
    role="text"
    aria-label={text}
    initial={reduceMotion ? false : 'hidden'}
    animate="visible"
    variants={variants}
  >
    <span aria-hidden="true">{Array.from(text).map((character, index) => <motion.span className="split-text-character" key={`${character}-${index}`} variants={splitCharacter}>{character === ' ' ? '\u00a0' : character}</motion.span>)}</span>
  </motion.span>
}

export function RotatingText({ phrases, interval = 2600, className = '' }) {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const activePhrase = phrases[index] || phrases[0] || ''

  useEffect(() => {
    if (reduceMotion || phrases.length < 2) return undefined
    const timer = window.setInterval(() => setIndex(current => (current + 1) % phrases.length), interval)
    return () => window.clearInterval(timer)
  }, [interval, phrases.length, reduceMotion])

  return <span className={`rotating-text-window ${className}`.trim()} role="text" aria-label={phrases.join(', ')}>
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        className="rotating-text-phrase"
        key={activePhrase}
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, y: '110%', rotateX: -84, scale: 0.9, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1, filter: 'blur(0px)' }}
        exit={reduceMotion ? undefined : { opacity: 0, y: '-90%', rotateX: 78, scale: 0.94, filter: 'blur(8px)' }}
        transition={{ duration: reduceMotion ? 0 : 0.68, ease }}
      >
        <GradientText>{activePhrase}</GradientText>
      </motion.span>
    </AnimatePresence>
  </span>
}

export function TypewriterText({ text, className = '', stepMs = 48, initialDelay = 280 }) {
  const [visibleText, setVisibleText] = useState('')

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer
    let cancelled = false
    let position = 0

    const finish = () => {
      window.clearTimeout(timer)
      setVisibleText(text)
    }

    const typeNext = () => {
      if (cancelled) return
      position += 1
      setVisibleText(text.slice(0, position))
      if (position < text.length) timer = window.setTimeout(typeNext, stepMs)
    }

    if (preference.matches) finish()
    else timer = window.setTimeout(typeNext, initialDelay)

    const handlePreferenceChange = event => {
      if (event.matches) finish()
    }
    preference.addEventListener('change', handlePreferenceChange)

    return () => {
      cancelled = true
      window.clearTimeout(timer)
      preference.removeEventListener('change', handlePreferenceChange)
    }
  }, [initialDelay, stepMs, text])

  return <span className={`typewriter-text ${className}`.trim()} role="text" aria-label={text}>
    <span aria-hidden="true">{visibleText}<i className="typewriter-cursor"/></span>
  </span>
}

export function ScrollRevealText({ children, className = '', variant = 'rise', delay = 0, block = false }) {
  const reduceMotion = useReducedMotion()
  const effect = addDelay(revealVariants[variant] || revealVariants.rise, delay)
  const isPlainText = typeof children === 'string'

  if (isPlainText) {
    const words = children.split(/(\s+)/)
    return <motion.span
      className={`scroll-reveal-text${block ? ' scroll-reveal-text-block' : ''} ${className}`.trim()}
      initial={reduceMotion ? false : 'hidden'}
      animate={reduceMotion ? 'visible' : undefined}
      whileInView={reduceMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.55 }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.035, delayChildren: delay } } }}
    >
      {words.map((word, index) => /^\s+$/.test(word)
        ? word
        : <motion.span className="scroll-reveal-word" key={`${word}-${index}`} variants={effect}>{word}</motion.span>)}
    </motion.span>
  }

  return <motion.span
    className={`scroll-reveal-text${block ? ' scroll-reveal-text-block' : ''} ${className}`.trim()}
    initial={reduceMotion ? false : 'hidden'}
    animate={reduceMotion ? 'visible' : undefined}
    whileInView={reduceMotion ? undefined : 'visible'}
    viewport={{ once: true, amount: 0.55 }}
    variants={effect}
  >
    {children}
  </motion.span>
}

export function AnimatedText({ children, className = '', variant = 'rise', delay = 0 }) {
  const reduceMotion = useReducedMotion()
  const variants = addDelay(revealVariants[variant] || revealVariants.rise, delay)
  return <motion.span
    className={`animated-text ${className}`.trim()}
    initial={reduceMotion ? false : 'hidden'}
    animate={reduceMotion ? 'visible' : undefined}
    whileInView={reduceMotion ? undefined : 'visible'}
    viewport={{ once: true, amount: 0.7 }}
    variants={variants}
  >
    {children}
  </motion.span>
}

export function GradientText({ children, className = '' }) {
  return <span className={`gradient-text ${className}`.trim()}>{children}</span>
}

export function MagneticText({ children, className = '', strength = 0.035 }) {
  const reduceMotion = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 180, damping: 18, mass: 0.25 })
  const springY = useSpring(y, { stiffness: 180, damping: 18, mass: 0.25 })

  const handlePointerMove = event => {
    if (reduceMotion || event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - bounds.left - bounds.width / 2) * strength)
    y.set((event.clientY - bounds.top - bounds.height / 2) * strength)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return <motion.span
    className={`magnetic-text ${className}`.trim()}
    style={{ x: springX, y: springY }}
    onPointerMove={handlePointerMove}
    onPointerLeave={reset}
  >
    {children}
  </motion.span>
}
