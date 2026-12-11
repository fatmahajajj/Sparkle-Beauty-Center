import { motion } from 'framer-motion'

// Wraps every page: fade + rise on enter, soft fade on exit.
export default function Page({ children, className = '' }) {
  return (
    <motion.main
      id="main"
      className={`page ${className}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  )
}
