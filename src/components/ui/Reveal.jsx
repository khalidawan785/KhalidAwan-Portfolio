import { Fragment, useRef } from 'react'
import { motion as Motion, useScroll, useSpring, useTransform } from 'motion/react'

const ease = [0.16, 1, 0.3, 1]

// Letters that change colour one after another on hover (see .letters in index.css)
export const Letters = ({ text }) => [...text].map((letter, i) => <span key={i} style={{ '--i': i }}>{letter}</span>)

// Pieces rise out of a mask one after another. Screen readers get plain text.
// `accent` is the word shown in orange.
export const RiseText = ({ text, by = 'word', accent, onLoad = false, delay = 0 }) => {
  const words = text.split(' ')
  const stagger = by === 'letter' ? 0.045 : 0.14
  const play = onLoad ? { animate: 'shown' } : { whileInView: 'shown', viewport: { once: true, amount: 0.6 } }

  return (
    <>
      <span className="sr-only">{text}</span>
      <Motion.span aria-hidden="true" initial="hidden" {...play} transition={{ staggerChildren: stagger, delayChildren: delay }}>
        {words.map((word, w) => (
          <Fragment key={w}>
            {w > 0 && ' '}
            <span className={`rise-mask ${word === accent ? 'text-accent' : ''}`}>
              {(by === 'letter' ? [...word] : [word]).map((piece, i) => (
                <Motion.span
                  key={i}
                  className="letter inline-block"
                  style={{ '--i': i }}
                  variants={{ hidden: { y: '115%', rotate: 5 }, shown: { y: 0, rotate: 0, transition: { duration: 0.9, ease } } }}
                >
                  {piece}
                </Motion.span>
              ))}
            </span>
          </Fragment>
        ))}
      </Motion.span>
    </>
  )
}

export const FadeUp = ({ delay = 0, className, children }) => (
  <Motion.div className={className} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay, ease }}>
    {children}
  </Motion.div>
)

const InkWord = ({ progress, range, accent, children }) => {
  const opacity = useTransform(progress, range, [0.14, 1])
  const y = useTransform(progress, range, [14, 0])
  return <Motion.span style={{ opacity, y }} className={`inline-block ${accent ? 'text-accent' : ''}`}>{children}</Motion.span>
}

// Words fill in from grey to full colour as the paragraph scrolls up the screen
export const ScrollInk = ({ text, accents, className }) => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.5'] })
  // The spring smooths out the steps of a mouse wheel
  const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 24, restDelta: 0.001 })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <Fragment key={i}>
            <InkWord progress={progress} range={[i / words.length, (i + 1) / words.length]} accent={accents.includes(word.replace(/[.,]/g, ''))}>{word}</InkWord>{' '}
          </Fragment>
        ))}
      </span>
    </p>
  )
}
