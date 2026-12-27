// The heart of thanks: two of the pattern's pills that meet, the second a little over the first. Colour via fill-*.
export default function Heart({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="-103 -103 206 154" className={className}>
      <path transform="rotate(-45)" d="M-50-25.2V-74A50 50 0 0 1 50-74V-56H0A56 56 0 0 0-50-25.2Z" />
      <path transform="rotate(45)" d="M-50 0V-74A50 50 0 0 1 50-74V0A50 50 0 0 1-50 0Z" />
    </svg>
  )
}
