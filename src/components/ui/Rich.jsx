// Renders text, turning [[this]] into a highlighted phrase
export default function Rich({ text, highlightClass = 'font-medium text-fg' }) {
  return text.split(/\[\[(.+?)\]\]/).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className={highlightClass}>
        {part}
      </strong>
    ) : (
      part
    ),
  )
}
