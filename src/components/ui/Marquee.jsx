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
              style={{ '--stroke': dark ? '#6b6b6b' : '#b9b9b9' }}
              className={`wide whitespace-nowrap pr-5 text-[clamp(2rem,4vw,3.6rem)] ${i % 2 ? 'outline-text' : ''}`}
            >
              {item} _
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
)

export default Marquee
