import React from 'react'
import {services, industries, whyChooseMe} from '../../data/services'
import * as Icons from 'lucide-react'
import {Wrench, Building2, CheckCircle2} from 'lucide-react'
import FadeIn from "../animations/FadeIn"

const Services = () => {
  return <section id='services' className='relative py-20 bg-black overflow-hidden '>
            <div className='absolute inset-0 overflow-hidden'>
              <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl"/>
              <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/20 opacity-20 rounded-full blur-3xl"/>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 opacity-20 rounded-full blur-3xl"/>
            </div>
            <div 
  className="absolute inset-0 z-10 opacity-[0.1]" 
  style={{
    backgroundImage: `
      linear-gradient(to right, #333 1px, transparent 1px),
      linear-gradient(to bottom, #333 1px, transparent 1px)
    `,
    backgroundSize: '50px 50px', // Adjust grid size here
    pointerEvents: 'none' // Prevent it from blocking interactions
  }}
/>

                <div className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                  <FadeIn delay={0}>
                    <div className="text-center mb-16">
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full mb-6">
                        <Wrench className='w-4 h-4 text-primary'></Wrench>
                        <span className='text-sm text-primary font-medium tracking-wider uppercase'>What I Offer</span>
                      </div>
                      <h2 className='text-4xl lg:text-5xl font-normal text-white mb-4 max-w-2xl mx-auto'>Build for innovation. Designed for results.</h2>
                      <p className='text-lg text-white/60 max-w-xl mx-auto'>Comprehensive solutions to transform your ideas into exceptional digital experiences.</p>
                    </div>
                  </FadeIn>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    {services.slice(0,2).map((service,index)=>{
                      const IconComponent = Icons[service.icon] || Icons.Code2;
                      return(
                        <FadeIn key={service.id} delay={100 + index * 100}>
                        <div className='group relative bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-primary/30 transition-all duration-300 h-full min-h-[280px] flex flex-col'>
                          <div className='mb-6'>
                            <div className='w-16 h-16 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300'>
                              <IconComponent className="w-8 h-8 text-primary"/>
                            </div>
                          </div>

                          <div className='flex-1'>
                            <h3 className='text-2xl font-semibold text-white mb-3 group-hover:text-primary transition-colors duration-300'>
                              {service.title}
                            </h3>
                            <p className='text-white/60 leading-relaxed'>
                              {service.description}
                            </p>
                          </div>

                          <div className='absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 rounded-3xl transition-all duration-300 pointer-events-none'></div>
                        </div>
                        </FadeIn>
                      );
                    })}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.slice(2).map((service,index) =>{
                      const IconComponent = Icons[service.icon] || Icons.Code2;
                      return(
                        <FadeIn key={service.id} delay={300 + index * 100}>
                          <div className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 h-full">
                            <div className="mb-4">
                              <div className='w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300'>
                                <IconComponent className="w-6 h-6 text-primary"></IconComponent>
                              </div>
                            </div>

                            <div>
                              <h3 className='text-lg font-semibold text-white mb-2 group-hover:text-[#A8FF8D] transition-colors duration-300'>
                                {service.title}
                              </h3>
                              <p className='text-sm text-white/60 leading-relaxed'>
                                {service.description}
                              </p>
                            </div>

                            <div className='absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 rounded-3xl transition-all duration-300 pointer-events-none'/>
                          </div>
                        </FadeIn>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                    <FadeIn delay={200}>
                      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 h-full">
                        <div className="flex items-center gap-3 mb-6">
                          <Building2 className="w-6 h-6 text-primary" />
                          <h3 className="text-2xl font-semibold text-white">Industries I Can Help</h3>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          {industries.map((industry) => (
                            <span key={industry} className="px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-sm text-white/80">
                              {industry}
                            </span>
                          ))}
                        </div>
                      </div>
                    </FadeIn>
                    <FadeIn delay={300}>
                      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 h-full">
                        <div className="flex items-center gap-3 mb-6">
                          <CheckCircle2 className="w-6 h-6 text-primary" />
                          <h3 className="text-2xl font-semibold text-white">Why Choose Me?</h3>
                        </div>
                        <ul className="flex flex-col gap-3">
                          {whyChooseMe.map((reason) => (
                            <li key={reason} className="flex items-start gap-3 text-white/70">
                              <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                              <span>{reason}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </FadeIn>
                  </div>
                </div>
  </section>
    
  
}

export default Services
