export default function Tags({ items, className = 'mt-5' }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-line px-2 py-1 font-mono text-xs text-muted transition-colors hover:border-accent/50 hover:text-accent"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
