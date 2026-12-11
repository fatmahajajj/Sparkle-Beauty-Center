import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Page from '../components/Page.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { gallery } from '../data.js'

export default function Creativity() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((a) => (a + 1) % gallery.length)
      if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + gallery.length) % gallery.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <Page>
      <PageHeader title="Sparkle Graduates ✨" intro="Looks created by our graduates. Tap a photo to see it larger." />
      <section className="section">
        <div className="gallery">
          {gallery.map((g, i) => (
            <Reveal key={g.src} delay={i * 0.14} dir="zoom" className="gallery__cell">
              <button className="gallery__btn" onClick={() => setActive(i)} aria-label={`Open: ${g.alt}`}>
                <motion.img layoutId={`img-${i}`} whileHover={{ scale: 1.07 }} transition={{ duration: 0.6 }} src={g.src} alt={g.alt} loading="lazy" />
                <span className="gallery__veil" aria-hidden="true">View</span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
          >
            <motion.img layoutId={`img-${active}`} src={gallery[active].src} alt={gallery[active].alt} onClick={(e) => e.stopPropagation()} />
            <button className="lightbox__close" onClick={() => setActive(null)} aria-label="Close">✕</button>
            <button className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); setActive((active - 1 + gallery.length) % gallery.length) }} aria-label="Previous photo">‹</button>
            <button className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); setActive((active + 1) % gallery.length) }} aria-label="Next photo">›</button>
          </motion.div>
        )}
      </AnimatePresence>
    </Page>
  )
}
