// GSAP setup: plugins registered once. Import gsap helpers from here.
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin, MotionPathPlugin)

gsap.defaults({ ease: 'power3.out', duration: 0.8 })

// True when the user prefers reduced motion.
export const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// ScrollTrigger config that fires once when `amount` of the viewport (from the bottom) is reached.
export const onceInView = (trigger, amount = 0.3) => ({
  trigger,
  start: `top ${100 - amount * 100}%`,
  once: true,
})

export { gsap, ScrollTrigger, useGSAP }
