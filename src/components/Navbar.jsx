import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const scrollTo = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? 'bg-black/75 backdrop-blur-2xl border-b border-white/[0.06]' : 'bg-transparent'}`}>
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" onClick={(e) => scrollTo(e, '#hero')} className="group flex items-center gap-2.5">
            <div className="w-8 h-8 border border-white/15 rounded-lg flex items-center justify-center group-hover:border-white/35 transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="font-syne font-bold text-xs text-white tracking-tight relative z-10">AK</span>
            </div>
          </a>
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={(e) => scrollTo(e, link.href)} className="text-[13px] text-white/40 hover:text-white/80 transition-colors duration-200 font-outfit tracking-wide">{link.label}</a>
              </li>
            ))}
          </ul>
          <div className="hidden md:flex items-center gap-3">
            <a href="mailto:adikhare2005@gmail.com" className="text-[13px] px-4 py-2 border border-white/12 rounded-full text-white/50 hover:text-white hover:border-white/30 transition-all duration-200 font-outfit">Say hello ↗</a>
          </div>
          <button className="md:hidden relative w-8 h-8 flex items-center justify-center" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle navigation">
            <div className="w-5 flex flex-col gap-[5px]">
              <span className="block h-px bg-white origin-center transition-all duration-200" style={{ transform: menuOpen ? 'rotate(45deg) translateY(6px)' : 'none' }} />
              <span className="block h-px bg-white transition-all duration-200" style={{ opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 }} />
              <span className="block h-px bg-white origin-center transition-all duration-200" style={{ transform: menuOpen ? 'rotate(-45deg) translateY(-6px)' : 'none' }} />
            </div>
          </button>
        </nav>
      </header>
      {menuOpen && (
        <div className="fixed inset-0 z-30 bg-black/96 backdrop-blur-xl flex flex-col items-center justify-center md:hidden">
          <ul className="flex flex-col items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={(e) => scrollTo(e, link.href)} className="font-syne font-bold text-3xl text-white/40 hover:text-white transition-colors duration-200">{link.label}</a>
              </li>
            ))}
          </ul>
          <p className="absolute bottom-10 font-mono text-white/15 text-xs tracking-widest">adikhare2005@gmail.com</p>
        </div>
      )}
    </>
  )
}
