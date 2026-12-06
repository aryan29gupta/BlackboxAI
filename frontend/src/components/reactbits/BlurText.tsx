import { motion, useReducedMotion } from 'framer-motion'

interface BlurTextProps {
  text: string
  className?: string
  delay?: number
}

/**
 * Staggered blur-in text reveal inspired by React Bits BlurText.
 * Source: https://reactbits.dev/text-animations/blur-text
 */
export default function BlurText({ text, className = '', delay = 0 }: BlurTextProps) {
  const prefersReducedMotion = useReducedMotion()
  const words = text.split(' ')

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={`inline-flex flex-wrap justify-center gap-x-[0.28em] ${className}`}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, filter: 'blur(8px)', y: 12 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{
            duration: 0.45,
            delay: delay + idx * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}
