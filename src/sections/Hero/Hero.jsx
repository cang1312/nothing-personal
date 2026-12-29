import { useRef } from 'react'
import { gsap, useGSAP, SplitText, Draggable } from '@/lib/gsap'
import { MOTION_OK } from '@/animations/presets'
import Magnetic from '@/components/motion/Magnetic'
import { profile } from '@/data/profile'
import './Hero.css'

export default function Hero() {
  const root = useRef(null)

  useGSAP(() => {
    // Bisa digeser dan dilempar di dalam area hero.
    Draggable.create('.hero__shape', { bounds: root.current, inertia: true })

    gsap.matchMedia().add(MOTION_OK, () => {
      const split = SplitText.create('.hero__title', { type: 'words,chars', mask: 'chars' })
      gsap.from(split.chars, { yPercent: 100, stagger: 0.03, duration: 0.8, ease: 'power4.out' })
      gsap.from('.hero__shape', { scale: 0, stagger: 0.1, ease: 'back.out(1.7)' })
      return () => split.revert()
    })
  }, { scope: root })

  return (
    <section id="hero" className="hero" ref={root}>
      <div className="hero__shape hero__shape--circle" />
      <div className="hero__shape hero__shape--square" />
      <h1 className="hero__title">{profile.headline}</h1>
      <p>{profile.tagline}</p>
      <Magnetic>
        <a className="button" href="#projects">Lihat project</a>
      </Magnetic>
    </section>
  )
}
