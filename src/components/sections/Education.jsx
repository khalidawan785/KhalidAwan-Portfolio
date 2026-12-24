import { education, learning } from '../../data/experience'
import { SectionTitle, Squiggle } from '../ui/Doodles'

const rows = [
  { title: 'Python and Generative AI', detail: `${learning.practiced} Next: ${learning.next}`, year: 'Now', note: 'Learning' },
  ...education.map(({ degree, school, period }) => ({ title: degree, detail: school, year: period.match(/\d{4}$/)[0], note: 'Completed' })),
]

const Education = () => (
  <section id="education" className="section">
    <div className="wrap">
      <div className="flex items-start justify-between">
        <SectionTitle accent="Education">My Education</SectionTitle>
        <Squiggle className="hidden sm:block" />
      </div>
      <ul className="mt-4">
        {rows.map(({ title, detail, year, note }) => (
          <li key={title} className="flex items-start justify-between gap-6 border-b border-line py-9">
            <div>
              <h3 className="wide text-2xl leading-snug sm:text-3xl">{title}</h3>
              <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-soft">{detail}</p>
            </div>
            <p className="shrink-0 border border-line px-5 py-4 text-center">
              <span className="wide block text-2xl">{year}</span>
              <span className="text-sm text-soft">{note}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export default Education
