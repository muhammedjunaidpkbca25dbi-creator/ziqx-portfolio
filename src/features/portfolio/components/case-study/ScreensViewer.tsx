'use client'

import Image from 'next/image'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import type { Screen } from '../../types'
import s from './ScreensViewer.module.css'

const AUTO_ADVANCE_MS = 6000

/** Tabbed screen viewer with a readable automatic advance and manual navigation. */
export function ScreensViewer({ screens, label }: { screens: Screen[]; label: string }) {
  const uid = useId()
  const [i, setI] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const [reducedMotion, setReducedMotion] = useState<boolean | null>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(preference.matches)
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!autoplay || reducedMotion !== false || screens.length < 2) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setI((current) => (current + 1) % screens.length)
    }, AUTO_ADVANCE_MS)
    return () => window.clearInterval(timer)
  }, [autoplay, reducedMotion, screens.length])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = screens.length
    let next = i
    if (e.key === 'ArrowRight') next = (i + 1) % n
    else if (e.key === 'ArrowLeft') next = (i - 1 + n) % n
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = n - 1
    else return
    e.preventDefault()
    setAutoplay(false)
    setI(next)
    tabs.current[next]?.focus()
  }

  return (
    <div>
      <div role="tablist" aria-label={label} className={s.tabs} onKeyDown={onKeyDown}>
        {screens.map((sc, k) => (
          <button
            key={sc.id}
            ref={(el) => {
              tabs.current[k] = el
            }}
            type="button"
            role="tab"
            id={`${uid}-tab-${sc.id}`}
            aria-selected={k === i}
            aria-controls={`${uid}-panel-${sc.id}`}
            tabIndex={k === i ? 0 : -1}
            className={s.tab}
            onClick={() => {
              setAutoplay(false)
              setI(k)
            }}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <div className={s.stage}>
        {screens.map((sc, k) => (
          <figure
            key={sc.id}
            role="tabpanel"
            id={`${uid}-panel-${sc.id}`}
            aria-labelledby={`${uid}-tab-${sc.id}`}
            data-active={k === i}
            inert={k !== i}
            className={s.panel}
          >
            <Image
              src={sc.media.src}
              alt={sc.media.alt}
              fill
              sizes="(min-width: 1280px) 1184px, 100vw"
              placeholder="blur"
            />
          </figure>
        ))}
      </div>

      <p className={s.caption} aria-live="polite">
        {screens[i].caption}
      </p>
    </div>
  )
}
