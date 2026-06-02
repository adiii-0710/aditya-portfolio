import { social } from '../data/portfolio'

const socialLinks = [
  { label: 'GitHub', href: social.github },
  { label: 'LinkedIn', href: social.linkedin },
  { label: 'Instagram', href: social.instagram },
]

export default function Hero() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,transparent_40%,black_100%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(ellipse,rgba(79,131,255,0.055)_0%,transparent_65%)]" />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto text-center w-full">
        <div className="mb-8 flex justify-center">
          <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-xs font-mono text-white/40 tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Open to internships & opportunities
          </span>
        </div>
        <div className="mb-5 overflow-hidden">
          <h1 className="font-syne font-bold leading-[0.9] tracking-tighter">
            <span className="block text-white" style={{ fontSize: 'clamp(64px, 13vw, 148px)' }}>Aditya</span>
            <span className="block" style={{ fontSize: 'clamp(64px, 13vw, 148px)', color: 'rgba(255,255,255,0.12)' }}>Khare</span>
          </h1>
        </div>
        <div className="flex items-center justify-center gap-4 mb-7">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/15" />
          <p className="font-mono text-white/30 text-sm tracking-[0.2em] italic">"Driven by Curiosity. Built Through Consistency."</p>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/15" />
        </div>
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {['CS Student', 'React Developer', 'Athlete'].map((tag, i) => (
            <span key={tag} className="flex items-center gap-2">
              <span className="text-[13px] text-white/25 font-outfit tracking-wide">{tag}</span>
              {i < 2 && <span className="text-white/10 text-xs">·</span>}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-center gap-4 flex-wrap mb-14">
          <button onClick={() => scrollTo('#projects')} className="group flex items-center gap-2 px-7 py-3 bg-white text-black text-sm font-medium rounded-full hover:bg-white/90 active:scale-[0.97] transition-all duration-200">
            View My Work
            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
          </button>
          <a href="mailto:adikhare2005@gmail.com" className="flex items-center gap-2 px-7 py-3 border border-white/12 text-white/50 text-sm font-medium rounded-full hover:border-white/28 hover:text-white/80 active:scale-[0.97] transition-all duration-200">Get in Touch</a>
        </div>
        <div className="flex items-center justify-center gap-8">
          {socialLinks.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="font-mono text-[11px] text-white/18 hover:text-white/50 tracking-widest uppercase transition-colors duration-200">{s.label}</a>
          ))}
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="flex flex-col items-center gap-1.5 cursor-pointer group" onClick={() => scrollTo('#about')}>
          <span className="font-mono text-[10px] text-white/15 tracking-[0.3em] uppercase group-hover:text-white/30 transition-colors">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/20 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  )
}
