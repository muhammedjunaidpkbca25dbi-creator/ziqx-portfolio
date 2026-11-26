import { portfolioConfig } from '../config'
import s from './Footer.module.css'

const links = [
  ['About', `${portfolioConfig.siteUrl}/about`],
  ['Services', `${portfolioConfig.siteUrl}/services`],
  ['Contact', portfolioConfig.contactHref],
  ['Privacy Policy', `${portfolioConfig.siteUrl}/privacy`],
] as const

export function Footer() {
  return (
    <footer className={s.outer}>
      <div className={s.card}>
        <div className={s.top}>
          <div>
            <a href={portfolioConfig.siteUrl} className={s.brand}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/ziqx-logo.png" alt="ZIQX home" width={67} height={40} className={s.logo} />
            </a>
            <p className={s.about}>
              ZIQX empowers teams to transform ideas into reality, making development easier to share, understand, and act on.
            </p>
          </div>
          <nav aria-label="ZIQX">
            <ul className={s.links}>
              {links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className={s.link}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className={s.copy}>© {new Date().getFullYear()} ZIQX Creative Clique LLP. All rights reserved.</p>
      </div>
    </footer>
  )
}
