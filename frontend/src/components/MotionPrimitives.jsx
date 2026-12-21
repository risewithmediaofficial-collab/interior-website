import { motion, useScroll, useSpring } from 'framer-motion'
import { useMotionConfig } from '../hooks/useMotionConfig'

export function ScrollProgressBar() {
  const { shouldReduceMotion } = useMotionConfig()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  if (shouldReduceMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#2B3990] via-[#4A90D9] to-[#2B3990]"
    />
  )
}

export function FadeIn({ children, className = '', delay = 0, as = 'div', immediate = false }) {
  const { shouldReduceMotion } = useMotionConfig()
  const Component = motion[as] || motion.div

  if (shouldReduceMotion) {
    const PlainTag = as
    return <PlainTag className={className}>{children}</PlainTag>
  }

  if (immediate) {
    return (
      <Component
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </Component>
    )
  }

  return (
    <Component
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Component>
  )
}

export function TextReveal({ children, className = '', delay = 0, immediate = false }) {
  const { shouldReduceMotion } = useMotionConfig()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function ImageReveal({ children, className = '', delay = 0 }) {
  const { shouldReduceMotion } = useMotionConfig()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
