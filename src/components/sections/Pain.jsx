import { Hourglass, MessageCircleOff, MousePointerClick, Filter } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import GlowCard from '../ui/GlowCard'
import Reveal from '../ui/Reveal'

const pains = [
  {
    icon: MessageCircleOff,
    title: 'Demora no WhatsApp',
    text: 'O lead chama, ninguém responde na hora. Ele fecha com quem respondeu primeiro.',
  },
  {
    icon: Filter,
    title: 'Triagem manual',
    text: 'Sua equipe gasta horas filtrando curioso de cliente, em vez de atender quem vai comprar.',
  },
]

export default function Pain() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="O problema"
          title={
            <>
              Lucro vaza entre <span className="text-accent">clique</span> e{' '}
              <span className="text-accent">resposta</span>.
            </>
          }
        />

        {/* fluxo do vazamento */}
        <Reveal delay={0.1} className="mx-auto mt-14 flex max-w-3xl items-center justify-between gap-3 text-sm">
          <FlowNode icon={MousePointerClick} label="Clique" />
          <div className="relative h-px flex-1 bg-gradient-to-r from-accent/60 via-red-500/60 to-zinc-700">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-0.5 text-[11px] font-medium text-red-400">
              lead esfria
            </span>
          </div>
          <FlowNode icon={Hourglass} label="Resposta" muted />
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-2">
          {pains.map((p, i) => (
            <Reveal key={p.title} delay={0.1 * i}>
              <GlowCard innerClassName="p-7">
                <p.icon className="size-6 text-red-400" />
                <h3 className="mt-5 text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-zinc-400">{p.text}</p>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function FlowNode({ icon: Icon, label, muted }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span
        className={`grid size-12 place-items-center rounded-xl border bg-card ${
          muted ? 'border-line text-zinc-500' : 'border-accent/40 text-accent'
        }`}
      >
        <Icon className="size-5" />
      </span>
      <span className={muted ? 'text-zinc-500' : 'text-zinc-300'}>{label}</span>
    </div>
  )
}
