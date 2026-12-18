import Logo from '../ui/Logo'
import { InstagramIcon, LinkedinIcon } from '../ui/SocialIcons'
import { SOCIALS } from '../../lib/constants'

const icons = { instagram: InstagramIcon, linkedin: LinkedinIcon }

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row">
        <Logo size={28} />
        <ul className="flex items-center gap-3">
          {SOCIALS.map((s) => {
            const Icon = icons[s.id]
            return (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full border border-line bg-card text-zinc-400 transition-all duration-300 hover:border-accent/50 hover:text-accent hover:shadow-[0_0_20px_-4px_rgb(16_185_129/0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <Icon className="size-[18px]" />
                </a>
              </li>
            )
          })}
        </ul>
        <p className="text-sm text-zinc-500">Venom Solutions © 2026</p>
      </div>
    </footer>
  )
}
