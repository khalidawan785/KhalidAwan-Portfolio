import { ArrowUpRight } from 'lucide-react'
import { SectionTitle, Squiggle } from '../ui/Doodles'
import { ScrollInk } from '../ui/Reveal'

const About = () => (
  <section id="about" className="pb-24 pt-8 lg:pb-36">
    <div className="wrap">
      <SectionTitle accent="Me">About Me</SectionTitle>
      <ScrollInk
        className="wide mt-12 text-[clamp(1.55rem,3.3vw,3.1rem)] leading-[1.28]"
        accents={['WordPress', 'Shopify', 'chatbots', 'automation']}
        text="I am a web developer with over 4 years of experience in WordPress, Wix and Shopify. I also build the chatbots and automation that keep a business running."
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-10">
        <div className="relative pl-8 pt-10 sm:pl-24">
          <svg viewBox="0 0 46 340" fill="none" stroke="currentColor" strokeWidth="2" className="absolute left-0 top-0 h-[21rem]" aria-hidden="true">
            <path d="M1 0v336c4-26 16-44 43-52" />
          </svg>
          <p>
            <span className="wide block text-[clamp(6rem,13vw,12rem)] leading-[.9] tracking-tighter">4+</span>
            <span className="wide mt-6 block text-2xl sm:text-3xl">Years<br />Experience</span>
          </p>
          <Squiggle className="absolute right-6 top-56 rotate-90" />
          <a href="#experience" className="disc mt-16">My work <ArrowUpRight size={18} /></a>
        </div>
        <img src="/images/khalid-suit-studio.webp" alt="Khalid Awan in a dark suit" width="1240" height="1204" loading="lazy" className="aspect-[1/.97] w-full object-cover object-top" />
      </div>
    </div>
  </section>
)

export default About
