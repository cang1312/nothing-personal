import { profile } from '@/data/profile'

const links = ['about', 'projects', 'skills', 'contact']

export default function Navbar() {
  return (
    <header className="navbar">
      <a href="#hero">{profile.name}</a>
      <nav>
        {links.map((id) => (
          <a key={id} href={`#${id}`}>{id}</a>
        ))}
      </nav>
    </header>
  )
}
