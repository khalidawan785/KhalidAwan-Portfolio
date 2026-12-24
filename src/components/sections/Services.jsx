import { Bot, CodeXml, Gauge, ShoppingCart } from 'lucide-react'
import { projects } from '../../data/projects'
import Section from '../ui/Section'

const count = (...names) => `${projects.filter((p) => names.includes(p.category)).length} projects in my portfolio`

const services = [
  { icon: CodeXml, title: 'Website Development', text: 'Custom WordPress themes and plugins, React and Framer sites that are easy to manage.', note: count('WordPress', 'React & Next.js', 'Framer') },
  { icon: ShoppingCart, title: 'Online Stores', text: 'WooCommerce and Shopify stores with product management, payments and a smooth checkout.', note: count('E-commerce') },
  { icon: Bot, title: 'AI Chatbots & Automation', text: 'Chatbots for website, WhatsApp, Facebook and Instagram, plus lead, booking and content bots.', note: count('AI & Automation') },
  { icon: Gauge, title: 'Speed, SEO & Security', text: 'Faster load times, better search rankings and a hardened WordPress site.', note: 'New or existing sites' },
]

const Services = () => (
  <Section id="services" title="My" accent="Specializations">
    <ul className="mt-9 space-y-3">
      {services.map(({ icon, title, text, note }) => {
        const Icon = icon
        return (
          <li key={title} className="card flex items-start justify-between gap-6 p-8 sm:p-12">
            <div>
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-3 leading-relaxed text-soft">{text}</p>
              <p className="mt-8 text-sm font-medium uppercase">{note}</p>
            </div>
            <Icon size={30} strokeWidth={1.6} className="shrink-0 text-accent" aria-hidden="true" />
          </li>
        )
      })}
    </ul>
  </Section>
)

export default Services
