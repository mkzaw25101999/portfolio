import { useEffect, useState } from 'react'
import { about } from '../data/content'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useReducedMotion'
import Reveal from './ui/Reveal'
import Section from './ui/Section'

// Counts up from 0 to `to` once `run` becomes true
function Counter({ to, suffix, run }) {
  const reduceMotion = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!run || reduceMotion) return
    let frame
    const start = performance.now()
    const step = (now) => {
      const t = Math.min((now - start) / 1400, 1)
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3))))
      if (t < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [run, to, reduceMotion])

  return (
    <>
      <span className="sr-only">{`${to}${suffix}`}</span>
      <span aria-hidden="true">
        {reduceMotion ? to : value}
        {suffix}
      </span>
    </>
  )
}

export default function About() {
  const [ref, inView] = useInView(0.3)

  return (
    <Section id="about" eyebrow="About" title={about.title} sub={about.text}>
      <ul ref={ref} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {about.stats.map((stat, i) => (
          <li key={stat.label}>
            <Reveal delay={i * 80} className="h-full">
              <div className="h-full rounded-xl border border-line bg-surface p-6">
                <p className="font-mono text-4xl font-semibold text-accent">
                  <Counter to={stat.value} suffix={stat.suffix} run={inView} />
                </p>
                <p className="mt-2 text-sm leading-snug text-muted">{stat.label}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
