import Reveal from './Reveal'

// Shared section wrapper: small mono label, heading, optional intro line
export default function Section({ id, eyebrow, title, sub, center = false, children }) {
  return (
    <section id={id} className="border-t border-line py-20 md:py-28">
      <div className={`mx-auto max-w-5xl px-6 ${center ? 'text-center' : ''}`}>
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
          {[sub].flat().filter(Boolean).map((paragraph) => (
            <p key={paragraph} className={`mt-4 max-w-2xl leading-relaxed text-muted ${center ? 'mx-auto' : ''}`}>
              {paragraph}
            </p>
          ))}
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}
