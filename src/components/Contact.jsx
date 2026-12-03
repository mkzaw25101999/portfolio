import { Copy, FileText, Mail, MapPin } from 'lucide-react'
import { contact, profile } from '../data/content'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'
import Reveal from './ui/Reveal'
import Section from './ui/Section'

const pill = 'inline-flex items-center gap-2 rounded-md border border-line bg-surface px-4 py-2.5 text-sm'

export default function Contact({ onOpenCv, onCopyEmail }) {
  return (
    <Section id="contact" eyebrow="Contact" title={contact.title} sub={contact.text} center>
      <Reveal>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:brightness-110"
          >
            <Mail className="size-4" aria-hidden="true" /> Email me
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            <LinkedinIcon /> Connect on LinkedIn
          </a>
          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            <FileText className="size-4" aria-hidden="true" /> View résumé &amp; CV
          </button>
        </div>

        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          <li className={pill}>
            <Mail className="size-4 text-muted" aria-hidden="true" />
            {profile.email}
            <button
              type="button"
              onClick={onCopyEmail}
              className="ml-1 inline-flex items-center gap-1 text-xs text-muted transition-colors hover:text-accent"
              aria-label="Copy email address"
            >
              <Copy className="size-3.5" aria-hidden="true" /> copy
            </button>
          </li>
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pill} transition-colors hover:border-accent hover:text-accent`}
            >
              <GithubIcon className="size-4 text-muted" /> {profile.githubLabel}
            </a>
          </li>
          <li className={pill}>
            <MapPin className="size-4 text-muted" aria-hidden="true" /> {profile.location}
          </li>
        </ul>
      </Reveal>
    </Section>
  )
}
