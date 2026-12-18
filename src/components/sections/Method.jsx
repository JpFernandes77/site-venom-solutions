import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Magnet, BrainCircuit, Rocket } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import GlowCard from '../ui/GlowCard'

const steps = [
  {
    n: '01',
    icon: Magnet,
    title: 'Captura',
    text: 'Smart Pages com SEO e GEO, que aparecem no Google e nas IAs. Cada formulário cai direto no seu banco de dados.',
    tags: ['SEO', 'GEO', 'Form → DB'],
  },
  {
    n: '02',
    icon: BrainCircuit,
    title: 'Qualificação',
    text: 'IA no WhatsApp responde na hora, faz as perguntas certas e separa quem está pronto para comprar. Orquestrado com n8n.',
    tags: ['IA', 'n8n', 'WhatsApp'],
  },
  {
    n: '03',
    icon: Rocket,
    title: 'Escala',
    text: 'Lead qualificado vira horário na agenda. Depois, apps e MicroSaaS para rodar a operação sem depender de planilha.',
    tags: ['Agenda', 'Apps', 'MicroSaaS'],
  },
]

export default function Method() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 })

  return (
    <section id="metodo" className="relative scroll-mt-16 py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader eyebrow="O método" title="Do clique à agenda, em 3 passos." />

        <div ref={ref} className="relative mx-auto mt-16 max-w-3xl">
          {/* trilho + linha que preenche no scroll */}
          <div aria-hidden className="absolute bottom-0 left-6 top-0 w-px bg-line md:left-1/2" />
          <motion.div
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-6 top-0 w-px origin-top bg-gradient-to-b from-accent via-accent to-emerald-300 shadow-[0_0_12px_rgb(16_185_129/0.8)] md:left-1/2"
          />

          <ol className="space-y-14">
            {steps.map((s, i) => (
              <Step key={s.n} step={s} index={i} progress={progress} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Step({ step, index, progress }) {
  const threshold = (index + 0.15) / 3
  const active = useTransform(progress, [threshold - 0.05, threshold], [0, 1])
  const right = index % 2 === 1

  return (
    <li className={`relative pl-16 md:grid md:grid-cols-2 md:gap-16 md:pl-0`}>
      <motion.span
        aria-hidden
        className="absolute left-6 top-7 z-10 grid size-4 -translate-x-1/2 place-items-center rounded-full border border-line bg-bg md:left-1/2"
      >
        <motion.span style={{ opacity: active, scale: active }} className="size-2.5 rounded-full bg-accent shadow-[0_0_14px_rgb(16_185_129)]" />
      </motion.span>

      <motion.div
        initial={{ opacity: 0, x: right ? 30 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={right ? 'md:col-start-2' : 'md:col-start-1'}
      >
        <GlowCard innerClassName="p-7">
          <div className="flex items-center justify-between">
            <step.icon className="size-6 text-accent" />
            <span className="font-mono text-sm text-zinc-600">{step.n}</span>
          </div>
          <h3 className="mt-5 text-xl font-semibold text-white">{step.title}</h3>
          <p className="mt-2 leading-relaxed text-zinc-400">{step.text}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {step.tags.map((t) => (
              <li key={t} className="rounded-full border border-line bg-bg px-3 py-1 text-xs text-zinc-400">
                {t}
              </li>
            ))}
          </ul>
        </GlowCard>
      </motion.div>
    </li>
  )
}
