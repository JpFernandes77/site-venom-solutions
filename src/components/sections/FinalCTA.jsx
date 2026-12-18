import ShimmerButton from '../ui/ShimmerButton'
import Reveal from '../ui/Reveal'

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-32">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[360px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[120px]" />
      <Reveal className="relative mx-auto max-w-3xl px-5 text-center">
        <h2 className="text-balance text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
          Pare de perder lead no WhatsApp.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-400">
          No diagnóstico, mapeamos onde sua operação vaza lucro e o que automatizar primeiro.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4">
          <ShimmerButton>Agendar Diagnóstico</ShimmerButton>
          <p className="inline-flex items-center gap-2 text-sm text-zinc-500">
            <span className="size-2 animate-pulse-dot rounded-full bg-accent" />
            Apenas 3 operações/mês.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
