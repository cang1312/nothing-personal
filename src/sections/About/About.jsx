import Reveal from '@/components/motion/Reveal'
import { profile } from '@/data/profile'

export default function About() {
  return (
    <section id="about">
      <Reveal>
        <h2>About</h2>
        <p>{profile.about}</p>
      </Reveal>
    </section>
  )
}
