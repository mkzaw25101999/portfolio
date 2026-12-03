import { profile } from '../data/content'
import SocialLinks from './ui/SocialLinks'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name} · Built with React &amp; Tailwind CSS
        </p>
        <SocialLinks />
      </div>
    </footer>
  )
}
