import Reveal from '@/components/motion/Reveal'
import Magnetic from '@/components/motion/Magnetic'
import { profile } from '@/data/profile'

export default function Contact() {
  return (
    <section id="contact">
      <Reveal>
        <h2>Contact</h2>
        <Magnetic>
          <a className="button" href={`mailto:${profile.email}`}>Kirim email</a>
        </Magnetic>
      </Reveal>
    </section>
  )
}
