import { SiFigma, SiJavascript, SiPhp, SiReact, SiShopify, SiTailwindcss, SiWoocommerce, SiWordpress } from 'react-icons/si'
import { skills } from '../../data/skills'
import Section from '../ui/Section'

const icons = {
  WordPress: SiWordpress, Shopify: SiShopify, JavaScript: SiJavascript, WooCommerce: SiWoocommerce,
  'Tailwind CSS': SiTailwindcss, PHP: SiPhp, Figma: SiFigma, 'React.js': SiReact,
}

const others = skills.filter(({ name }) => !icons[name]).map(({ name }) => name)

const Skills = () => (
  <Section id="skills" title="My" accent="Advantages">
    <ul className="mt-9 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
      {Object.entries(icons).map(([name, icon]) => {
        const Icon = icon
        return (
          <li key={name} className="text-center">
            <div className="card flex aspect-[3/4] flex-col items-center justify-center gap-7 !rounded-[5.4rem] !border-2">
              <Icon size={56} aria-hidden="true" />
              <p className="text-lg text-accent lg:text-xl">{skills.find((s) => s.name === name).level}</p>
            </div>
            <p className="mt-6 font-normal">{name}</p>
          </li>
        )
      })}
    </ul>
    <p className="mt-12 leading-relaxed text-soft"><span className="text-white">Also:</span> {others.join(', ')}.</p>
  </Section>
)

export default Skills
