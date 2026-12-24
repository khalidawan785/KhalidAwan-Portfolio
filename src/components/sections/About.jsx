import { PERSONAL_INFO } from '../../utils/constants'
import Section from '../ui/Section'

const About = () => (
  <Section id="about" title="A good website should also" accent="save you work">
    <div className="mt-9 max-w-[64ch] space-y-5 leading-[1.9] text-soft">
      {PERSONAL_INFO.bio.map((text) => <p key={text}>{text}</p>)}
    </div>
  </Section>
)

export default About
