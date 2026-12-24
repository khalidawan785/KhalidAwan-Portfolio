import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { experience } from '../../data/experience'
import { Hook } from '../ui/Doodles'

const Experience = () => {
  const [index, setIndex] = useState(0)
  const job = experience[index]
  const move = (step) => setIndex((index + step + experience.length) % experience.length)

  return (
    <section id="experience" className="pt-8 lg:pt-16">
      <div className="wrap">
        <h2 className="wide outline-text text-[clamp(3rem,10.5vw,9.6rem)] leading-none">Experience</h2>

        <div className="mt-10 grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-10">
          <div className="flex flex-col">
            <svg viewBox="0 0 104 76" className="w-24 text-accent" fill="currentColor" aria-hidden="true">
              <path d="M0 0h48v46L22 76l2-28H0zM62 8h40v38L80 68l2-22H62z" />
            </svg>
            <p aria-live="polite" className="wide mt-8 min-h-[9.5rem] max-w-[34em] text-lg leading-relaxed sm:text-xl">{job.description}</p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {experience.map(({ company, period }, i) => (
                <li key={company}>
                  <button
                    type="button"
                    aria-pressed={i === index}
                    onClick={() => setIndex(i)}
                    className={`h-full w-full border p-5 text-left transition-colors ${i === index ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'}`}
                  >
                    <span className="block font-semibold">{company}</span>
                    <span className={`mt-1 block text-sm ${i === index ? 'text-night-soft' : 'text-soft'}`}>{period}</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-center gap-4 lg:mt-auto lg:pt-10">
              <button type="button" onClick={() => move(-1)} aria-label="Previous job" className="icon-btn !bg-ink text-white hover:!bg-accent"><ArrowLeft size={20} /></button>
              <button type="button" onClick={() => move(1)} aria-label="Next job" className="icon-btn !bg-ink text-white hover:!bg-accent"><ArrowRight size={20} /></button>
              <Hook className="ml-4" />
            </div>
          </div>

          <div className="flex min-h-[26rem] flex-col justify-end bg-ink p-8 text-white sm:p-12 lg:min-h-[41rem]">
            <p className="text-lg text-night-soft">{job.period}</p>
            <p className="wide mt-4 text-3xl leading-tight sm:text-4xl">{job.company}</p>
            <p className="mt-4 text-lg text-accent">{job.role}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
