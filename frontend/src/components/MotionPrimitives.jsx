import { motion } from 'framer-motion'
import { useMotionConfig } from '../hooks/useMotionConfig'

export function FadeIn({ children, className = '', delay = 0, as = 'div' }) {
  const { shouldReduceMotion } = useMotionConfig()
  const Component = motion[as] || motion.div

  if (shouldReduceMotion) {
    const PlainTag = as
    return <PlainTag className={className}>{children}</PlainTag>
  }

  return (
    <Component
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Component>
  )
}

export function ImageReveal({ children, className = '', delay = 0 }) {
  const { shouldReduceMotion } = useMotionConfig()

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.025 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
