import { Letters } from './Reveal'

// The second copy only makes the loop seamless, so it is hidden from screen readers
const Marquee = ({ items, dark = false }) => (
  <div className={`marquee ${dark ? 'pt-24' : 'py-24 lg:py-32'}`}>
    <div className="marquee-row">
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
          {[...items, ...items].map((item, i) => (
            <li
              key={i}
              aria-hidden={i >= items.length || undefined}
              style={{ '--stroke': dark ? '#6b6b6b' : '#b0b0b0', '--fill': dark ? '#0d0d0d' : '#fff' }}
              className={`wide letters whitespace-nowrap pr-5 text-[clamp(2rem,4vw,3.6rem)] ${i % 2 ? 'outline-text' : ''}`}
            >
              <span className="sr-only">{item}</span>
              <span aria-hidden="true"><Letters text={`${item} _`} /></span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
)

export default Marquee
