import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { fadeUp, MOTION_OK } from '@/animations/presets'

// Bungkus elemen apa pun agar muncul saat di-scroll.
export default function Reveal({ children, delay = 0 }) {
  const ref = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from(ref.current, {
        ...fadeUp,
        delay,
        scrollTrigger: { trigger: ref.current, start: 'top 85%' },
      })
    })
  }, { scope: ref })

  return <div ref={ref}>{children}</div>
}
