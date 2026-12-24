import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react'
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants'

const links = [
  { icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
  { icon: Github, href: SOCIAL_LINKS.github, label: 'GitHub' },
  { icon: MessageCircle, href: SOCIAL_LINKS.whatsapp, label: 'WhatsApp' },
  { icon: Mail, href: `mailto:${PERSONAL_INFO.email}`, label: 'Email' },
]

const Socials = ({ dark = false }) => (
  <div className="flex gap-3">
    {links.map((link) => {
      const Icon = link.icon
      return (
        <a key={link.label} href={link.href} aria-label={link.label} target="_blank" rel="noopener noreferrer" className={`icon-btn ${dark ? 'icon-btn-dark' : ''}`}>
          <Icon size={20} />
        </a>
      )
    })}
  </div>
)

export default Socials
