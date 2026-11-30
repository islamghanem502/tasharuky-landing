// The butterfly's drawing, used by Butterfly.jsx.
// Wings are drawn for the right side: x is the distance from the body (0–100), y goes down (0–200).
// The left wings are the same shapes, mirrored.

const X = 0.88 // makes the wings a little narrower

// Wing outlines, as points; smoothPath() turns them into curves
const FORE = [
  [2, 90], [14, 70], [32, 48], [56, 28], [80, 14], [96, 16], [100, 30], [96, 50], [86, 68], [70, 82], [50, 92], [28, 98], [10, 98],
].map(([x, y]) => [x * X, y + 4])

const HIND = [
  [2, 100], [22, 100], [46, 104], [68, 116], [84, 134], [88, 154], [80, 172], [64, 182], [48, 176], [42, 160], [30, 146], [14, 132], [4, 118],
].map(([x, y]) => [x * X, y + 2])

// A closed, smooth curve through the points (Catmull-Rom as Bézier)
function smoothPath(p) {
  const n = p.length
  const f = (v) => v.toFixed(2)
  let d = `M${f(p[0][0])} ${f(p[0][1])}`
  for (let i = 0; i < n; i++) {
    const p0 = p[(i - 1 + n) % n]
    const p1 = p[i]
    const p2 = p[(i + 1) % n]
    const p3 = p[(i + 2) % n]
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`
  }
  return `${d}Z`
}

// The fine lines inside each wing: the central cell, veins, the border band, the scalloped edge,
// small pearls along it, eyespots, and two spots near the tip of the forewing.
export const wings = {
  fore: {
    outline: smoothPath(FORE),
    cell: 'M4 95C14 82 26 68 42 56C44 61 43 68 38 74C27 83 16 90 4 97Z',
    cellVeins: ['M8 94Q24 78 42 63', 'M14 91Q28 80 40 69'],
    veins: [
      'M5 92Q28 60 66 24',
      'M22 72Q46 44 77 21',
      'M42 56Q62 39 84 26',
      'M43 61Q64 49 85 43',
      'M42 66Q63 59 81 58',
      'M39 72Q58 70 72 72',
      'M31 79Q47 82 59 86',
      'M19 88Q32 93 43 96',
      'M4 98Q18 100 32 99',
    ],
    band: 'M68 23Q76 32 76 44Q74 58 66 71Q54 83 36 91',
    scallops: ['M78 24Q84 31 80 39', 'M80 39Q84 47 78 55', 'M78 55Q80 63 71 70', 'M71 70Q70 78 59 83', 'M59 83Q53 90 42 93'],
    pearls: [
      [80.5, 32, 1.3],
      [80, 47, 1.3],
      [74.5, 62, 1.3],
      [64.5, 76, 1.2],
    ],
    eyes: [
      { cx: 62, cy: 47, r: 6.2, inner: 3.2, pupil: 1.3 },
      { cx: 50, cy: 68, r: 3.4, inner: 1.3 },
    ],
    tipSpots: [
      { cx: 70, cy: 31, rx: 3.4, ry: 1.8, rot: -32 },
      { cx: 74, cy: 37, rx: 2.6, ry: 1.5, rot: -18 },
    ],
  },
  hind: {
    outline: smoothPath(HIND),
    cell: 'M4 109C15 110 26 114 35 123C33 129 29 134 22 135C14 130 8 122 4 114Z',
    cellVeins: ['M7 111Q20 118 32 127'],
    veins: [
      'M14 110Q32 106 49 112',
      'M26 115Q47 116 64 127',
      'M34 122Q54 129 72 142',
      'M34 127Q54 141 72 156',
      'M30 132Q48 151 64 171',
      'M24 135Q38 154 49 175',
      'M14 130Q23 142 30 150',
      'M5 116Q11 126 16 135',
    ],
    band: 'M46 113Q61 124 67 141Q69 157 59 170Q47 175 39 160',
    scallops: ['M58 121Q67 127 68 136', 'M68 136Q74 144 71 153', 'M71 153Q72 162 64 169', 'M64 169Q56 177 47 174'],
    pearls: [
      [64.5, 131, 1.3],
      [70.5, 146, 1.4],
      [67.5, 161, 1.3],
      [55.5, 174, 1.3],
    ],
    eyes: [
      { cx: 54, cy: 145, r: 7.2, inner: 3.8, pupil: 1.5 },
      { cx: 40, cy: 131, r: 3.4, inner: 1.2 },
    ],
    tipSpots: [],
  },
}
