import { Bot, LayoutTemplate, Smartphone, Boxes, Check } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import GlowCard from '../ui/GlowCard'
import Reveal from '../ui/Reveal'

const services = [
  {
    icon: Bot,
    title: 'Automação IA',
    text: 'Atendimento e triagem no WhatsApp 24/7, integrados ao seu processo.',
    items: ['Agentes de IA', 'Fluxos n8n', 'Integração com CRM'],
  },
  {
    icon: LayoutTemplate,
    title: 'Smart Pages',
    text: 'Páginas sob medida que ranqueiam e capturam dados limpos.',
    items: ['100% custom', 'SEO + GEO', 'Formulário → banco de dados'],
  },
  {
    icon: Smartphone,
    title: 'Aplicativos',
    text: 'Apps internos ou para seus clientes, feitos para o seu fluxo.',
    items: ['Web e mobile', 'Painéis de gestão', 'Agendamento'],
  },
  {
    icon: Boxes,
    title: 'MicroSaaS',
    text: 'Transforme seu processo em software próprio e recorrente.',
    items: ['Produto enxuto', 'Assinatura', 'Escalável'],
  },
]

export default function Services() {
  return (
    <section id="servicos" className="relative scroll-mt-16 py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          eyebrow="Serviços"
          title="Tudo que a sua operação precisa para rodar sozinha."
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={0.08 * i} className="h-full">
              <GlowCard className="h-full" innerClassName="p-6">
                <span className="grid size-11 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                  <s.icon className="size-5" />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.text}</p>
                <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-2 text-sm text-zinc-300">
                      <Check className="size-4 shrink-0 text-accent" />
                      {it}
                    </li>
                  ))}
                </ul>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
