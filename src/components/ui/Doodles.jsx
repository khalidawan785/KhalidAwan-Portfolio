import { motion as Motion } from 'motion/react'
import { RiseText } from './Reveal'

// Small hand-drawn accents and shared section heading
export const Squiggle = ({ className = '' }) => (
  <svg viewBox="0 0 120 130" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={`w-24 ${className}`} aria-hidden="true">
    <path d="M6 6c38 10 72 34 76 58 3 20-18 30-26 17-7-12 8-26 24-14 20 15 24 38 18 58" />
    <path d="M36 24c14 5 22 11 26 20M106 78c7 11 8 21 4 31" />
  </svg>
)

export const Hook = ({ className = '' }) => (
  <svg viewBox="0 0 130 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={`w-32 ${className}`} aria-hidden="true">
    <path d="M0 22h128c-9-2-15-9-19-20" />
  </svg>
)

export const SectionTitle = ({ accent, children }) => (
  <div className="w-fit">
    <h2 className="wide title"><RiseText text={children} accent={accent} /></h2>
    <Motion.div
      className="rule"
      aria-hidden="true"
      initial={{ width: '0%' }}
      whileInView={{ width: '62%' }}
      viewport={{ once: true }}
      transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
    />
  </div>
)
