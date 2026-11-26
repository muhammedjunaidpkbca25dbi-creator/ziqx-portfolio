import type { PortfolioEntry } from '../types'
import cover from '../assets/cartex/cover.png'
import dashboard from '../assets/cartex/dashboard.png'
import products from '../assets/cartex/products.png'
import categories from '../assets/cartex/categories.png'
import brands from '../assets/cartex/brands.png'
import orders from '../assets/cartex/orders.png'
import customers from '../assets/cartex/customers.png'
import returns from '../assets/cartex/returns.png'
import pages from '../assets/cartex/pages.png'
import shipping from '../assets/cartex/shipping.png'
import payments from '../assets/cartex/payments.png'
import extensions from '../assets/cartex/extensions.png'
import settings from '../assets/cartex/settings.png'

/**
 * Source of truth: the Cartex brief. Brief text is verbatim.
 * Items marked "draft" are ours (tagline, cluster names, unify chips/caption, FAQ restatements).
 * Portfolio screens use sanitised captures that retain the product workflow without account data.
 */
export const cartex: PortfolioEntry = {
  slug: 'cartex',
  title: 'Cartex',
  tagline: 'Own your online store, without the subscription lock-in.', // draft
  type: 'product',
  industry: ['E-commerce Technology'],
  capabilities: ['E-commerce', 'Web', 'AI', 'Cloud & Infra', 'UI/UX'],
  liveUrl: 'https://getcartex.com',
  // year / status: not in the brief. Add when confirmed.
  // accent: omitted, falls back to the Console amber.
  cover: {
    src: cover,
    alt: 'Cartex logo on a red gradient background',
  },

  caseStudy: {
    overview: [
      'Cartex is an e-commerce platform designed to help businesses establish and manage their own online stores. It brings storefront management, product catalogues, order processing, inventory and sales analytics into one system.',
      'Its positioning focuses on giving businesses greater ownership and control over their e-commerce infrastructure.',
    ],

    challenge:
      'Many businesses depend on subscription-based e-commerce platforms and third-party extensions. This can create recurring costs, platform dependencies and limitations in customisation and ownership.',

    ship: {
      kind: 'video',
      path: '/portfolio-video/cartex-mobile-screen.mp4',
      ariaLabel: 'Boxes falling into a mobile shopping screen',
      background: '#b34f18',
    },

    // The nine "What Ziqx delivered" items, grouped into three chapters (grouping is a draft).
    delivered: [
      {
        id: 'storefront',
        title: 'Storefront',
        items: [
          'Customisable online storefront',
          'Store customisation',
          'Support for individual stores and multi-vendor marketplaces',
        ],
      },
      {
        id: 'operations',
        title: 'Operations',
        items: [
          'Product and catalogue management',
          'Order management',
          'Inventory management',
          'Payment integration',
        ],
      },
      {
        id: 'insight',
        title: 'Insight',
        items: ['Sales analytics', 'AI-powered product recommendations'],
      },
    ],

    screensLayout: 'reel',
    screens: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        caption: 'A single dashboard for revenue, orders, products and customers.',
        media: { src: dashboard, alt: 'Cartex dashboard with privacy-safe account figures' },
      },
      {
        id: 'products',
        label: 'Products',
        caption: 'Product catalogue search, status and merchandising controls.',
        media: { src: products, alt: 'Cartex products catalogue with private values obscured' },
      },
      {
        id: 'categories',
        label: 'Categories',
        caption: 'Category management with product and media associations.',
        media: { src: categories, alt: 'Cartex categories list with private values obscured' },
      },
      {
        id: 'brands',
        label: 'Brands',
        caption: 'Brand catalogue with linked-product management.',
        media: { src: brands, alt: 'Cartex brands list with private values obscured' },
      },
      {
        id: 'orders',
        label: 'Orders',
        caption: 'Order fulfilment, payment and delivery status in one view.',
        media: { src: orders, alt: 'Cartex orders dashboard with private values obscured' },
      },
      {
        id: 'customers',
        label: 'Customers',
        caption: 'Customer records managed securely with personal data protected.',
        media: { src: customers, alt: 'Cartex customer list with personal data obscured' },
      },
      {
        id: 'returns',
        label: 'Returns',
        caption: 'A clear workflow for returns and cancellations.',
        media: { src: returns, alt: 'Cartex returns list with private values obscured' },
      },
      {
        id: 'pages',
        label: 'Pages',
        caption: 'Store pages and global sections managed from one place.',
        media: { src: pages, alt: 'Cartex pages list with private values obscured' },
      },
      {
        id: 'shipping',
        label: 'Shipping',
        caption: 'Shipping configuration with delivery areas protected for privacy.',
        media: { src: shipping, alt: 'Cartex shipping configuration with location data obscured' },
      },
      {
        id: 'payments',
        label: 'Payments',
        caption: 'Flexible checkout payment methods and offers.',
        media: { src: payments, alt: 'Cartex payment settings with private values obscured' },
      },
      {
        id: 'extensions',
        label: 'Extensions',
        caption: 'Extensions for POS, automation, messaging and integrations.',
        media: { src: extensions, alt: 'Cartex extensions catalogue with private values obscured' },
      },
      {
        id: 'settings',
        label: 'Settings',
        caption: 'Core store and site settings in a structured workspace.',
        media: { src: settings, alt: 'Cartex site settings with private values obscured' },
      },
    ],

    // results: omitted on purpose. The brief has no figures, so the section stays hidden.

    // Answers are restatements of the brief only.
    faq: [
      {
        q: 'What is Cartex?',
        a: 'An e-commerce platform designed to help businesses establish and manage their own online stores.',
      },
      {
        q: 'What does it bring together?',
        a: 'Storefront management, product catalogues, order processing, inventory and sales analytics, in one system.',
      },
      {
        q: 'Why does ownership matter?',
        a: 'Businesses that depend on subscription-based platforms and third-party extensions can face recurring costs, platform dependencies and limits on customisation and ownership. Cartex focuses on greater ownership and control over e-commerce infrastructure.',
      },
      {
        q: 'Does it support more than one store?',
        a: 'Yes. Support for individual stores and multi-vendor marketplaces is part of what ZIQX delivered.',
      },
    ],

    services: [
      'E-commerce platform development',
      'Full-stack development',
      'Database management',
      'Payment gateway integration',
      'Inventory automation',
      'UI/UX design',
      'Deployment and infrastructure',
    ],
  },
}
