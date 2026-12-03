import { experience } from '../data/content'
import Reveal from './ui/Reveal'
import Rich from './ui/Rich'
import Section from './ui/Section'
import Tags from './ui/Tags'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title={experience.title} sub={experience.sub}>
      <ol className="relative border-l border-line">
        {experience.jobs.map((job) => (
          <li key={job.company} className="relative pb-14 pl-8 last:pb-0 md:pl-10">
            <span
              aria-hidden="true"
              className={`absolute top-2 -left-[5px] size-2.5 rounded-full border-2 ${
                job.current ? 'border-accent bg-accent ring-4 ring-accent/20' : 'border-muted bg-bg'
              }`}
            />
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3 className="text-lg font-semibold tracking-tight">
                  {job.role} · <span className="font-normal text-muted">{job.company}</span>
                </h3>
                <span className="font-mono text-xs text-muted">{job.when}</span>
              </div>
              <p className="mt-1 text-sm text-muted">{job.where}</p>
              <ul className="mt-5 space-y-2.5">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-muted/60" />
                    <span>
                      <Rich text={bullet} />
                    </span>
                  </li>
                ))}
              </ul>
              <Tags items={job.tags} />
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
