/** Public routes. Links to a route only render when it is listed here. */
export const routes = {
  home: "/",
  services: "/services",
  howItWorks: "/how-it-works",
  wallOfWins: "/wall-of-wins",
  agencies: "/agencies",
  blog: "/blog",
  faq: "/faq",
  about: "/about",
  contact: "/contact",
} as const;

export type RouteKey = keyof typeof routes;

/** Routes still to come (added in the next PR). Links to them are hidden until then. */
export const pendingRoutes = {
  zh: false,
  privacy: false,
  refundPolicy: false,
} as const;

export const sitemapRoutes: string[] = Object.values(routes);
