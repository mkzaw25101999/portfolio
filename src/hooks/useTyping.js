import { useEffect, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

// Types each word, pauses, deletes it, and moves to the next one
export function useTyping(words) {
  const reduceMotion = useReducedMotion()
  const [text, setText] = useState('')

  useEffect(() => {
    if (reduceMotion) return
    let wordIndex = 0
    let charIndex = 0
    let deleting = false
    let timer

    const tick = () => {
      const word = words[wordIndex]
      setText(word.slice(0, charIndex))
      if (!deleting && charIndex < word.length) {
        charIndex++
        timer = setTimeout(tick, 70)
      } else if (!deleting) {
        deleting = true
        timer = setTimeout(tick, 1800)
      } else if (charIndex > 0) {
        charIndex--
        timer = setTimeout(tick, 35)
      } else {
        deleting = false
        wordIndex = (wordIndex + 1) % words.length
        timer = setTimeout(tick, 350)
      }
    }
    timer = setTimeout(tick, 700)
    return () => clearTimeout(timer)
  }, [words, reduceMotion])

  return reduceMotion ? words[0] : text
}
