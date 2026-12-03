import { useEffect, useRef } from 'react'
import { Download, Mail, MapPin, Phone, X } from 'lucide-react'
import { documents, education, experience, profile, skills } from '../data/content'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'
import Rich from './ui/Rich'

function Heading({ children }) {
  return <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{children}</h3>
}

const contactRows = [
  { Icon: Phone, text: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { Icon: Mail, text: profile.email, href: `mailto:${profile.email}` },
  { Icon: MapPin, text: profile.location },
  { Icon: LinkedinIcon, text: profile.linkedinLabel, href: profile.linkedin },
  { Icon: GithubIcon, text: profile.githubLabel, href: profile.github },
]

// The résumé, laid out in the site's style, in a native <dialog> (Esc closes it, focus stays inside)
export default function ResumeModal({ open, onClose }) {
  const dialog = useRef(null)

  useEffect(() => {
    const el = dialog.current
    if (open && !el.open) {
      el.showModal()
      document.documentElement.style.overflow = 'hidden'
    } else if (!open && el.open) {
      el.close()
    }
    if (!open) document.documentElement.style.overflow = ''
  }, [open])

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      aria-labelledby="cv-title"
      className="m-auto max-h-[92dvh] w-[min(56rem,calc(100%-1.5rem))] max-w-none overflow-y-auto rounded-xl border border-line bg-bg p-0 text-fg backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      {/* Phone: name + close on the first row, downloads below. Wider screens: one row. */}
      <header className="sticky top-0 z-10 flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line bg-bg/95 px-5 py-4 backdrop-blur md:px-8">
        <div className="min-w-0 flex-1">
          <h2 id="cv-title" className="text-xl font-semibold tracking-tight md:text-2xl">
            {profile.name}
          </h2>
          <p className="mt-0.5 font-mono text-xs text-muted">{profile.cvTitle}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close résumé"
          className="order-2 grid size-9 shrink-0 place-items-center rounded-md border border-line transition-colors hover:border-accent hover:text-accent sm:order-3"
        >
          <X className="size-4" />
        </button>
        <div className="order-3 flex w-full items-center gap-2 sm:order-2 sm:w-auto">
          {documents.map(({ label, file, saveAs }, i) => (
            <a
              key={file}
              href={`${import.meta.env.BASE_URL}${file}`}
              download={saveAs}
              aria-label={`Download ${label} (PDF)`}
              className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition ${
                i === 0
                  ? 'bg-accent text-accent-ink hover:brightness-110'
                  : 'border border-line hover:border-accent hover:text-accent'
              }`}
            >
              <Download className="size-4" aria-hidden="true" />
              {label}
              <span className="hidden sm:inline">(PDF)</span>
            </a>
          ))}
        </div>
      </header>

      <div className="grid gap-10 px-5 py-8 md:grid-cols-[15rem_1fr] md:px-8">
        <aside className="space-y-8 text-sm">
          <section>
            <Heading>Contact</Heading>
            <ul className="mt-3 space-y-2.5">
              {contactRows.map(({ Icon, text, href }) => (
                <li key={text} className="flex items-center gap-2.5">
                  <Icon className="size-4 shrink-0 text-muted" aria-hidden="true" />
                  {href ? (
                    <a
                      href={href}
                      {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="break-all transition-colors hover:text-accent"
                    >
                      {text}
                    </a>
                  ) : (
                    <span>{text}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <Heading>Education</Heading>
            <ul className="mt-3 space-y-4">
              {education.schools.map((s) => (
                <li key={s.degree}>
                  <p className="font-medium">{s.degree}</p>
                  <p className="text-muted">{s.school}</p>
                  <p className="mt-0.5 font-mono text-xs text-muted">{s.when}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <Heading>Key skills</Heading>
            <ul className="mt-3 space-y-2">
              {skills.groups.map((g) => (
                <li key={g.name} className="leading-relaxed">
                  <span className="font-medium">{g.name}:</span> <span className="text-muted">{g.items.join(', ')}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <Heading>Languages</Heading>
            <ul className="mt-3 space-y-1">
              {education.languages.map((l) => (
                <li key={l.name}>
                  {l.name} <span className="text-muted">({l.level})</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>

        <section className="md:border-l md:border-line md:pl-10">
          <Heading>Work experience</Heading>
          <ol className="mt-4 space-y-8">
            {experience.jobs.map((job) => (
              <li key={job.company}>
                <h4 className="font-semibold">
                  {job.role} · <span className="font-normal text-muted">{job.company}</span>
                </h4>
                <p className="mt-0.5 font-mono text-xs text-muted">
                  {job.where} · {job.when}
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-muted">
                  {job.bullets.map((b) => (
                    <li key={b}>
                      <Rich text={b} highlightClass="font-normal" />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </dialog>
  )
}
