// Eight-point star, two squares at 45°, as in Islamic patterns
const star =
  'M12,1L15.22,4.22L19.78,4.22L19.78,8.78L23,12L19.78,15.22L19.78,19.78L15.22,19.78L12,23L8.78,19.78L4.22,19.78L4.22,15.22L1,12L4.22,8.78L4.22,4.22L8.78,4.22Z'

// Solid star, or a thin rosette of two stars and a ring for a watermark
export default function Star({ className, rosette }: { className?: string; rosette?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      {rosette ? (
        <g fill="none" stroke="currentColor" strokeWidth={1.5}>
          <path d={star} vectorEffect="non-scaling-stroke" />
          <path d={star} transform="translate(12 12) rotate(22.5) scale(.78) translate(-12 -12)" vectorEffect="non-scaling-stroke" />
          <circle cx="12" cy="12" r="4.2" vectorEffect="non-scaling-stroke" />
        </g>
      ) : (
        <path d={star} fill="currentColor" />
      )}
    </svg>
  )
}
