import { social } from '../data/portfolio'

const footerLinks = [
  { label: 'GitHub', href: social.github },
  { label: 'LinkedIn', href: social.linkedin },
  { label: 'Instagram', href: social.instagram },
]

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const scrollTo = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 border border-white/15 rounded-lg flex items-center justify-center">
                <span className="font-syne font-bold text-xs text-white">AK</span>
              </div>
              <span className="font-syne font-bold text-white text-sm">Aditya Khare</span>
            </div>
            <p className="font-mono text-[11px] text-white/18 leading-relaxed">CS Student · React Developer · Athlete<br />Navi Mumbai, India</p>
          </div>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={(e) => scrollTo(e, link.href)} className="font-outfit text-[13px] text-white/25 hover:text-white/60 transition-colors duration-200">{link.label}</a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-5">
            {footerLinks.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="font-mono text-[11px] text-white/20 hover:text-white/50 tracking-widest uppercase transition-colors duration-200">{label}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[10px] text-white/15">© {year} Aditya Khare. All rights reserved.</p>
          <p className="font-mono text-[10px] text-white/12 italic">Designed &amp; Built with React · Tailwind CSS</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="group flex items-center gap-1.5 font-mono text-[10px] text-white/18 hover:text-white/45 transition-colors duration-200">Back to top<span className="group-hover:-translate-y-0.5 transition-transform duration-200">↑</span></button>
        </div>
      </div>
    </footer>
  )
}
