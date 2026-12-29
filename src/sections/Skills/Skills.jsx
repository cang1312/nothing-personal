import Reveal from '@/components/motion/Reveal'
import { skills } from '@/data/skills'

export default function Skills() {
  return (
    <section id="skills">
      <Reveal>
        <h2>Skills</h2>
        <p>{skills.join(' · ')}</p>
      </Reveal>
    </section>
  )
}
