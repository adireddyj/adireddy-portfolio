import { profile } from '../data.js'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="mono">
        © {new Date().getFullYear()} {profile.name} · Designed & built with React + Three.js
      </p>
      <a href="#top" className="mono back-top">back to top ↑</a>
    </footer>
  )
}
