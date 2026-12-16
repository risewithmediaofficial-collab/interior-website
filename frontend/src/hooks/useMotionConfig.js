import { useReducedMotion } from 'framer-motion'

export function useMotionConfig() {
  const shouldReduceMotion = useReducedMotion()

  return {
    shouldReduceMotion,
    fadeInUp: shouldReduceMotion
      ? { initial: { opacity: 1, y: 0 }, whileInView: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
        },
    imageReveal: shouldReduceMotion
      ? { initial: { opacity: 1, scale: 1 }, whileInView: { opacity: 1, scale: 1 } }
      : {
          initial: { opacity: 0, scale: 1.03 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
        },
  }
}
