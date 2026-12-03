import { ArrowRight, FileText, MapPin } from 'lucide-react'
import { profile } from '../data/content'
import { useTyping } from '../hooks/useTyping'
import Reveal from './ui/Reveal'
import Rich from './ui/Rich'
import SocialLinks from './ui/SocialLinks'

export default function Hero({ onOpenCv }) {
  const typed = useTyping(profile.roles)

  return (
    <header id="top" className="mx-auto grid max-w-5xl items-center gap-12 px-6 pt-12 pb-20 md:grid-cols-[1.5fr_1fr] md:pt-24 md:pb-28">
      <div className="order-2 md:order-1">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
            <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-emerald-500" />
            {/* Non-breaking hyphens so "full-stack" never splits across lines on small phones */}
            <span className="text-balance">{profile.status.replace(/-/g, '‑')}</span>
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Hi, I'm {profile.name}
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-4 h-8 font-mono text-lg text-muted md:text-xl">
            <span className="sr-only">{profile.roles.join(', ')}</span>
            <span aria-hidden="true">
              <span className="text-fg">{typed}</span>
              <span className="ml-1 inline-block h-5 w-2 translate-y-0.5 animate-blink bg-accent motion-reduce:animate-none" />
            </span>
          </p>
        </Reveal>

        <Reveal delay={300}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            <Rich text={profile.intro} />
          </p>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:brightness-110"
            >
              Get in touch <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#experience"
              className="rounded-md border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              View my work
            </a>
            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              <FileText className="size-4" aria-hidden="true" /> View résumé &amp; CV
            </button>
          </div>
        </Reveal>

        <Reveal delay={500}>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-2 text-sm text-muted">
              <MapPin className="size-4" aria-hidden="true" /> {profile.location}
            </span>
            <SocialLinks labels />
          </div>
        </Reveal>
      </div>

      <Reveal className="order-1 md:order-2">
        <div className="relative mx-auto w-44 sm:w-56 md:w-full md:max-w-xs">
          <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-muted/40" />
          <img
            src={`${import.meta.env.BASE_URL}images/profile.jpg`}
            alt={`Portrait of ${profile.name}`}
            width="747"
            height="940"
            fetchPriority="high"
            className="relative aspect-[3/4] w-full rounded-2xl border border-line object-cover object-[50%_30%]"
          />
        </div>
      </Reveal>
    </header>
  )
}
