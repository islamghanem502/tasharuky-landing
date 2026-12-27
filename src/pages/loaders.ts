// Each page but the home page is its own file, loaded when first needed.
// `preloadPages` fetches them all once the browser is idle, so moving between pages never waits.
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

export function preloadPages() {
  // someone who saves data keeps the files unfetched until they are needed
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  if (saveData) return
  const run = () => Object.values(loaders).forEach((load) => load().catch(() => {})) // a lost file matters only once its page is opened
  if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 4000 })
  else setTimeout(run, 1500)
}
