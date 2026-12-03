import { skills } from '../data/content'
import Reveal from './ui/Reveal'
import Section from './ui/Section'
import Tags from './ui/Tags'
import TiltCard from './ui/TiltCard'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title={skills.title} sub={skills.sub}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.groups.map(({ icon: Icon, name, items }, i) => (
          <li key={name}>
            <Reveal delay={(i % 3) * 80} className="h-full">
              <TiltCard>
                <h3 className="flex items-center gap-3 font-semibold">
                  <Icon className="size-5 text-accent" aria-hidden="true" />
                  {name}
                </h3>
                <Tags items={items} className="mt-4" />
              </TiltCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
