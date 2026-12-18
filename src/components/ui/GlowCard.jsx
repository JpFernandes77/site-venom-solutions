import { useRef } from 'react'

/** Card com brilho na borda que segue o mouse. */
export default function GlowCard({ children, className = '', innerClassName = '' }) {
  const ref = useRef(null)

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--x', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group relative rounded-2xl bg-line p-px ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(320px circle at var(--x) var(--y), rgb(16 185 129 / 0.75), transparent 45%)',
        }}
      />
      <div className={`relative h-full overflow-hidden rounded-[15px] bg-card ${innerClassName}`}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(420px circle at var(--x) var(--y), rgb(16 185 129 / 0.07), transparent 50%)',
          }}
        />
        <div className="relative h-full">{children}</div>
      </div>
    </div>
  )
}
