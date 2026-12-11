import { motion } from 'framer-motion'
import Sparkles from './Sparkles.jsx'

const word = {
  hidden: { opacity: 0, y: '100%' },
  show: (i) => ({ opacity: 1, y: 0, transition: { delay: 0.15 + i * 0.09, duration: 0.7, ease: [0.22, 1, 0.36, 1] } }),
}

// Big page title: each word slides up from behind a mask.
export default function PageHeader({ title, intro }) {
  return (
    <header className="pagehead">
      <Sparkles count={9} />
      <h1 className="pagehead__title" aria-label={title}>
        {title.split(' ').map((w, i) => (
          <span className="mask" key={i} aria-hidden="true">
            <motion.span custom={i} variants={word} initial="hidden" animate="show">{w}&nbsp;</motion.span>
          </span>
        ))}
      </h1>
      {intro && (
        <motion.p className="pagehead__intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}>
          {intro}
        </motion.p>
      )}
      <motion.span className="pagehead__line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }} />
    </header>
  )
}
