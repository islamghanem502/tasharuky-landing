// The home page is in the main file. The others load when they open.
export const loaders = {
  campaign: () => import('@/pages/campaign/CampaignPage'),
  thanks: () => import('@/pages/thanks/ThanksPage'),
  about: () => import('@/pages/about/AboutPage'),
  contact: () => import('@/pages/contact/ContactPage'),
  policy: () => import('@/pages/policy/PolicyPage'),
  notFound: () => import('@/pages/not-found/NotFoundPage'),
}
