import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { fadeInUp, fadeInLeft, fadeInRight, scaleIn } from '../../utils/animations'

export interface AnimatedSectionProps {
  children: ReactNode
  animation?: 'fade-up' | 'fade-left' | 'fade-right' | 'scale'
  delay?: number
  className?: string
}

const animationMap: Record<string, any> = {
  'fade-up': fadeInUp,
  'fade-left': fadeInLeft,
  'fade-right': fadeInRight,
  'scale': scaleIn,
}

export function AnimatedSection({
  children,
  animation = 'fade-up',
  delay = 0,
  className,
}: AnimatedSectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  const selectedAnimation = animationMap[animation]

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={selectedAnimation}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
