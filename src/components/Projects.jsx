import { projects } from '../data/content'
import Reveal from './ui/Reveal'
import Section from './ui/Section'
import Tags from './ui/Tags'
import TiltCard from './ui/TiltCard'

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title={projects.title} sub={projects.sub}>
      <ul className="grid gap-5 md:grid-cols-2">
        {projects.items.map(({ icon: Icon, featured, kicker, title, text, tags }, i) => (
          <li key={title} className={featured ? 'md:col-span-2' : ''}>
            <Reveal delay={i * 80} className="h-full">
              <TiltCard className={featured ? 'md:p-8' : ''}>
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-10 place-items-center rounded-lg bg-accent/10 text-accent">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  {featured && (
                    <span className="rounded border border-accent/50 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                      Featured
                    </span>
                  )}
                </div>
                <p className="mt-5 font-mono text-xs uppercase tracking-wider text-muted">{kicker}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">{title}</h3>
                <p className={`mt-3 leading-relaxed text-muted ${featured ? 'max-w-3xl' : ''}`}>{text}</p>
                <Tags items={tags} />
              </TiltCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
