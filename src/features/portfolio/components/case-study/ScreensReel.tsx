'use client'

import Image from 'next/image'
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import type { Screen } from '../../types'
import s from './ScreensReel.module.css'

const AUTO_MS = 6000
const SETTLE_MS = 160
const pad = (n: number) => String(n).padStart(2, '0')
const ratio = (screen: Screen) => screen.media.src.width / screen.media.src.height
const wrap = (index: number, count: number) => (index + count) % count
const center = (slide: HTMLElement) => slide.offsetLeft + slide.offsetWidth / 2

/** Scroll-linked coverflow with just enough duplicate slides to wrap at the ends. */
export function ScreensReel({ screens, label }: { screens: Screen[]; label: string }) {
  const count = screens.length
  const trackId = useId()
  const track = useRef<HTMLDivElement>(null)
  const slides = useRef<(HTMLElement | null)[]>([])
  const current = useRef(0)
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [reduced, setReduced] = useState<boolean | null>(null)
  const edge = reduced === false && count > 1 ? Math.min(count, 2) : 0
  const items = edge ? [...screens.slice(-edge), ...screens, ...screens.slice(0, edge)] : screens
  const autoplay = playing && reduced === false

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  const scrollTo = useCallback((physicalIndex: number, behavior: ScrollBehavior) => {
    const el = track.current
    const slide = slides.current[physicalIndex]
    if (!el || !slide) return
    el.scrollTo({ left: center(slide) - el.clientWidth / 2, behavior })
  }, [])

  const goTo = useCallback((target: number) => {
    const index = wrap(target, count)
    current.current = index
    scrollTo(edge + (edge ? target : index), reduced === false ? 'smooth' : 'instant')
  }, [count, edge, reduced, scrollTo])

  useLayoutEffect(() => {
    const el = track.current
    if (!el) return
    let raf = 0
    let settle = 0
    let closest = edge + current.current
    const measure = () => {
      const mid = el.scrollLeft + el.clientWidth / 2
      let distance = Infinity
      const offsets = []
      for (const [index, slide] of slides.current.entries()) {
        if (!slide) continue
        const delta = center(slide) - mid
        if (Math.abs(delta) < distance) {
          distance = Math.abs(delta)
          closest = index
        }
        if (edge) {
          const offset = Math.max(-1, Math.min(1, delta / slide.offsetWidth))
          offsets.push({ slide, value: offset.toFixed(3) })
        }
      }
      for (const { slide, value } of offsets) {
        if (slide.style.getPropertyValue('--offset') !== value) slide.style.setProperty('--offset', value)
      }
    }
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(measure)
      window.clearTimeout(settle)
      settle = window.setTimeout(() => {
        measure()
        current.current = wrap(closest - edge, count)
        setActive(current.current)
        if (closest !== edge + current.current) {
          scrollTo(edge + current.current, 'instant')
          measure()
        }
      }, SETTLE_MS)
    }
    const align = () => {
      scrollTo(edge + current.current, 'instant')
      measure()
    }
    align()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', align)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', align)
      cancelAnimationFrame(raf)
      window.clearTimeout(settle)
    }
  }, [count, edge, scrollTo])

  useEffect(() => {
    if (!autoplay || count < 2) return
    const timer = window.setInterval(() => {
      const el = track.current
      if (!el || document.hidden || el.matches(':hover, :focus-within')) return
      const bounds = el.getBoundingClientRect()
      if (bounds.bottom > 0 && bounds.top < window.innerHeight) goTo(current.current + 1)
    }, AUTO_MS)
    return () => window.clearInterval(timer)
  }, [autoplay, count, goTo])

  if (!count) return null

  const move = (target: number) => {
    setPlaying(false)
    goTo(target)
  }

  return (
    <div className={s.reel} role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        id={trackId}
        ref={track}
        className={s.track}
        style={{ '--first-ratio': ratio(items[0]), '--last-ratio': ratio(items[items.length - 1]) } as CSSProperties}
        tabIndex={count > 1 ? 0 : undefined}
        onPointerDown={() => setPlaying(false)}
        onWheel={() => setPlaying(false)}
        onKeyDown={(event) => {
          const targets: Record<string, number> = {
            ArrowLeft: current.current - 1,
            ArrowRight: current.current + 1,
            Home: 0,
            End: count - 1,
          }
          if (!Object.hasOwn(targets, event.key)) return
          event.preventDefault()
          move(targets[event.key])
        }}
      >
        {items.map((screen, index) => {
          const logical = wrap(index - edge, count)
          const clone = index !== logical + edge
          return (
            <figure
              key={clone ? `${index < edge ? 'before' : 'after'}-${screen.id}` : screen.id}
              ref={(node) => { slides.current[index] = node }}
              className={s.slide}
              style={{ '--ratio': ratio(screen) } as CSSProperties}
              data-active={logical === active}
              role="group"
              aria-roledescription="slide"
              aria-label={`${logical + 1} of ${count}: ${screen.label}`}
              aria-hidden={clone || undefined}
              onClick={() => move(index - edge)}
            >
              <div className={s.frame}>
                <Image
                  src={screen.media.src}
                  alt={clone ? '' : screen.media.alt}
                  fill
                  sizes="(min-width: 960px) 800px, 84vw"
                  placeholder="blur"
                />
              </div>
            </figure>
          )
        })}
      </div>
      <p className={s.caption} aria-live={autoplay ? 'off' : 'polite'} aria-atomic="true">
        <span className={s.count}>{pad(active + 1)} / {pad(count)}</span>
        <span key={active} className={s.text}>{screens[active].caption}</span>
      </p>
    </div>
  )
}
