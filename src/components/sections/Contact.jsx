import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { ArrowUpRight } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO } from '../../utils/constants'
import Marquee from '../ui/Marquee'
import { RiseText } from '../ui/Reveal'
import Socials from '../ui/Socials'

const EMAILJS_SERVICE_ID = 'service_cf8f9pj'
const EMAILJS_TEMPLATE_ID = 'template_38jm874'
const EMAILJS_PUBLIC_KEY = 'xL3MCz3dN6ed3-dXW'

const Contact = () => {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      // The email template only knows name, email and message
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        name: `${data.firstName} ${data.lastName}`.trim(),
        email: data.email,
        message: data.phone ? `${data.message}\n\nPhone: ${data.phone}` : data.message,
      }, EMAILJS_PUBLIC_KEY)
      form.reset()
      setStatus('sent')
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="bg-ink text-white">
      <Marquee dark items={[PERSONAL_INFO.phone, PERSONAL_INFO.email]} />
      <div className="wrap grid gap-16 py-20 lg:grid-cols-2 lg:gap-32 lg:py-28">
        <div>
          <h2 className="wide text-[clamp(2.8rem,6vw,5.6rem)] leading-[1.1]"><RiseText text="Let's" /><br /><RiseText text="Contact!" accent="Contact!" delay={0.12} /></h2>
          <p className="mt-6 max-w-[52ch] leading-relaxed text-night-soft">
            I am always open to discussing new projects and ideas. Send a few lines about what you need.
          </p>
          <form onSubmit={handleSubmit} className="mt-10 grid gap-x-6 gap-y-8 font-semibold sm:grid-cols-2">
            <label>First Name<input className="field" name="firstName" autoComplete="given-name" required /></label>
            <label>Last Name<input className="field" name="lastName" autoComplete="family-name" /></label>
            <label><span>Email<span className="text-accent">*</span></span><input className="field" type="email" name="email" autoComplete="email" required /></label>
            <label>Phone Number<input className="field" type="tel" name="phone" autoComplete="tel" /></label>
            <label className="sm:col-span-2">Message<textarea className="field resize-y" name="message" rows={3} placeholder="Write your message..." required /></label>
            <div className="sm:col-span-2">
              <button type="submit" disabled={status === 'sending'} className="btn border-accent bg-accent text-black hover:border-white hover:bg-white disabled:opacity-60">
                {status === 'sending' ? 'Sending…' : <>Send message <ArrowUpRight size={18} /></>}
              </button>
              <p role="status" className="mt-4 min-h-6">
                {status === 'sent' && 'Message sent. I will reply by email.'}
                {status === 'error' && `The message was not sent. Try again, or email ${PERSONAL_INFO.email}.`}
              </p>
            </div>
          </form>
        </div>

        <div>
          <nav aria-label="Footer">
            {NAV_LINKS.map(({ id, label }, i) => (
              <a key={id} href={`#${id}`} className="wide flex justify-between border-b border-night-line py-5 text-2xl text-[#8a8a8a] transition-colors hover:text-white">
                {label}<span aria-hidden="true">0{i + 1}</span>
              </a>
            ))}
          </nav>
          <div className="mt-12"><Socials dark /></div>
        </div>
      </div>
    </section>
  )
}

export default Contact
