import { ArrowUpRight } from 'lucide-react'
import { CTA_URL } from '../../lib/constants'

const sizes = {
  sm: 'h-9 px-4 text-sm gap-1.5',
  lg: 'h-12 px-7 text-base gap-2',
}

export default function ShimmerButton({ children, size = 'lg', href = CTA_URL, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-accent font-semibold text-zinc-950 shadow-[0_0_24px_-4px_rgb(16_185_129/0.6)] transition-all duration-300 hover:shadow-[0_0_40px_-4px_rgb(16_185_129/0.8)] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${sizes[size]} ${className}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-white/60 to-transparent"
      />
      <span className="relative">{children}</span>
      <ArrowUpRight className="relative size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}
