'use client'

import type { SyntheticEvent } from 'react'
import type { ShipVisual } from '../../types'
import s from './Ship.module.css'

const clipStart = 0.1

function startAtClipOffset(event: SyntheticEvent<HTMLVideoElement>) {
  const video = event.currentTarget
  if (video.duration > clipStart) video.currentTime = clipStart
}

function restartFromClipOffset(event: SyntheticEvent<HTMLVideoElement>) {
  const video = event.currentTarget
  video.currentTime = clipStart
  void video.play()
}

/** Delivery visual. The clip restarts at its clean 0.1-second offset. */
export function Ship({ visual }: { visual: ShipVisual }) {
  const sceneStyle = visual.background ? { backgroundColor: visual.background } : undefined

  return (
    <figure className={`${s.figure} ${visual.inset ? s.inset : ''}`}>
      <div className={s.scene} style={sceneStyle}>
        <video
          className={s.video}
          src={visual.path}
          aria-label={visual.ariaLabel}
          autoPlay
          muted
          playsInline
          preload="metadata"
          onLoadedMetadata={startAtClipOffset}
          onEnded={restartFromClipOffset}
        />
      </div>
      {visual.caption ? <figcaption>{visual.caption}</figcaption> : null}
    </figure>
  )
}
