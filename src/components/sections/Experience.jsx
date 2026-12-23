import React from "react";
import { Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { experience, education, learning } from "../../data/experience";
import FadeIn from "../animations/FadeIn";

const card = "bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-colors duration-300";

const Experience = () => (
  <section id="experience" className="relative pt-20 bg-black overflow-hidden">
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
            <Briefcase className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">My Background</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-normal text-white">Experience & Education</h2>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <ol className="lg:col-span-2 space-y-6">
          {experience.map((job, index) => (
            <li key={job.company}>
              <FadeIn delay={index * 80}>
                <div className={card}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-2">
                    <h3 className="text-lg font-medium text-white">{job.role}</h3>
                    <span className="text-sm text-white/50">{job.period}</span>
                  </div>
                  <p className="text-primary text-sm mb-3">{job.company}</p>
                  <p className="text-sm text-white/70 leading-relaxed">{job.description}</p>
                </div>
              </FadeIn>
            </li>
          ))}
        </ol>

        <div className="space-y-6">
          <FadeIn delay={100}>
            <div className={card}>
              <h3 className="flex items-center gap-3 text-lg font-medium text-white mb-5">
                <GraduationCap className="w-5 h-5 text-primary" /> Education
              </h3>
              <ul className="space-y-5">
                {education.map((item) => (
                  <li key={item.degree}>
                    <p className="text-sm font-medium text-white">{item.degree}</p>
                    <p className="text-sm text-white/70">{item.school}</p>
                    <p className="text-xs text-white/50 mt-1">{item.period}</p>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <div className={card}>
              <h3 className="flex items-center gap-3 text-lg font-medium text-white mb-5">
                <Sparkles className="w-5 h-5 text-primary" /> Currently learning: Generative AI
              </h3>
              <p className="text-sm text-white/70 leading-relaxed mb-3"><span className="text-white">Practiced:</span> {learning.practiced}</p>
              <p className="text-sm text-white/70 leading-relaxed"><span className="text-white">Next:</span> {learning.next}</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
