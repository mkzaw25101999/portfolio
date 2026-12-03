import { Mail } from 'lucide-react'
import { profile } from '../../data/content'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

const links = [
  { label: 'GitHub', href: profile.github, Icon: GithubIcon, external: true },
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon, external: true },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: ({ className }) => <Mail className={className} aria-hidden="true" /> },
]

// GitHub, LinkedIn and email links. `labels` shows the name next to each icon.
export default function SocialLinks({ labels = false, className = '' }) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-5 gap-y-2 ${className}`}>
      {links.map(({ label, href, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            aria-label={labels ? undefined : label}
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            <Icon className="size-4" />
            {labels && <span>{label}</span>}
          </a>
        </li>
      ))}
    </ul>
  )
}
