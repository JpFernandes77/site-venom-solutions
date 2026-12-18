import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import ShimmerButton from '../ui/ShimmerButton'

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  const mx = useMotionValue(-1000)
  const my = useMotionValue(-1000)
  const x = useSpring(mx, { stiffness: 220, damping: 30 })
  const y = useSpring(my, { stiffness: 220, damping: 30 })
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${x}px ${y}px, rgb(16 185 129 / 0.14), transparent 60%)`
  const gridMask = useMotionTemplate`radial-gradient(360px circle at ${x}px ${y}px, black, transparent 70%)`

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }

  return (
    <section
      id="top"
      onMouseMove={onMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-16"
    >
      {/* grade base + grade revelada pelo spotlight */}
      <div aria-hidden className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-grid"
        style={{ maskImage: gridMask, WebkitMaskImage: gridMask, filter: 'brightness(2.2)' }}
      />
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />
      <div aria-hidden className="absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-5xl px-5 py-24 text-center">
        <motion.p
          {...fadeUp(0)}
          className="mx-auto inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-zinc-300 backdrop-blur"
        >
          <span className="size-1.5 rounded-full bg-accent" />
          R$ 20K A R$ 200K/MÊS
        </motion.p>

        <motion.h1
          {...fadeUp(0.1)}
          className="mx-auto mt-8 max-w-4xl text-balance text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          Sua agenda cheia.{' '}
          <span className="bg-gradient-to-r from-accent via-emerald-300 to-accent bg-clip-text text-transparent">
            Zero triagem manual.
          </span>
        </motion.h1>

        <motion.p {...fadeUp(0.2)} className="mx-auto mt-7 max-w-xl text-pretty text-lg text-zinc-400 sm:text-xl">
          IA, Smart Pages e software sob medida para micro e limitadas.
        </motion.p>

        <motion.div {...fadeUp(0.3)} className="mt-10 flex flex-col items-center gap-4">
          <ShimmerButton>Agendar Diagnóstico</ShimmerButton>
          <p className="inline-flex items-center gap-2 text-sm text-zinc-500">
            <span className="size-2 animate-pulse-dot rounded-full bg-accent" />
            3 operações/mês.
          </p>
        </motion.div>
      </div>

      <div aria-hidden className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" />
    </section>
  )
}
