import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Check, ExternalLink, ShieldCheck, X } from 'lucide-react'

const Block = ({ title, children }) => (
  <section className="mt-8">
    <h4 className="wide text-lg">{title}</h4>
    {children}
  </section>
)

const IconList = ({ items, icon }) => {
  const Icon = icon
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed"><Icon size={17} className="mt-1 shrink-0 text-accent-text" aria-hidden="true" />{item}</li>
      ))}
    </ul>
  )
}

// Native <dialog>: focus trapping and Escape come from the browser.
// On wide screens the screenshot and the text scroll separately; on small
// screens the whole dialog scrolls.
const ProjectModal = ({ project, onClose }) => {
  const dialogRef = useRef(null)
  const { title, category, image, description, steps, features, safeguards, technologies, demoUrl } = project

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.showModal()
    return () => { document.body.style.overflow = previous }
  }, [])

  return createPortal(
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
      aria-labelledby="project-modal-title"
      className="popup m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-6xl overflow-y-auto rounded-2xl border border-line bg-page text-ink backdrop:bg-black/70 lg:overflow-hidden"
    >
      <div className="flex flex-col p-5 sm:p-8 lg:max-h-[90vh]">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 font-medium text-accent-text">{category}</p>
            <h3 id="project-modal-title" className="wide text-2xl sm:text-3xl">{title}</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close details" className="icon-btn shrink-0"><X size={20} /></button>
        </div>

        <div className="grid min-h-0 gap-8 lg:h-[62vh] lg:grid-cols-2 lg:grid-rows-1">
          <div tabIndex={0} role="group" aria-label={`${title} screenshots`} className="popup-scroll max-h-80 overflow-y-auto rounded-xl border border-line lg:max-h-none">
            <img src={image} alt={`${title} screenshots`} className="block h-auto w-full" />
          </div>
          <div tabIndex={0} role="group" aria-label={`${title} details`} className="popup-scroll lg:overflow-y-auto lg:pr-5">
            <p className="leading-relaxed text-soft">{description}</p>
            {steps && (
              <Block title="How it works">
                <ol className="mt-4 space-y-3">
                  {steps.map((step, i) => (
                    <li key={step} className="flex gap-3 leading-relaxed"><span aria-hidden="true" className="wide w-4 shrink-0 text-accent-text">{i + 1}</span>{step}</li>
                  ))}
                </ol>
              </Block>
            )}
            {features && <Block title="Main features"><IconList items={features} icon={Check} /></Block>}
            {safeguards && <Block title="Safety and control"><IconList items={safeguards} icon={ShieldCheck} /></Block>}
            <Block title="Built with">
              <ul className="mt-4 flex flex-wrap gap-2">
                {technologies.map((tech) => <li key={tech} className="rounded-md bg-panel px-3 py-1 text-sm">{tech}</li>)}
              </ul>
            </Block>
            {demoUrl && (
              <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-8">Visit website <ExternalLink size={16} /></a>
            )}
          </div>
        </div>
      </div>
    </dialog>,
    document.body
  )
}

export default ProjectModal
