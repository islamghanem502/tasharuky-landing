import { useEffect, useState } from 'react'
import { countries } from '../../data/site'
import { number } from '../../lib/format'
import { useInView } from '../../hooks/useInView'
import { CELLS, COLS, LAND, PALESTINE, ROWS } from './worldMap'
import styles from './StitchMap.module.css'

// The whole world, and a closer crop for phones (Africa, the Middle East and Asia)
const WIDE = [0, 0, COLS * 2, ROWS * 2]
const NARROW = [145, 10, 160, 110]

// How deep a country's colour is: by its number of campaigns, not its size on the map
const shade = (n) => (n >= 6 ? 'deep' : n >= 2 ? 'mid' : 'light')

// One cross stitch in the cell at column c, row r
const cross = ([c, r]) => {
  const x = c * 2 + 0.3
  const y = r * 2 + 0.3
  return `M${x} ${y}l1.4 1.4M${x + 1.4} ${y}l-1.4 1.4`
}

// Our countries: their stitches, a square per cell to hover, and their middle (for the label)
const ours = countries.map((country, i) => {
  const cells = CELLS[country.code]
  const middle = cells.reduce(([x, y], [c, r]) => [x + (c * 2 + 1) / cells.length, y + (r * 2 + 1) / cells.length], [0, 0])
  return {
    ...country,
    order: i,
    stitches: cells.map(cross).join(''),
    area: cells.map(([c, r]) => `M${c * 2} ${r * 2}h2v2h-2z`).join(''),
    middle,
  }
})

// The rest of the land: a small dot per cell
const taken = new Set(Object.values(CELLS).flatMap((cells) => cells.map(([c, r]) => `${c},${r}`)))
const landDots = LAND.flatMap((row, r) => [...row].map((ch, c) => (ch === '#' && !taken.has(`${c},${r}`) ? `M${c * 2 + 1} ${r * 2 + 1}h0` : ''))).join('')

// true while the screen is narrower than `query` allows
function useMedia(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const list = window.matchMedia(query)
    const onChange = () => setMatch(list.matches)
    list.addEventListener('change', onChange)
    return () => list.removeEventListener('change', onChange)
  }, [query])
  return match
}

// A world map stitched like tatreez. When it is seen, our countries are stitched in one after another
// (Palestine first). Hover or tap a country for its name and number of campaigns.
export default function StitchMap() {
  const [ref, inView] = useInView(0.3)
  const [active, setActive] = useState(null)
  const narrow = useMedia('(max-width: 640px)')
  const [vx, vy, vw, vh] = narrow ? NARROW : WIDE
  const shown = ours.find((c) => c.code === active)

  return (
    <div ref={ref} className={styles.map} data-in={inView || undefined}>
      <svg viewBox={`${vx} ${vy} ${vw} ${vh}`} role="img" aria-label={`خريطة الدول التي وصلتها حملات تشاركي: ${countries.map((c) => c.name).join('، ')}`}>
        <path className={styles.land} d={landDots} />

        {ours.map((c) => (
          <g key={c.code} className={styles.country} data-shade={shade(c.campaigns)} data-active={active === c.code || undefined} style={{ '--i': c.order }}>
            <path className={styles.stitches} d={c.stitches} pathLength="1" />
            <path
              className={styles.area}
              d={c.area}
              onPointerEnter={() => setActive(c.code)}
              onPointerLeave={() => setActive(null)}
              onClick={() => setActive(c.code)}
            />
          </g>
        ))}

        {/* Palestine: a gold ring that breathes, and its name */}
        <g className={styles.home}>
          <circle className={styles.pulse} cx={PALESTINE[0]} cy={PALESTINE[1]} r="3.2" />
          <circle className={styles.ring} cx={PALESTINE[0]} cy={PALESTINE[1]} r="3.2" />
          <text x={PALESTINE[0] - 4.5} y={PALESTINE[1] + 1.8}>
            فلسطين
          </text>
        </g>
      </svg>

      {shown && (
        <p
          className={styles.tip}
          style={{ left: `${((shown.middle[0] - vx) / vw) * 100}%`, top: `${((shown.middle[1] - vy) / vh) * 100}%` }}
        >
          <b>{shown.name}</b>
          {number(shown.campaigns)} {shown.campaigns > 2 ? 'حملات' : shown.campaigns === 2 ? 'حملتان' : 'حملة'}
        </p>
      )}
    </div>
  )
}
