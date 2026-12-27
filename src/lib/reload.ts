const key = 'athar:reloaded'
const pause = 10_000 // ms between reloads, to avoid a loop

// Loads a page file. If a new deploy removed it, reloads once to get the new version.
export async function loadOrReload<T>(load: () => Promise<T>): Promise<T> {
  try {
    return await load()
  } catch (error) {
    if (!mayReload()) throw error
    location.reload()
    return new Promise(() => {}) // wait for the reload
  }
}

function mayReload() {
  try {
    if (Date.now() - Number(sessionStorage.getItem(key)) < pause) return false
    sessionStorage.setItem(key, String(Date.now()))
    return true
  } catch {
    return false // storage is blocked
  }
}
