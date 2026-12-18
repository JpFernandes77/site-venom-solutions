import { Building2, Store, Stethoscope, Scale, Wrench, GraduationCap, Dumbbell } from 'lucide-react'
import GlowCard from '../ui/GlowCard'
import Reveal from '../ui/Reveal'

const niches = [
  { icon: Stethoscope, label: 'Clínicas' },
  { icon: Scale, label: 'Escritórios' },
  { icon: Store, label: 'Comércio' },
  { icon: Wrench, label: 'Serviços' },
  { icon: GraduationCap, label: 'Educação' },
  { icon: Dumbbell, label: 'Academias' },
]

export default function Audience() {
  return (
    <section id="publico" className="relative scroll-mt-16 py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <GlowCard innerClassName="p-8 sm:p-12">
            <div className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Para quem é</p>
                <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Microempresas e LTDAs.
                </h2>
                <p className="mt-5 text-lg text-zinc-400">
                  Faturando de <span className="font-semibold text-white">R$ 20k a R$ 200k/mês</span>, em
                  qualquer nicho, que já têm demanda e querem parar de perder venda no atendimento.
                </p>
                <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-line bg-bg px-4 py-3">
                  <Building2 className="size-5 text-accent" />
                  <span className="text-sm text-zinc-300">ME · EPP · LTDA</span>
                </div>
              </div>

              <ul className="grid grid-cols-2 gap-3">
                {niches.map((n) => (
                  <li
                    key={n.label}
                    className="flex items-center gap-3 rounded-xl border border-line bg-bg/60 px-4 py-3.5 text-sm text-zinc-300 transition-colors hover:border-accent/40 hover:text-white"
                  >
                    <n.icon className="size-4 text-accent" />
                    {n.label}
                  </li>
                ))}
                <li className="col-span-2 text-center text-xs text-zinc-500">…e qualquer outro nicho.</li>
              </ul>
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  )
}
