import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Page from '../components/Page.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { services, contact } from '../data.js'

const bookable = services.filter((s) => s.id !== 'offers')
const today = new Date().toISOString().split('T')[0]

export default function Appointment() {
  const [form, setForm] = useState({ name: '', phone: '', date: '', service: bookable[0].id })
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const serviceTitle = bookable.find((s) => s.id === form.service)?.title

  const message = encodeURIComponent(
    `Hello Sparkle Beauty Center, I would like to book an appointment.\nName: ${form.name}\nPhone: ${form.phone}\nPreferred date: ${form.date}\nService: ${serviceTitle}`
  )

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <Page>
      <PageHeader title="Book an Appointment" intro="Tell us what you need and when. We will confirm with you on WhatsApp." />
      <section className="section booking">
        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.form
              key="form"
              className="form"
              onSubmit={submit}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, scale: 0.97 }}
              transition={{ duration: 0.5 }}
            >
              <label>
                <span>Name</span>
                <input type="text" name="name" value={form.name} onChange={set('name')} autoComplete="name" required />
              </label>
              <label>
                <span>Phone number</span>
                <input type="tel" name="phone" value={form.phone} onChange={set('phone')} autoComplete="tel" required />
              </label>
              <label>
                <span>Preferred date</span>
                <input type="date" name="date" min={today} value={form.date} onChange={set('date')} required />
              </label>
              <label>
                <span>Select service</span>
                <select name="service" value={form.service} onChange={set('service')}>
                  {bookable.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                </select>
              </label>
              <motion.button type="submit" className="btn btn--rose btn--block" whileTap={{ scale: 0.97 }}>Submit</motion.button>
            </motion.form>
          ) : (
            <motion.div
              key="done"
              className="form done"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 18 }}
              role="status"
            >
              <svg className="done__check" viewBox="0 0 52 52" aria-hidden="true">
                <motion.circle cx="26" cy="26" r="23" fill="none" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
                <motion.path d="M15 27l8 8 15-17" fill="none" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 0.5 }} />
              </svg>
              <h2>Thank you, {form.name}</h2>
              <p>Your request for <strong>{serviceTitle}</strong> on <strong>{form.date}</strong> is ready. Send it to us on WhatsApp to confirm your slot.</p>
              <a className="btn btn--gold btn--block" href={`https://wa.me/${contact.whatsappNumber}?text=${message}`} target="_blank" rel="noreferrer">Send on WhatsApp</a>
              <button className="linkbtn" onClick={() => setSent(false)}>Edit details</button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </Page>
  )
}
