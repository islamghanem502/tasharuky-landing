import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { loadOrReload } from './reload'

const reload = vi.fn()
const lost = () => Promise.reject(new Error('gone'))

beforeEach(() => {
  const store = new Map<string, string>()
  vi.stubGlobal('location', { reload })
  vi.stubGlobal('sessionStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) })
})
afterEach(() => {
  vi.unstubAllGlobals()
  reload.mockClear()
})

it('gives back the file when it loads', async () => {
  await expect(loadOrReload(() => Promise.resolve('page'))).resolves.toBe('page')
  expect(reload).not.toHaveBeenCalled()
})

it('reloads once for a lost file, then lets the error through', async () => {
  void loadOrReload(lost)
  await vi.waitFor(() => expect(reload).toHaveBeenCalledTimes(1))
  await expect(loadOrReload(lost)).rejects.toThrow('gone')
  expect(reload).toHaveBeenCalledTimes(1)
})
