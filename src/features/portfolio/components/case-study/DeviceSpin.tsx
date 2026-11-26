import s from './DeviceSpin.module.css'

/** A stable, continuously rotating product demonstration. */
export function DeviceSpin({ path, alt, caption }: { path: string; alt: string; caption: string }) {
  return (
    <figure className={s.fig}>
      <div className={s.card}>
        <div className={s.stage} aria-label={alt}>
          <video className={s.video} src={path} aria-label={alt} autoPlay loop muted playsInline preload="auto" />
        </div>
      </div>
      <figcaption className={s.caption}>{caption}</figcaption>
    </figure>
  )
}
