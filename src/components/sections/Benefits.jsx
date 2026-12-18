import { Clock, Zap, ShieldCheck, TrendingUp } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import GlowCard from '../ui/GlowCard'
import Reveal from '../ui/Reveal'

const benefits = [
  { icon: Clock, title: 'Tempo livre', text: 'Pare de responder a mesma pergunta 40 vezes por dia. Foque em atender e vender.' },
  { icon: Zap, title: 'Resposta instantânea', text: 'Cada lead recebe resposta em segundos, de dia, de noite e no fim de semana.' },
  { icon: ShieldCheck, title: 'Zero leads perdidos', text: 'Todo contato é registrado, qualificado e acompanhado. Nada some no WhatsApp.' },
  { icon: TrendingUp, title: 'Escala', text: 'Atenda o dobro de demanda sem dobrar a equipe. O sistema cresce com você.' },
]

export default function Benefits() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader eyebrow="Benefícios" title="O que muda na sua rotina." />
        <div className="mx-auto mt-16 grid max-w-4xl gap-5 sm:grid-cols-2">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={0.08 * i} className="h-full">
              <GlowCard className="h-full" innerClassName="p-8">
                <div className="flex items-start gap-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/25">
                    <b.icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{b.title}</h3>
                    <p className="mt-2 leading-relaxed text-zinc-400">{b.text}</p>
                  </div>
                </div>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
