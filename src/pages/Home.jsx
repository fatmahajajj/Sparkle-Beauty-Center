import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Page from '../components/Page.jsx'
import Hero from '../components/Hero.jsx'
import Reveal from '../components/Reveal.jsx'
import { services, gallery } from '../data.js'

export default function Home() {
  const loop = [...services, ...services]
  return (
    <Page className="page--home">
      <Hero />

      <section className="section story" id="story">
        <Reveal dir="right" className="story__text">
          <h2>More than just a skincare center</h2>
          <p>
            It is a story of challenge and determination. Opened on April 18, 2022, the center was rebuilt by its all-female team after being destroyed, and today it is one of the largest specialized beauty and skincare centers in the city.
          </p>
          <Link to="/about" className="btn btn--rose">Read our story</Link>
        </Reveal>
        <Reveal dir="left" delay={0.15} className="story__photo">
          <img src={gallery[0].src} alt={gallery[0].alt} loading="lazy" />
        </Reveal>
      </section>

      <section className="marquee" aria-label="Our services">
        <div className="marquee__track">
          {loop.map((s, i) => (
            <span key={i} aria-hidden={i >= services.length}>{s.title}<i>✦</i></span>
          ))}
        </div>
      </section>

      <section className="section">
        <Reveal><h2 className="section__title">Our creativity</h2></Reveal>
        <div className="trio">
          {gallery.map((g, i) => (
            <Reveal key={g.src} dir="up" delay={i * 0.15} className="trio__item">
              <motion.img whileHover={{ scale: 1.06 }} transition={{ duration: 0.6 }} src={g.src} alt={g.alt} loading="lazy" />
            </Reveal>
          ))}
        </div>
        <Reveal className="center">
          <Link to="/creativity" className="btn btn--rose">See all work</Link>
        </Reveal>
      </section>

      <section className="cta">
        <Reveal dir="zoom">
          <h2>Ready for your sparkle?</h2>
          <p>Pick a service and a date, and we will take it from there.</p>
          <Link to="/appointment" className="btn btn--gold">Book an appointment</Link>
        </Reveal>
      </section>
    </Page>
  )
}
