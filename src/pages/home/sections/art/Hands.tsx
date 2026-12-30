import type { Photo } from '@/types/content'

type Props = { photo: Photo }

// The two people. The file is transparent, so everything in it throws a real shadow on the wall.
// The giver's window frame is drawn here, in the picture's units, and lies behind his arm.
export default function Hands({ photo }: Props) {
  const { src, small, width, height, alt } = photo

  return (
    <div dir="ltr" className="pointer-events-none w-full">
      <div className="relative left-1/2 w-[130vw] -translate-x-[49.4%] wide:left-0 wide:w-full wide:translate-x-0">
        <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className="absolute inset-0 size-full overflow-visible drop-shadow-window">
          <defs>
            <linearGradient id="frame" x1="0.15" y1="0.1" x2="0.85" y2="0.9">
              <stop offset="0" stopColor="#ffd676" />
              <stop offset="0.45" stopColor="#eeaa2e" />
              <stop offset="1" stopColor="#a9690f" />
            </linearGradient>
            {/* the inner step of the frame faces the other way, so its light is reversed */}
            <linearGradient id="step" x1="0.15" y1="0.1" x2="0.85" y2="0.9">
              <stop offset="0" stopColor="#8f560a" />
              <stop offset="0.55" stopColor="#d9962a" />
              <stop offset="1" stopColor="#ffd986" />
            </linearGradient>
          </defs>
          <g fill="none" transform="translate(1358 334)">
            <circle r="310" stroke="url(#frame)" strokeWidth="34" />
            <circle r="326" stroke="#ffe7ad" strokeOpacity="0.55" strokeWidth="2" />
            <circle r="289" stroke="url(#step)" strokeWidth="12" />
            <circle r="296" stroke="#6d4208" strokeOpacity="0.55" strokeWidth="2" />
          </g>
        </svg>
        <img
          src={src}
          srcSet={`${small} 1000w, ${src} ${width}w`}
          sizes="(min-aspect-ratio: 5/4) 66vw, 130vw"
          width={width}
          height={height}
          alt={alt}
          fetchPriority="high"
          className="relative h-auto w-full max-w-none drop-shadow-wall"
        />
      </div>
    </div>
  )
}
