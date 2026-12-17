// Thin JSON client. Set VITE_API_URL (e.g. https://api.example.com) to talk to the real backend;
// without it the services return mock results, so the UI works before the API exists.
export const API_URL: string | undefined = import.meta.env.VITE_API_URL

export async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return res.json() as Promise<T>
}
