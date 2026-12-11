import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { asset } from '../data.js'
import Sparkles from './Sparkles.jsx'

const FULL = 'Welcome to Sparkle Beauty Center'

function useTypewriter(text, speed = 70, startDelay = 700, disabled = false) {
  const [out, setOut] = useState(disabled ? text : '')
  useEffect(() => {
    if (disabled) { setOut(text); return }
    let i = 0
    let t
    const tick = () => {
      i += 1
      setOut(text.slice(0, i))
      if (i < text.length) t = setTimeout(tick, speed)
    }
    t = setTimeout(tick, startDelay)
    return () => clearTimeout(t)
  }, [text, speed, startDelay, disabled])
  return out
}

export default function Hero() {
  const reduce = useReducedMotion()
  const typed = useTypewriter(FULL, 70, 700, reduce)
  const videoRef = useRef(null)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(true)

  const toggleSound = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
    if (!v.muted && v.paused) v.play()
  }
  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) { v.play(); setPlaying(true) } else { v.pause(); setPlaying(false) }
  }

  return (
    <section className="hero">
      <div className="hero__bg" style={{ backgroundImage: `url(${asset('poster.jpg')})` }} aria-hidden="true" />
      <div className="hero__shade" aria-hidden="true" />
      <Sparkles count={18} />

      <div className="hero__grid">
        <div className="hero__text">
          <motion.p className="hero__kicker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            Gaza · Al-Rimal
          </motion.p>

          <h1 className="hero__title" aria-label={FULL}>
            <span aria-hidden="true">{typed}<i className="caret" /></span>
          </h1>

          <motion.p className="hero__lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, duration: 0.8 }}>
            Makeup, skin care, hair, nails and lashes, by an all-female team that rebuilt the center and made it one of the largest in the city.
          </motion.p>

          <motion.div className="hero__cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.6, duration: 0.8 }}>
            <Link to="/appointment" className="btn btn--gold">Book an appointment</Link>
            <Link to="/services" className="btn btn--ghost">See services</Link>
          </motion.div>
        </div>

        <motion.div
          className="hero__stage"
          initial={{ opacity: 0, scale: 0.86, y: 60 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="arch">
            <video
              ref={videoRef}
              className="arch__video"
              src={asset('Whats.mp4')}
              poster={asset('poster.jpg')}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
            <div className="arch__controls">
              <button onClick={togglePlay} aria-label={playing ? 'Pause video' : 'Play video'}>{playing ? '❚❚' : '▶'}</button>
              <button onClick={toggleSound} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>{muted ? '🔇' : '🔊'}</button>
            </div>
          </div>
          <span className="arch__ring" aria-hidden="true" />
        </motion.div>
      </div>

      <motion.a
        href="#story"
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        aria-label="Scroll down"
      >
        <span />
      </motion.a>
    </section>
  )
}
