import { Languages } from 'lucide-react'
import { education } from '../data/content'
import { useInView } from '../hooks/useInView'
import Reveal from './ui/Reveal'
import Section from './ui/Section'
import TiltCard from './ui/TiltCard'

function LanguageBars() {
  const [ref, inView] = useInView(0.3)
  return (
    <ul ref={ref} className="mt-4 space-y-4">
      {education.languages.map(({ name, level, percent }) => (
        <li key={name}>
          <div className="flex justify-between text-sm">
            <span>{name}</span>
            <span className="text-muted">{level}</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-1000 ease-out motion-reduce:transition-none"
              style={{ width: inView ? `${percent}%` : '0%' }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title={education.title} sub={education.sub}>
      <ul className="grid gap-5 md:grid-cols-3">
        {education.schools.map(({ icon: Icon, when, degree, school }, i) => (
          <li key={degree}>
            <Reveal delay={i * 80} className="h-full">
              <TiltCard>
                <Icon className="size-6 text-accent" aria-hidden="true" />
                <p className="mt-5 font-mono text-xs uppercase tracking-wider text-muted">{when}</p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">{degree}</h3>
                <p className="mt-2 text-muted">{school}</p>
              </TiltCard>
            </Reveal>
          </li>
        ))}
        <li>
          <Reveal delay={160} className="h-full">
            <TiltCard>
              <Languages className="size-6 text-accent" aria-hidden="true" />
              <p className="mt-5 font-mono text-xs uppercase tracking-wider text-muted">Languages</p>
              <LanguageBars />
            </TiltCard>
          </Reveal>
        </li>
      </ul>
    </Section>
  )
}
