import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { PERSONAL_INFO } from '../../utils/constants'
import Section from '../ui/Section'

const EMAILJS_SERVICE_ID = 'service_cf8f9pj'
const EMAILJS_TEMPLATE_ID = 'template_38jm874'
const EMAILJS_PUBLIC_KEY = 'xL3MCz3dN6ed3-dXW'

const subjects = ['New website', 'Online store', 'Chatbot or automation', 'Speed, SEO or security', 'Something else']

const Label = ({ text, required, optional, className = '', children }) => (
  <label className={`block text-sm font-normal uppercase ${className}`}>
    {text} {required && <span className="text-[#ff7b7b]">*</span>}{optional && <span className="normal-case text-soft">(optional)</span>}
    {children}
  </label>
)

const Contact = () => {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    // The email template only knows name, email and message
    const message = [
      `Subject: ${data.subject}`,
      data.phone && `Phone: ${data.phone}`,
      data.budget && `Budget: ${data.budget}`,
      `\n${data.message}`,
    ].filter(Boolean).join('\n')
    setStatus('sending')
    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, { name: data.name, email: data.email, message }, EMAILJS_PUBLIC_KEY)
      form.reset()
      setStatus('sent')
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  return (
    <Section id="contact" title="Let's Work" accent="Together!">
      <a href={`mailto:${PERSONAL_INFO.email}`} className="mt-8 inline-block break-all text-xl hover:text-accent sm:text-2xl">{PERSONAL_INFO.email}</a>
      <form onSubmit={handleSubmit} className="mt-14 grid gap-x-6 gap-y-9 sm:grid-cols-2">
        <Label text="Full name" required><input className="field" name="name" autoComplete="name" placeholder="Your full name" required /></Label>
        <Label text="Email" required><input className="field" type="email" name="email" autoComplete="email" placeholder="Your email address" required /></Label>
        <Label text="Phone" optional><input className="field" type="tel" name="phone" autoComplete="tel" placeholder="Your phone number" /></Label>
        <Label text="Subject" required>
          <select className="field" name="subject" defaultValue="" required>
            <option value="" disabled>Select a subject</option>
            {subjects.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Label>
        <Label text="Your budget" optional className="sm:col-span-2"><input className="field" name="budget" placeholder="A budget range for your project" /></Label>
        <Label text="Message" required className="sm:col-span-2"><textarea className="field !border-line focus:!border-accent" name="message" rows={5} placeholder="Write your message here…" required /></Label>
        <div className="sm:col-span-2">
          <button type="submit" disabled={status === 'sending'} className="btn disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Send message'}</button>
          <p role="status" className="mt-5 min-h-6 font-normal">
            {status === 'sent' && 'Message sent. I will reply by email.'}
            {status === 'error' && `The message was not sent. Try again, or email ${PERSONAL_INFO.email}.`}
          </p>
        </div>
      </form>
    </Section>
  )
}

export default Contact
