import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ArrowUpRight } from 'lucide-react'
import { categories, projects } from '../../data/projects'
import { scrollToSection } from '../../utils/smoothScroll'
import { onShowProjects } from '../../utils/showProjects'
import { SectionTitle, Squiggle } from '../ui/Doodles'
import ProjectCard from '../ui/ProjectCard'
import ProjectModal from '../ui/ProjectModal'

const FIRST_VIEW = 5
// Mix of automation tools and client websites to open with
const FEATURED = [105, 1, 101, 11, 3]
const ordered = [
  ...FEATURED.map((id) => projects.find((p) => p.id === id)),
  ...projects.filter((p) => !FEATURED.includes(p.id)),
]

// Rows alternate between two wide shots and three narrow ones
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-4', 'lg:col-span-4', 'lg:col-span-4']

const Projects = () => {
  const [category, setCategory] = useState('All')
  const [showAll, setShowAll] = useState(false)
  const [openProject, setOpenProject] = useState(null)
  const sectionRef = useRef(null)
  // Render the new cards first, so the scroll starts from the new page height
  useEffect(() => onShowProjects((name) => {
    flushSync(() => { setCategory(name); setShowAll(true) })
    scrollToSection(sectionRef.current)
  }), [])

  const matching = category === 'All' ? ordered : ordered.filter((p) => p.category === category)
  const visible = showAll ? matching : matching.slice(0, FIRST_VIEW)

  return (
    <section ref={sectionRef} id="projects" className="section bg-ink text-white">
      <div className="wrap relative">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionTitle accent="Project">Latest Project</SectionTitle>
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-x-2 gap-y-2">
            {categories.map((name, i) => (
              <span key={name} className="flex gap-2 text-night-soft">
                {i > 0 && <span aria-hidden="true">/</span>}
                <button
                  type="button"
                  aria-pressed={category === name}
                  onClick={() => { setCategory(name); setShowAll(false) }}
                  className={`font-semibold underline-offset-4 ${category === name ? 'text-accent underline' : 'hover:text-white'}`}
                >
                  {name}
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {visible.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              onDetails={() => setOpenProject(project)}
              className={`h-72 ${spans[i % 5]} ${i % 5 < 2 ? 'lg:h-[30rem]' : 'lg:h-[27rem]'}`}
            />
          ))}
        </div>

        <div className="mt-16 flex min-h-[9.4rem] justify-center">
          {matching.length > visible.length && (
            <button type="button" onClick={() => setShowAll(true)} className="disc border border-night-line">View All <ArrowUpRight size={18} /></button>
          )}
        </div>
        <Squiggle className="absolute bottom-8 right-0 hidden rotate-90 lg:block" />
      </div>
      {openProject && <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />}
    </section>
  )
}

export default Projects
