import { skills } from '../../data/skills'

const levels = ['Expert', 'Advanced', 'Intermediate', 'Junior', 'Learning']

const Skills = () => (
  <section id="skills" className="section bg-black text-white">
    <div className="wrap">
      <h2 className="section-title">Skills</h2>
      <dl className="mt-12">
        {levels.map((level) => (
          <div key={level} className="grid gap-3 border-t border-white/25 py-7 lg:grid-cols-[14rem_1fr]">
            <dt className="text-lg text-white/70 lg:pt-1.5">{level}</dt>
            <dd className="font-display font-bold text-[clamp(1.35rem,2.7vw,2.2rem)] leading-tight">
              {skills.filter((s) => s.level === level).map((s) => s.name).join(', ')}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
)

export default Skills
