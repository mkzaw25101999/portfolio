import { useEffect, useRef, useState } from 'react'
import { Download, Mail, MapPin, Phone, X } from 'lucide-react'
import { cv, documents, education, experience, profile, skills } from '../data/content'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'
import Rich from './ui/Rich'

function Heading({ children }) {
  return <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{children}</h3>
}

const phoneRow = { Icon: Phone, text: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` }
const emailRow = { Icon: Mail, text: profile.email, href: `mailto:${profile.email}` }
const locationRow = { Icon: MapPin, text: profile.location }

function ContactList({ rows }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {rows.map(({ Icon, text, href }) => (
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
  )
}

function JobList({ jobs, highlights = false }) {
  return (
    <ol className="mt-4 space-y-8">
      {jobs.map((job) => (
        <li key={job.company}>
          <h4 className="font-semibold">
            {job.role} · <span className="font-normal text-muted">{job.company}</span>
          </h4>
          <p className="mt-0.5 font-mono text-xs text-muted">
            {job.where} · {job.when}
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-muted">
            {job.bullets.map((b) => (
              <li key={b}>{highlights ? <Rich text={b} highlightClass="font-normal" /> : b}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}

// Two-column page: details on the left, main content on the right
function Page({ aside, children }) {
  return (
    <div className="grid gap-10 px-5 py-8 md:grid-cols-[15rem_1fr] md:px-8">
      <aside className="space-y-8 text-sm">{aside}</aside>
      <div className="space-y-10 md:border-l md:border-line md:pl-10">{children}</div>
    </div>
  )
}

function ResumePanel() {
  return (
    <Page
      aside={
        <>
          <section>
            <Heading>Contact</Heading>
            <ContactList
              rows={[
                phoneRow,
                emailRow,
                locationRow,
                { Icon: LinkedinIcon, text: profile.linkedinLabel, href: profile.linkedin },
                { Icon: GithubIcon, text: profile.githubLabel, href: profile.github },
              ]}
            />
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
        </>
      }
    >
      <section>
        <Heading>Work experience</Heading>
        <JobList jobs={experience.jobs} highlights />
      </section>
    </Page>
  )
}

function CvPanel() {
  return (
    <Page
      aside={
        <>
          <section>
            <Heading>Contact</Heading>
            <ContactList rows={[phoneRow, emailRow, locationRow]} />
          </section>
          <section>
            <Heading>Education</Heading>
            <ul className="mt-3 space-y-4">
              {cv.education.map((s) => (
                <li key={s.degree}>
                  <p className="font-medium">{s.degree}</p>
                  <p className="text-muted">{s.school}</p>
                  <p className="mt-0.5 font-mono text-xs text-muted">{s.when}</p>
                  {s.notes.length > 0 && (
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-muted marker:text-muted">
                      {s.notes.map((n) => (
                        <li key={n}>{n}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <Heading>Skills</Heading>
            <ul className="mt-3 space-y-1.5 text-muted">
              {cv.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </section>
        </>
      }
    >
      <section>
        <Heading>Summary</Heading>
        <p className="mt-4 text-sm leading-relaxed text-muted">{cv.summary}</p>
      </section>
      <section>
        <Heading>Work experience</Heading>
        <JobList jobs={cv.jobs} />
      </section>
    </Page>
  )
}

const tabs = [
  { id: 'resume', label: 'Résumé', subtitle: profile.cvTitle, Panel: ResumePanel },
  { id: 'cv', label: 'CV', subtitle: cv.title, Panel: CvPanel },
]

// Résumé and CV, laid out in the site's style, in a native <dialog> (Esc closes it, focus stays inside)
export default function ResumeModal({ open, onClose }) {
  const dialog = useRef(null)
  const tabRefs = useRef([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = dialog.current
    if (open && !el.open) {
      setActive(0)
      el.showModal()
      document.documentElement.style.overflow = 'hidden'
    } else if (!open && el.open) {
      el.close()
    }
    if (!open) document.documentElement.style.overflow = ''
  }, [open])

  const selectTab = (index) => {
    setActive(index)
    dialog.current.scrollTop = 0
  }

  // Left/right arrow keys move between tabs (standard tab keyboard behaviour)
  const onTabKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const next = (active + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length
    selectTab(next)
    tabRefs.current[next].focus()
  }

  const { subtitle, Panel } = tabs[active]

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}
      aria-labelledby="cv-title"
      className="m-auto max-h-[92dvh] w-[min(56rem,calc(100%-1.5rem))] max-w-none overflow-y-auto rounded-xl border border-line bg-bg p-0 text-fg backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <header className="sticky top-0 z-10 border-b border-line bg-bg/95 px-5 pt-4 backdrop-blur md:px-8">
        {/* Phone: name + close on the first row, downloads below. Wider screens: one row. */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <div className="min-w-0 flex-1">
            <h2 id="cv-title" className="text-xl font-semibold tracking-tight md:text-2xl">
              {profile.name}
            </h2>
            <p className="mt-0.5 font-mono text-xs text-muted">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close résumé and CV"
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
                  i === active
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
        </div>

        <div role="tablist" aria-label="Document" className="mt-4 flex gap-6">
          {tabs.map(({ id, label }, i) => (
            <button
              key={id}
              ref={(el) => (tabRefs.current[i] = el)}
              id={`tab-${id}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`panel-${id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => selectTab(i)}
              onKeyDown={onTabKey}
              className={`-mb-px border-b-2 pb-3 text-sm font-semibold transition-colors ${
                i === active ? 'border-accent text-fg' : 'border-transparent text-muted hover:text-fg'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <div role="tabpanel" id={`panel-${tabs[active].id}`} aria-labelledby={`tab-${tabs[active].id}`}>
        <Panel />
      </div>
    </dialog>
  )
}
