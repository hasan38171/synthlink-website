/** Public routes. Links to a route only render when it is listed here. */
export const routes = {
  home: "/",
  services: "/services",
  pricing: "/pricing",
  howItWorks: "/how-it-works",
  wallOfWins: "/wall-of-wins",
  agencies: "/agencies",
  blog: "/blog",
  faq: "/faq",
  about: "/about",
  contact: "/contact",
  zh: "/zh",
  privacy: "/privacy",
  refundPolicy: "/refund-policy",
} as const;

export type RouteKey = keyof typeof routes;

/** Feature flags for routes that arrived in PR 2 (kept so links stay tied to their pages). */
export const pendingRoutes = {
  zh: true,
  privacy: true,
  refundPolicy: true,
} as const;

export const sitemapRoutes: string[] = Object.values(routes);
