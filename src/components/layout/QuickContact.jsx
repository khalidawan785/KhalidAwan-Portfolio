import { useEffect, useState } from 'react'
import { FileText, House, Mail, MessageCircle, Phone } from 'lucide-react'
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants'

const phone = `tel:${PERSONAL_INFO.phone.replaceAll(' ', '')}`
const email = `mailto:${PERSONAL_INFO.email}`
const whatsapp = (text) => `${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(text)}`
const newTab = { target: '_blank', rel: 'noopener noreferrer' }

const chat = { label: 'Chat', icon: MessageCircle, href: whatsapp('Hi Khalid, I saw your portfolio and have a question.'), ...newTab }

const side = [
  { label: 'Call', icon: Phone, href: phone },
  { label: 'Email', icon: Mail, href: email },
  chat,
]
const bar = [
  { label: 'Home', icon: House, href: '#home' },
  { label: 'Call', icon: Phone, href: phone },
  { label: 'Email', icon: Mail, href: email },
  { label: 'Free Quote', icon: FileText, href: '#contact' },
  chat,
]

const Item = ({ label, icon, className, size, ...link }) => {
  const Icon = icon
  return <li><a {...link} className={className}><Icon size={size} className="shrink-0" aria-hidden="true" /><span>{label}</span></a></li>
}

// Ways to get in touch that stay on screen: side tabs and a "Book a call"
// pill on large screens, a bottom bar on phones and tablets.
const QuickContact = () => {
  const [hidden, setHidden] = useState(true)

  // The pill stays away from the hero and the contact form, which have their own buttons
  useEffect(() => {
    const seen = new Set()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)))
      setHidden(seen.size > 0)
    })
    document.querySelectorAll('.hero, #contact, footer').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <aside aria-label="Quick contact">
      <ul className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-1.5 lg:flex">
        {side.map((item) => <Item key={item.label} {...item} size={18} className="side-tab" />)}
      </ul>

      <div inert={hidden} className={`fixed bottom-6 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-5 rounded-full border-2 border-accent bg-ink py-1.5 pl-6 pr-1.5 text-white transition duration-300 lg:flex ${hidden ? 'translate-y-24 opacity-0' : ''}`}>
        <p>Let's discuss your project.</p>
        <a href={whatsapp('Hi Khalid, I would like to book a call about my project.')} {...newTab} className="rounded-full bg-white px-5 py-2.5 font-semibold text-ink transition-colors hover:bg-accent hover:text-black">Book a call</a>
      </div>

      <ul className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 rounded-t-3xl border-t border-line bg-page px-1 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_24px_rgb(0_0_0/.12)] lg:hidden">
        {bar.map((item) => <Item key={item.label} {...item} size={22} className="flex min-h-16 flex-col items-center justify-center gap-1 whitespace-nowrap text-xs font-semibold transition-colors active:text-accent-text" />)}
      </ul>
    </aside>
  )
}

export default QuickContact
