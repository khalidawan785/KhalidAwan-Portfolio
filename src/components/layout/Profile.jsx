import { Github, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react'
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants'

const links = [
  { icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
  { icon: Github, href: SOCIAL_LINKS.github, label: 'GitHub' },
  { icon: MessageCircle, href: SOCIAL_LINKS.whatsapp, label: 'WhatsApp' },
  { icon: Phone, href: `tel:${PERSONAL_INFO.phone.replaceAll(' ', '')}`, label: 'Phone' },
]

const Profile = () => (
  <aside aria-label="Profile" className="profile card p-7 text-center 2xl:p-12 [@media(max-height:760px)]:p-6">
    <div className="flex items-center justify-between gap-4 text-left">
      <p className="text-4xl font-medium tracking-tight">Khalid</p>
      <p className="text-right text-sm font-normal leading-relaxed">Web Developer<br />& AI Automation</p>
    </div>
    <img src="/images/khalid-face.webp" alt="Khalid Awan" width="880" height="744" className="mt-6 w-full rounded-[1.8rem] grayscale" />
    <p className="mt-9 break-words text-lg leading-relaxed 2xl:text-xl [@media(max-height:760px)]:mt-5">
      <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-accent">{PERSONAL_INFO.email}</a><br />
      Based in {PERSONAL_INFO.location}
    </p>
    <p className="mt-6 text-sm text-soft [@media(max-height:760px)]:mt-3">© {new Date().getFullYear()} Khalid Awan</p>
    <div className="mt-6 flex justify-center gap-2.5 [@media(max-height:760px)]:mt-4">
      {links.map((link) => {
        const Icon = link.icon
        return <a key={link.label} href={link.href} aria-label={link.label} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="icon-btn"><Icon size={17} /></a>
      })}
    </div>
    <a href="#contact" className="btn mt-7 w-full [@media(max-height:760px)]:mt-5"><Mail size={19} /> Hire me!</a>
  </aside>
)

export default Profile
