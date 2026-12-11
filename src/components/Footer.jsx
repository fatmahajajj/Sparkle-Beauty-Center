import { Link } from 'react-router-dom'
import { contact, asset } from '../data.js'
import Reveal from './Reveal.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <Reveal className="footer__inner">
        <img src={asset('phote.jpg')} alt="Sparkle Beauty Center logo" width="72" height="72" />
        <p className="footer__tagline" lang="ar" dir="rtl">واحة الجمال</p>
        <div className="footer__links">
          <Link to="/appointment">Book an appointment</Link>
          <a href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={contact.instagram} target="_blank" rel="noreferrer">{contact.instagramHandle}</a>
        </div>
        <p className="footer__legal">
          All rights reserved © to Sparkle Beauty Center 2022 · Designed by Fatma Hajajj
        </p>
      </Reveal>
    </footer>
  )
}
