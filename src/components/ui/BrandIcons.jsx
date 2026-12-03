// Brand logos as inline SVG so they stay sharp and take the text color (currentColor).
// GitHub comes from Simple Icons; LinkedIn from Font Awesome (Simple Icons no longer includes it).
import { siGithub } from 'simple-icons'
import { faLinkedin } from '@fortawesome/free-brands-svg-icons'

export function GithubIcon({ className = 'size-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={siGithub.path} />
    </svg>
  )
}

export function LinkedinIcon({ className = 'size-4' }) {
  const [width, height, , , path] = faLinkedin.icon
  return (
    <svg viewBox={`0 0 ${width} ${height}`} fill="currentColor" aria-hidden="true" className={className}>
      <path d={path} />
    </svg>
  )
}
