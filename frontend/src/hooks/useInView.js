import { useEffect, useRef, useState } from 'react'

export function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0, ...options }
    )

    // Fallback: force visible after 1s in case IntersectionObserver doesn't fire
    const fallback = setTimeout(() => setInView(true), 1000)

    observer.observe(el)
    return () => { observer.disconnect(); clearTimeout(fallback) }
  }, [])

  return [ref, inView]
}
