import { useMemo } from 'react'

// Tiny twinkling stars in the background of a section (pure CSS animation).
export default function Sparkles({ count = 12 }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 6 + Math.random() * 12,
        delay: Math.random() * 4,
        dur: 2.5 + Math.random() * 3,
      })),
    [count]
  )
  return (
    <div className="sparkles" aria-hidden="true">
      {stars.map((s) => (
        <svg
          key={s.id}
          className="sparkles__star"
          style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s` }}
          viewBox="0 0 24 24"
        >
          <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" fill="currentColor" />
        </svg>
      ))}
    </div>
  )
}
