// GSAP, registered once for the whole page. Import gsap / useGSAP / ScrollTrigger from here.
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { Flip } from 'gsap/Flip'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin, MotionPathPlugin, Flip)

// The page's two easings, by name: a soft settle, and a swing that starts and ends at rest.
gsap.defaults({ ease: 'power3.out', duration: 0.8 })

// True for people who asked for less motion: animations jump to their end instead.
export const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// A ScrollTrigger that plays once, when the element is `amount` into view (0.3 = 30% up from the bottom).
export const onceInView = (trigger, amount = 0.3) => ({
  trigger,
  start: `top ${100 - amount * 100}%`,
  once: true,
})

export { Flip, gsap, ScrollTrigger, useGSAP }
