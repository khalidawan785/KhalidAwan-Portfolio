import { useRef, useState } from 'react'

// Hovering scrolls the full-page screenshot inside its frame
const ProjectCard = ({ project, onDetails, className = '' }) => {
  const { title, image, category } = project
  const imgRef = useRef(null)
  const [shift, setShift] = useState(0)

  const scrollDown = () => {
    const img = imgRef.current
    setShift(Math.max(0, img.offsetHeight - img.closest('button').offsetHeight))
  }

  return (
    <button
      type="button"
      onClick={onDetails}
      onMouseEnter={scrollDown}
      onMouseLeave={() => setShift(0)}
      className={`shot relative block w-full overflow-hidden bg-[#1c1c1c] text-left ${className}`}
    >
      <figure>
        <img
          ref={imgRef}
          src={image}
          alt=""
          loading="lazy"
          className="block h-auto w-full"
          style={{
            transform: `translateY(-${shift}px)`,
            transition: shift ? `transform ${Math.max(2, shift / 350)}s linear` : 'transform .8s cubic-bezier(.16,1,.3,1)',
          }}
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-ink/90 px-6 py-4 text-white">
          <span className="wide block text-xl">{title}</span>
          <span className="text-accent">{category}</span>
        </figcaption>
      </figure>
    </button>
  )
}

export default ProjectCard
