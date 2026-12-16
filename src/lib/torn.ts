// Torn paper, top and bottom, as a clip-path polygon. Same seed, same tear.
// Each edge is slow hills plus loose fibers; depth is the deepest tear in px.
export function torn({ seed = 1, depth = 26, steps = 160 } = {}) {
  let n = seed
  const rand = () => {
    n = (n * 16807) % 2147483647
    return (n % 1000) / 1000
  }
  const edge = () => {
    const phase = rand() * Math.PI * 2
    return Array.from({ length: steps + 1 }, (_, i) => {
      const hill = 0.5 + 0.5 * Math.sin((i / steps) * Math.PI * 5 + phase)
      const fiber = rand() < 0.2 ? rand() : rand() * 0.3
      return (depth * (0.55 * hill + 0.45 * fiber)).toFixed(1)
    })
  }
  const at = (i: number) => `${((i / steps) * 100).toFixed(2)}%`

  const top = edge().map((d, i) => `${at(i)} ${d}px`)
  const bottom = edge().map((d, i) => `${at(steps - i)} calc(100% - ${d}px)`)
  return `polygon(${[...top, ...bottom].join(',')})`
}
