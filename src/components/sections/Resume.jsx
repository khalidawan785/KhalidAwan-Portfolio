import { education, experience } from '../../data/experience'
import Section from '../ui/Section'

const rows = [
  ...experience.map(({ period, role, company }) => ({ period, title: role, place: company })),
  ...education.map(({ period, degree, school }) => ({ period, title: degree, place: school })),
]

const Resume = () => (
  <Section id="resume" title="Education &" accent="Experience">
    <ol className="mt-10 border-l border-panel">
      {rows.map(({ period, title, place }) => (
        <li key={period} className="group relative pb-12 pl-10 last:pb-0 sm:pl-[4.6rem]">
          <span aria-hidden="true" className="absolute -left-[6.5px] top-1.5 h-3 w-3 rounded-full bg-[#6b6b6b] transition-colors group-hover:bg-accent" />
          <p className="text-soft transition-colors group-hover:text-accent">{period}</p>
          <h3 className="mt-5 text-2xl">{title}</h3>
          <p className="mt-1.5 text-sm text-soft">{place}</p>
        </li>
      ))}
    </ol>
  </Section>
)

export default Resume
