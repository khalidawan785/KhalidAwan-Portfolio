import { sectionIcons } from './icons'
import { NAV_LINKS } from '../../utils/constants'

// Pill label, heading with a green second half, then the content
const Section = ({ id, title, accent, children }) => {
  const Icon = sectionIcons[id]
  return (
    <section id={id} className="section">
      <p className="tag"><Icon size={14} aria-hidden="true" />{NAV_LINKS.find((link) => link.id === id).label}</p>
      <h2 className="title">{title} <span className="text-accent">{accent}</span></h2>
      {children}
    </section>
  )
}

export default Section
