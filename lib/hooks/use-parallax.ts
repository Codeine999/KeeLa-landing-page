"use client"

import { useEffect, useRef, useState } from "react"

type ParallaxOptions = {
  /** Fraction of the element's distance from viewport-center used as offset. Negative reverses direction. */
  speed?: number
  /** Max |offset| in px. */
  clamp?: number
}

/**
 * Ties an element's vertical offset to scroll position relative to the
 * viewport, for background/decorative layers. Only runs while the element
 * is near the viewport and is a no-op under prefers-reduced-motion.
 */
export function useParallax<T extends Element>({
  speed = 0.15,
  clamp = 80,
}: ParallaxOptions = {}) {
  const ref = useRef<T>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (reduce) return

    let active = false
    let ticking = false

    const update = () => {
      ticking = false
      if (!active) return
      const rect = el.getBoundingClientRect()
      const viewportCenter = window.innerHeight / 2
      const elCenter = rect.top + rect.height / 2
      const delta = (viewportCenter - elCenter) * speed
      setOffset(Math.max(-clamp, Math.min(clamp, delta)))
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        active = entry.isIntersecting
        if (active) onScroll()
      },
      { rootMargin: "25% 0px 25% 0px" }
    )
    io.observe(el)

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    onScroll()

    return () => {
      io.disconnect()
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [speed, clamp])

  return { ref, offset }
}
