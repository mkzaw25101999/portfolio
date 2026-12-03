import { useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

// A bordered card with a soft cursor spotlight and a slight 3D tilt (mouse only)
export default function TiltCard({ children, className = '' }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const enabled = !reduceMotion && finePointer()

  const onMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)
    const rx = (y / r.height - 0.5) * -4
    const ry = (x / r.width - 0.5) * 4
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`
  }

  const onLeave = () => {
    ref.current.style.transform = ''
  }

  return (
    <div
      ref={ref}
      onMouseMove={enabled ? onMove : undefined}
      onMouseLeave={enabled ? onLeave : undefined}
      className={`group relative h-full overflow-hidden rounded-xl border border-line bg-surface p-6 transition-[transform,border-color] duration-200 ease-out hover:border-accent/40 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 9%, transparent), transparent 60%)',
        }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}
