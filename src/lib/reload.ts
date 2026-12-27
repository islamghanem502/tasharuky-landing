const key = 'athar:reloaded'
const pause = 10_000 // ms between two reloads, so a file that stays missing cannot keep the page reloading

// Loads the file of a page. When it is gone (a new version went live while the site was open), the page is reloaded once
// to get the new version; if that does not bring it back, the error goes on to ErrorBoundary.
export async function loadOrReload<T>(load: () => Promise<T>): Promise<T> {
  try {
    return await load()
  } catch (error) {
    if (!mayReload()) throw error
    location.reload()
    return new Promise(() => {}) // keep what is on screen until the reload
  }
}

function mayReload() {
  try {
    if (Date.now() - Number(sessionStorage.getItem(key)) < pause) return false
    sessionStorage.setItem(key, String(Date.now()))
    return true
  } catch {
    return false // storage is blocked: we could not tell a second try from the first
  }
}
