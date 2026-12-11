import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Page from '../components/Page.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { services } from '../data.js'

export default function Services() {
  return (
    <Page>
      <PageHeader title="Sparkle Beauty Center Services" intro="Everything you need, in one place." />
      <section className="section">
        <ul className="services">
          {services.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 3) * 0.1} className="service">
              <motion.div whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 300, damping: 18 }}>
                <motion.span className="service__icon" whileHover={{ rotate: [0, -12, 12, 0], scale: 1.15 }} transition={{ duration: 0.6 }} aria-hidden="true">
                  {s.icon}
                </motion.span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </ul>
        <Reveal className="center">
          <Link to="/appointment" className="btn btn--rose">Book an appointment</Link>
        </Reveal>
      </section>
    </Page>
  )
}
