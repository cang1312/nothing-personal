import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { MOTION_OK } from '@/animations/presets'

// Elemen "tertarik" mengikuti kursor.
export default function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const el = ref.current
      const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' })

      const move = (e) => {
        const r = el.getBoundingClientRect()
        // Kurangi offset saat ini supaya titik tengahnya tidak ikut bergeser.
        const cx = r.left + r.width / 2 - gsap.getProperty(el, 'x')
        const cy = r.top + r.height / 2 - gsap.getProperty(el, 'y')
        xTo((e.clientX - cx) * strength)
        yTo((e.clientY - cy) * strength)
      }
      const leave = () => {
        xTo(0)
        yTo(0)
      }

      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
      }
    })
  }, { scope: ref })

  return (
    <span ref={ref} style={{ display: 'inline-block' }}>
      {children}
    </span>
  )
}
