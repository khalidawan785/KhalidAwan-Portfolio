import { useRef, useState } from 'react'
import { projects } from '../../data/projects'
import ProjectModal from '../ui/ProjectModal'
import Section from '../ui/Section'

// Open with a mix of automation tools and client websites
const FEATURED = [105, 1, 101, 11, 3]
const ordered = [
  ...FEATURED.map((id) => projects.find((p) => p.id === id)),
  ...projects.filter((p) => !FEATURED.includes(p.id)),
]

// Hovering scrolls the full-page screenshot inside its frame
const Project = ({ project, wide, onOpen }) => {
  const imgRef = useRef(null)
  const [shift, setShift] = useState(0)
  const scrollDown = () => {
    const img = imgRef.current
    setShift(Math.max(0, img.offsetHeight - img.parentElement.offsetHeight))
  }

  return (
    <article className={wide ? 'sm:col-span-2' : ''}>
      <button type="button" onClick={onOpen} onMouseEnter={scrollDown} onMouseLeave={() => setShift(0)} className="group block w-full text-left">
        <span className={`relative block h-64 overflow-hidden rounded-[1.8rem] bg-panel ${wide ? 'sm:h-[25rem]' : 'sm:h-[23rem]'}`}>
          <img
            ref={imgRef}
            src={project.image}
            alt=""
            loading="lazy"
            className={wide ? 'block w-full' : 'block w-full sm:w-[150%] sm:max-w-none'}
            style={{
              transform: `translateY(-${shift}px)`,
              transition: shift ? `transform ${Math.max(2, shift / 350)}s linear` : 'transform .8s cubic-bezier(.16,1,.3,1)',
            }}
          />
          <span className="absolute inset-x-5 bottom-5 flex flex-wrap gap-2.5">
            {project.technologies.slice(0, wide ? 3 : 2).map((tech) => (
              <span key={tech} className="rounded-full bg-white px-5 py-2 text-sm font-normal text-black shadow-md">{tech}</span>
            ))}
          </span>
        </span>
        <span className="mt-6 inline-block text-xl underline-offset-8 group-hover:underline sm:text-2xl">{project.title}</span>
      </button>
    </article>
  )
}

const Portfolio = () => {
  const [showAll, setShowAll] = useState(false)
  const [open, setOpen] = useState(null)
  const visible = showAll ? ordered : ordered.slice(0, 5)

  return (
    <Section id="portfolio" title="Featured" accent="Projects">
      <div className="mt-9 grid gap-x-6 gap-y-14 sm:grid-cols-2">
        {visible.map((project, i) => (
          <Project key={project.id} project={project} wide={![1, 2].includes(i % 5)} onOpen={() => setOpen(project)} />
        ))}
      </div>
      {!showAll && <button type="button" onClick={() => setShowAll(true)} className="btn mt-14">Show all {ordered.length} projects</button>}
      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </Section>
  )
}

export default Portfolio
