// A small flock, drawn as simple wing strokes
const flock: [number, number, number][] = [
  [24, 46, 1.3],
  [82, 20, 1],
  [140, 58, 1.15],
  [190, 28, 0.85],
  [228, 70, 0.75],
  [108, 92, 0.8],
]

export default function Birds({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 260 110" className={className} fill="currentColor">
      {flock.map(([x, y, s]) => (
        <path
          key={`${x}-${y}`}
          transform={`translate(${x} ${y}) scale(${s})`}
          d="M-16 -2C-10 -7 -4 -6 0 1C4 -6 10 -7 16 -2C10 -3.5 4.5 -1 0 5C-4.5 -1 -10 -3.5 -16 -2Z"
        />
      ))}
    </svg>
  )
}
