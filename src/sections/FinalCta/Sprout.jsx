import styles from './Sprout.module.css'

// A leaf drawn from its stalk outwards; it opens from that point. d: when it opens (ms).
function Leaf({ x, y, r, s = 1, flip, tone, d }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
      <g className={styles.leaf} style={{ '--d': `${d}ms` }}>
        <path d="M0 0C7 -11 22 -16 40 -10C31 2 15 7 0 0Z" fill={tone} />
        <path d="M3 -1.2C14 -5 25 -8.2 35 -9" fill="none" stroke="#f3ede4" strokeOpacity=".45" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </g>
  )
}

// A petal, drawn upwards from its base. It starts closed (angle `from`) and opens to `to`.
function Petal({ from, to, tone }) {
  return (
    <g className={styles.petal} style={{ '--from': `${from}deg`, '--to': `${to}deg` }}>
      <path d="M0 0C-6.5 -6 -7 -15 0 -23C7 -15 6.5 -6 0 0Z" fill={tone} />
      <path d="M0 -3C-1 -9 -1 -14 0 -19" fill="none" stroke="#f3ede4" strokeOpacity=".35" strokeWidth="1" strokeLinecap="round" />
    </g>
  )
}

// A sprout that grows once `grow` is true: the stem draws upwards, the leaves open as it passes them,
// a brick bud comes last and then opens from the top into a flower. Then it sways a little, like in a breeze.
// Anything passed as children rests on the bud and sways with it.
export default function Sprout({ grow, children }) {
  return (
    <div className={styles.sprout} data-grow={grow || undefined}>
      <svg viewBox="0 0 120 190" aria-hidden="true">
      <g className={styles.sway}>
        <path className={styles.stem} d="M58 190C58 160 54 134 60 108C65 86 56 68 62 46" pathLength="1" />
        <Leaf x={58} y={156} r={-16} s={1.08} tone="#2e8c8a" d={520} />
        <Leaf x={57} y={130} r={14} s={0.98} flip tone="#3e9e9b" d={760} />
        <Leaf x={61} y={102} r={-28} s={0.84} tone="#2e8c8a" d={1000} />
        <Leaf x={60} y={78} r={24} s={0.7} flip tone="#5aafac" d={1200} />
        <Leaf x={62} y={50} r={-58} s={0.46} tone="#3e9e9b" d={1380} />
        <Leaf x={62} y={50} r={58} s={0.46} flip tone="#3e9e9b" d={1420} />
        {/* the bud: five petals held together, that open from the top; gold stamens inside */}
        <g transform="translate(62 47)">
          <g className={styles.bud} style={{ '--d': '1560ms' }}>
            <Petal from={0} to={0} tone="#69251d" />
            <g className={styles.stamens}>
              {[-26, -9, 9, 26].map((a) => (
                <g key={a} transform={`rotate(${a})`}>
                  <path d="M0 -4V-17" stroke="#e2a530" strokeWidth="1" strokeLinecap="round" />
                  <circle cy="-18" r="1.7" fill="var(--mark)" />
                </g>
              ))}
            </g>
            <Petal from={-9} to={-64} tone="#a03a2e" />
            <Petal from={9} to={64} tone="#a03a2e" />
            <Petal from={-5} to={-32} tone="var(--brick)" />
            <Petal from={5} to={32} tone="var(--brick)" />
          </g>
        </g>
      </g>

      {/* a smaller one beside it, a moment later */}
      <g className={`${styles.sway} ${styles.small}`}>
        <path className={styles.stem} d="M92 190C92 176 90 166 93 154" pathLength="1" />
        <Leaf x={93} y={160} r={-34} s={0.56} tone="#5aafac" d={1500} />
        <Leaf x={93} y={156} r={30} s={0.5} flip tone="#3e9e9b" d={1600} />
      </g>
      </svg>

      {children && (
        <div className={styles.swayer}>
          <div className={styles.onBud}>{children}</div>
        </div>
      )}
    </div>
  )
}
