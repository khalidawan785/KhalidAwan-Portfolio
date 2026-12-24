import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'motion/react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { experience } from '../../data/experience'
import { automationProjects } from '../../data/projects'
import { Hook } from '../ui/Doodles'
import ProjectModal from '../ui/ProjectModal'
import { FadeUp, RiseText } from '../ui/Reveal'

const ease = [0.16, 1, 0.3, 1]

// On hover the outline letters turn orange one by one, then black one by one
const SweepTitle = ({ text }) => {
  const [step, setStep] = useState(0)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  const start = () => { setStep(1); timer.current = setTimeout(() => setStep(2), 750) }
  const stop = () => { clearTimeout(timer.current); setStep(0) }

  return (
    <h2 data-step={step} onMouseEnter={start} onMouseLeave={stop} className="sweep wide outline-text w-fit text-[clamp(3rem,10.5vw,9.6rem)] leading-none">
      <RiseText text={text} by="letter" />
    </h2>
  )
}

// What each bot does, in short. The full feature list opens in the dialog.
const Bots = () => {
  const [open, setOpen] = useState(null)
  return (
    <div id="bots" className="scroll-mt-28 pt-20 lg:pt-28">
      <h3 className="wide text-3xl sm:text-4xl lg:text-5xl"><RiseText text="Bots I have built" accent="Bots" /></h3>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {automationProjects.map((bot, i) => (
          <li key={bot.id}>
            <FadeUp delay={(i % 4) * 0.08} className="h-full">
              <article className="flip flex h-full flex-col border border-line p-6">
                <h4 className="wide text-xl leading-tight">{bot.title}</h4>
                <p className="mt-3 text-soft">{bot.description}</p>
                <ul className="mb-6 mt-5 space-y-2.5 text-sm text-soft">
                  {bot.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex gap-2.5"><span aria-hidden="true" className="flip-dot mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b5b5b5]" />{feature}</li>
                  ))}
                </ul>
                <p className="mt-auto text-sm font-semibold">{bot.technologies.join(', ')}</p>
                <button type="button" onClick={() => setOpen(bot)} aria-label={`Details of ${bot.title}`} className="btn btn-line mt-5 !min-h-11">Full details</button>
              </article>
            </FadeUp>
          </li>
        ))}
      </ul>
      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </div>
  )
}

const Experience = () => {
  const [index, setIndex] = useState(0)
  const job = experience[index]
  const move = (step) => setIndex((index + step + experience.length) % experience.length)

  return (
    <section id="experience" className="pt-8 lg:pt-16">
      <div className="wrap">
        <SweepTitle text="Experience" />

        <div className="mt-10 grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-10">
          <div className="flex flex-col">
            <svg viewBox="0 0 104 76" className="w-24 text-accent" fill="currentColor" aria-hidden="true">
              <path d="M0 0h48v46L22 76l2-28H0zM62 8h40v38L80 68l2-22H62z" />
            </svg>
            <p aria-live="polite" className="wide mt-8 min-h-[9.5rem] max-w-[34em] text-lg leading-relaxed sm:text-xl">{job.description}</p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {experience.map(({ company, period }, i) => (
                <li key={company} className={i === experience.length - 1 && i % 2 === 0 ? 'sm:col-span-2' : ''}>
                  <button
                    type="button"
                    aria-pressed={i === index}
                    onClick={() => setIndex(i)}
                    className={`flip h-full w-full border p-5 text-left ${i === index ? 'border-ink bg-ink text-white' : 'border-line'}`}
                  >
                    <span className="block font-semibold">{company}</span>
                    <span className={`mt-1 block text-sm ${i === index ? 'text-night-soft' : 'text-soft'}`}>{period}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-center gap-4 lg:mt-auto lg:pt-10">
              <button type="button" onClick={() => move(-1)} aria-label="Previous job" className="icon-btn !bg-ink text-white hover:!text-accent"><ArrowLeft size={20} /></button>
              <button type="button" onClick={() => move(1)} aria-label="Next job" className="icon-btn !bg-ink text-white hover:!text-accent"><ArrowRight size={20} /></button>
              <Hook className="ml-4" />
            </div>
          </div>

          <div className="relative min-h-[30rem] overflow-hidden bg-ink text-white lg:min-h-[41rem]">
            <AnimatePresence initial={false}>
              <Motion.div
                key={job.company}
                className="absolute inset-0 flex flex-col bg-ink"
                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                exit={{ opacity: 0.99 }}
                transition={{ duration: 0.8, ease }}
              >
                <div className="min-h-0 flex-1 overflow-hidden">
                  <Motion.img
                    src={job.image}
                    alt={job.imageAlt ?? `${job.company} on LinkedIn`}
                    className="h-full w-full object-cover object-left-top"
                    initial={{ scale: 1.12 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.1, ease }}
                  />
                </div>
                <div className="p-8 sm:px-10">
                  <p className="text-lg text-night-soft">{job.period}</p>
                  <p className="wide mt-3 text-2xl leading-tight sm:text-3xl">{job.company}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-lg">
                    <p className="text-accent">{job.role}</p>
                    {job.link
                      ? <a href={job.link.href} className="flex items-center gap-1 underline underline-offset-4 hover:text-accent">{job.link.label} <ArrowDown size={18} /></a>
                      : <a href={job.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 underline underline-offset-4 hover:text-accent">LinkedIn <ArrowUpRight size={18} /></a>}
                  </div>
                </div>
              </Motion.div>
            </AnimatePresence>
          </div>
        </div>
        <Bots />
      </div>
    </section>
  )
}

export default Experience
