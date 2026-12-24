import Section from '../ui/Section'

const plans = [
  { name: 'Website', hint: 'Need a new site or online store?', includes: ['WordPress, Shopify or React', 'Responsive on every device', 'Easy content management', 'Payment and checkout for stores', 'Contact and lead forms', 'Speed, SEO and security setup'] },
  { name: 'Automation', hint: 'Too much repetitive work?', includes: ['Website or WhatsApp chatbot', 'Facebook and Instagram replies', 'Lead capture and follow-up', 'Booking and reminders', 'CRM, Sheets and API connections', 'Custom bots and dashboards'] },
]

const Pricing = () => (
  <Section id="pricing" title="My" accent="Pricing">
    <div className="mt-9 grid gap-6 sm:grid-cols-2">
      {plans.map(({ name, hint, includes }) => (
        <article key={name} className="card flex flex-col p-8 sm:p-10">
          <div className="flex justify-between gap-4">
            <h3 className="text-lg uppercase">{name}</h3>
            <p className="max-w-[17ch] text-right text-sm leading-relaxed text-soft">{hint}</p>
          </div>
          <p className="mt-6 border-b border-line pb-7 text-[2.4rem] leading-tight text-accent lg:text-[2.7rem]">Custom quote</p>
          <ul className="mb-14 mt-10 space-y-3.5 font-normal leading-relaxed">
            {includes.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <a href="#contact" className="btn mt-auto !px-4">Get a quote</a>
        </article>
      ))}
    </div>
    <p className="mt-14 leading-loose">Need something that is not listed here?<br />Tell me what you want to build. <a href="#contact" className="text-accent underline underline-offset-4">Contact me</a></p>
  </Section>
)

export default Pricing
