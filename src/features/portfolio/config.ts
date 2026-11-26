const siteUrl = 'https://ziqx.cc'

/** Set the portfolio path and site destinations when mounting this feature in the Console. */
export const portfolioConfig = {
  basePath: '/portfolio',
  siteUrl,
  contactHref: `${siteUrl}/contact`,
  closeHref: siteUrl,
} as const

export const entryHref = (slug: string) => `${portfolioConfig.basePath}/${slug}`
