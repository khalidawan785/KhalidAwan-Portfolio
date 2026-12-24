import { useState } from 'react'
import { AnimatePresence, motion as Motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { SectionTitle, Squiggle } from '../ui/Doodles'
import { Letters } from '../ui/Reveal'

const services = [
  { name: 'WordPress Websites', points: ['Custom themes and plugins', 'Easy content management', 'Speed, SEO and security optimization'] },
  { name: 'Online Stores', points: ['WooCommerce and Shopify stores', 'Payment gateway integration', 'Product management and smooth checkout'] },
  { name: 'AI Chatbots', points: ['Website and WhatsApp chatbots', 'Facebook and Instagram chatbots', '24/7 answers and lead capture'] },
  { name: 'Automation Bots', points: ['Custom bots for your internal work', 'Lead generation and qualification', 'Auto-reply and content workflows'] },
  { name: 'Booking Systems', points: ['Automated scheduling', 'Booking confirmations and reminders'] },
  { name: 'API & CRM Integration', points: ['CRM and Google Sheets connections', 'APIs and webhooks'] },
]

const ease = [0.16, 1, 0.3, 1]

const Services = () => {
  const [open, setOpen] = useState(1)
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? services : services.slice(0, 4)

  return (
    <section id="services" className="section">
      <div className="wrap">
        <div className="flex items-start justify-between">
          <SectionTitle accent="Services">Latest Services</SectionTitle>
          <Squiggle className="hidden sm:block" />
        </div>

        <ul className="mt-6">
          {visible.map(({ name, points }, i) => (
            <Motion.li
              key={name}
              onMouseEnter={() => setOpen(i)}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease }}
              className="relative border-b border-line py-7"
            >
              <h3 className="sm:pr-32">
                <button type="button" aria-label={name} aria-expanded={open === i} onClick={() => setOpen(i)} data-on={open === i} className="letters wide text-left text-[clamp(2rem,6vw,5.4rem)] leading-[1.1]">
                  <Letters text={name} />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {open === i && (
                  <Motion.div
                    key="points"
                    className="overflow-hidden"
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.55, ease }}
                  >
                    <ul className="space-y-3 pt-5 text-lg sm:text-xl">
                      {points.map((point, p) => (
                        <Motion.li key={point} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, transition: { duration: 0.15 } }} transition={{ duration: 0.5, delay: 0.1 + p * 0.08, ease }}>
                          <span className="text-accent">+</span> {point}
                        </Motion.li>
                      ))}
                    </ul>
                  </Motion.div>
                )}
              </AnimatePresence>
              <AnimatePresence initial={false}>
                {open === i && (
                  <Motion.a
                    key="ask"
                    href="#contact"
                    aria-label={`Ask about ${name}`}
                    className="disc absolute right-0 top-7 !hidden !h-24 !w-24 text-sm sm:!flex"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ duration: 0.4, ease }}
                  >
                    Ask <ArrowUpRight size={16} />
                  </Motion.a>
                )}
              </AnimatePresence>
            </Motion.li>
          ))}
        </ul>

        {!showAll && (
          <div className="mt-14 flex justify-center">
            <button type="button" onClick={() => setShowAll(true)} className="disc">View All <ArrowUpRight size={18} /></button>
          </div>
        )}
      </div>
    </section>
  )
}

export default Services
