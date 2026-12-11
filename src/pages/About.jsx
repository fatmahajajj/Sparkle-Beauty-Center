import Page from '../components/Page.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { gallery } from '../data.js'

const facts = [
  { big: '2022', small: 'Officially opened on April 18' },
  { big: '100%', small: 'All-female team' },
  { big: '1', small: 'Of the largest beauty and skincare centers in the city' },
]

export default function About() {
  return (
    <Page>
      <PageHeader title="About Us" intro="Sparkle Beauty Center" />
      <section className="section about">
        <Reveal dir="right" className="about__text">
          <p className="lede">
            More than just a skincare center — it is a story of challenge and determination.
          </p>
          <p>
            It was officially opened on April 18, 2022, after being destroyed during the Israeli aggression on the sector. Despite the losses, the all-female team behind it rebuilt it anew, making it one of the largest specialized centers for beauty and skincare in the city.
          </p>
        </Reveal>
        <Reveal dir="left" delay={0.15} className="about__photo">
          <img src={gallery[2].src} alt={gallery[2].alt} loading="lazy" />
        </Reveal>
      </section>

      <section className="section facts">
        {facts.map((f, i) => (
          <Reveal key={f.big} delay={i * 0.12} className="fact">
            <strong>{f.big}</strong>
            <span>{f.small}</span>
          </Reveal>
        ))}
      </section>
    </Page>
  )
}
