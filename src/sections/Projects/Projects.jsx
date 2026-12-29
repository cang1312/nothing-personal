import Reveal from '@/components/motion/Reveal'
import { projects } from '@/data/projects'
import './Projects.css'

export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="projects__grid">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.1}>
            <article className="projects__card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
