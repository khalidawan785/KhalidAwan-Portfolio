import { projects } from '../../data/projects'
import { Hook, SectionTitle, Squiggle } from '../ui/Doodles'

const packages = [
  { name: 'Business Website', includes: ['Custom WordPress design', 'Responsive on every device', 'Easy content management', 'Contact and lead forms', 'Speed and SEO setup', 'Security hardening'] },
  { name: 'Online Store', includes: ['WooCommerce or Shopify', 'Product catalog setup', 'Payment gateway', 'Smooth checkout', 'CRM or Sheets connection', 'Speed and SEO setup'] },
  { name: 'AI & Automation', includes: ['Website or WhatsApp chatbot', 'Facebook and Instagram replies', 'Lead capture and follow-up', 'Booking and reminders', 'API and webhook integration', 'Custom bots and dashboards'] },
]

const clients = [1, 2, 6, 12, 13].map((id) => projects.find((p) => p.id === id))

const Packages = () => (
  <>
    <section id="packages" className="section bg-panel">
      <div className="wrap">
        <div className="flex items-start justify-between">
          <SectionTitle accent="Packages">My Packages</SectionTitle>
          <Squiggle className="hidden sm:block" />
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-3 lg:gap-12">
          {packages.map(({ name, includes }) => (
            <article key={name} className="flip flex flex-col border border-[#d9d9d9] p-8 sm:p-12">
              <h3 className="font-semibold">{name}</h3>
              <p className="wide mt-4 text-3xl xl:text-4xl">Custom quote</p>
              <p className="mt-2 text-soft">Priced for your project</p>
              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="flip-chip bg-ink px-6 py-2.5 font-semibold text-white">Includes</span>
                <Hook className="w-28 -scale-x-100" />
              </div>
              <ul className="mb-10 mt-7 space-y-4 text-soft">
                {includes.map((item) => (
                  <li key={item} className="flex gap-3"><span aria-hidden="true" className="flip-dot mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b5b5b5]" />{item}</li>
                ))}
              </ul>
              <a href="#contact" className="btn btn-line mt-auto !min-h-12">Get a quote</a>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section aria-labelledby="clients-title" className="wrap pt-24 lg:pt-32">
      <h2 id="clients-title" className="flex items-center justify-center gap-5 text-center font-semibold before:h-px before:w-16 before:bg-line after:h-px after:w-16 after:bg-line">Some of the websites I have worked on</h2>
      <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 lg:justify-between">
        {clients.map(({ id, title, demoUrl }) => (
          <li key={id}><a href={demoUrl} target="_blank" rel="noopener noreferrer" className="wide text-xl text-soft hover:text-ink">{title}</a></li>
        ))}
      </ul>
    </section>
  </>
)

export default Packages
