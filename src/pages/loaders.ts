// Every page but the home page is its own file
export const loaders = {
  campaign: () => import('@/pages/campaign/CampaignPage'),
  campaigns: () => import('@/pages/campaigns/CampaignsPage'),
  contact: () => import('@/pages/contact/ContactPage'),
  contribute: () => import('@/pages/contribute/ContributePage'),
  howItWorks: () => import('@/pages/how-it-works/HowItWorksPage'),
  join: () => import('@/pages/join/JoinPage'),
  news: () => import('@/pages/news/NewsPage'),
  newsPost: () => import('@/pages/news/NewsPostPage'),
  notFound: () => import('@/pages/not-found/NotFoundPage'),
  policy: () => import('@/pages/policy/PolicyPage'),
  sectors: () => import('@/pages/sectors/SectorsPage'),
  stories: () => import('@/pages/stories/StoriesPage'),
  videos: () => import('@/pages/videos/VideosPage'),
}

// Fetches the other pages once the browser is idle, unless the visitor saves data
export function preloadPages() {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  if (saveData) return
  const run = () => Object.values(loaders).forEach((load) => load().catch(() => {}))
  if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 4000 })
  else setTimeout(run, 1500)
}
