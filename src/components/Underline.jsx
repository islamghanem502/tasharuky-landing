import { useInView } from '../hooks/useInView'
import styles from './Underline.module.css'

// A brush stroke under the key words of a heading.
export default function Underline({ children, delay = 0 }) {
  const [ref, inView] = useInView(0.8)

  return (
    <span ref={ref} className={styles.underline} data-on={inView || undefined} style={{ '--delay': `${delay}ms` }}>
      {children}
      <svg className={styles.stroke} viewBox="0 0 200 18" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <filter id="underline-rough" x="-4%" y="-40%" width="108%" height="180%">
            <feTurbulence type="fractalNoise" baseFrequency="0.7 0.08" numOctaves="2" seed="11" />
            <feDisplacementMap in="SourceGraphic" scale="2.4" />
          </filter>
        </defs>
        <g filter="url(#underline-rough)">
          <path d="M3 10.5C28 8.4 60 7.2 98 6.6C134 6.1 168 6.4 197 5.2L198.5 7.2C176 9.4 142 10.6 104 11.6C66 12.6 34 13.6 5 14.8C2.6 14.4 1.6 11.6 3 10.5Z" />
        </g>
      </svg>
    </span>
  )
}
