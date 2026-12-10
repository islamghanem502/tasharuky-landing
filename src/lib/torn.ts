// clip-path polygon with torn paper edges. Same seed, same tear on every render.

type Edges = { top?: boolean; bottom?: boolean; left?: boolean; right?: boolean }

export function torn(edges: Edges, { seed = 1, depth = 7, steps = 48 } = {}) {
  let n = seed
  const rand = () => {
    n = (n * 16807) % 2147483647
    return (n % 1000) / 1000
  }
  const d = () => `${(rand() * depth).toFixed(1)}px`
  const pts: string[] = []
  const at = (i: number) => `${((i / steps) * 100).toFixed(2)}%`

  // clockwise from the top-left corner
  for (let i = 0; i <= steps; i++) pts.push(`${at(i)} ${edges.top ? d() : '0px'}`)
  for (let i = 1; i < steps; i++) pts.push(`${edges.right ? `calc(100% - ${d()})` : '100%'} ${at(i)}`)
  for (let i = steps; i >= 0; i--) pts.push(`${at(i)} ${edges.bottom ? `calc(100% - ${d()})` : '100%'}`)
  for (let i = steps - 1; i > 0; i--) pts.push(`${edges.left ? d() : '0px'} ${at(i)}`)

  return `polygon(${pts.join(',')})`
}
