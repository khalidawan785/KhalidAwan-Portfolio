import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { projects } from '../../data/projects'
import Section from '../ui/Section'

const reasons = [
  { title: 'Website and automation together', text: 'One person builds the website and the chatbot, booking or lead follow-up behind it, so everything works as one system.' },
  { title: 'Focused on your business', text: 'I start from what your business needs to happen, then choose the website, bot or integration that gets it done.' },
  { title: 'Custom work', text: 'Themes, plugins and bots are made for your business, with no templates or copy-paste work.' },
  { title: 'Support after launch', text: 'Fast setup, clear communication, and long-term support when you want to add or change something later.' },
]

const clients = [1, 2, 3, 6, 7, 11, 12, 13].map((id) => projects.find((p) => p.id === id))

const WhyMe = () => {
  const [index, setIndex] = useState(0)
  const move = (step) => setIndex((index + step + reasons.length) % reasons.length)

  return (
    <Section id="why-me" title="Why clients" accent="Choose Me">
      <div aria-live="polite" className="card mt-9 min-h-[17rem] !border-2 p-8 sm:p-12">
        <h3 className="text-accent">{reasons[index].title}</h3>
        <p className="mt-7 text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{reasons[index].text}</p>
      </div>
      <div className="mt-10 flex items-center gap-4">
        <button type="button" onClick={() => move(-1)} aria-label="Previous reason" className="icon-btn !text-white"><ChevronLeft size={20} /></button>
        <p>{index + 1} <span className="text-soft">/ {reasons.length}</span></p>
        <button type="button" onClick={() => move(1)} aria-label="Next reason" className="icon-btn !text-white"><ChevronRight size={20} /></button>
      </div>

      <h3 className="mt-24 text-sm uppercase">Websites I have worked on</h3>
      <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
        {clients.map(({ id, title, demoUrl }) => (
          <li key={id}><a href={demoUrl} target="_blank" rel="noopener noreferrer" className="text-lg font-medium leading-snug text-soft hover:text-accent">{title}</a></li>
        ))}
      </ul>
    </Section>
  )
}

export default WhyMe
