import Page from '../components/Page.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { contact } from '../data.js'

const rows = [
  { icon: '📍', label: 'Address', value: contact.address },
  { icon: '📞', label: 'Phone', value: contact.phone, href: `tel:${contact.phone}` },
  { icon: '📱', label: 'Mobile', value: contact.mobile, href: `tel:${contact.mobile}` },
  { icon: '📱', label: 'Ooredoo', value: contact.ooredoo, href: `tel:${contact.ooredoo}` },
  { icon: '💬', label: 'WhatsApp', value: 'Message us', href: contact.whatsapp, ext: true },
  { icon: '📸', label: 'Instagram', value: contact.instagramHandle, href: contact.instagram, ext: true },
]

export default function Contact() {
  return (
    <Page>
      <PageHeader title="Contact Sparkle Beauty Center" intro="Visit us in Al-Rimal, or reach us any way you like." />
      <section className="section">
        <ul className="contact">
          {rows.map((r, i) => (
            <Reveal as="li" key={r.label} delay={(i % 2) * 0.1} dir={i % 2 ? 'left' : 'right'} className="contact__row">
              <span className="contact__icon" aria-hidden="true">{r.icon}</span>
              <div>
                <strong>{r.label}</strong>
                {r.href ? (
                  <a href={r.href} {...(r.ext ? { target: '_blank', rel: 'noreferrer' } : {})}>{r.value}</a>
                ) : (
                  <span>{r.value}</span>
                )}
              </div>
            </Reveal>
          ))}
        </ul>
      </section>
    </Page>
  )
}
