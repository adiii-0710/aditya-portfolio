import { useState } from 'react'
import { projects } from '../data/portfolio'

const allFilters = ['All', ...new Set(projects.flatMap((p) => p.tech))]

function ExternalIcon() {
  return <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
}

function GithubIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.068-.608.068-.608 1.004.07 1.532 1.032 1.532 1.032.89 1.52 2.341 1.541 2.914 1.19.09-.926.35-1.56.636-1.92-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.194 22 16.456 22 12.017 22 6.484 17.522 2 12 2z" /></svg>
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const filtered = filter === 'All' ? projects : projects.filter((p) => p.tech.includes(filter))

  return (
    <section id="projects" className="py-32 px-6 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto">
        <p className="section-label mb-5">03 — Projects</p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mb-14">
          <h2 className="font-syne font-bold text-white" style={{ fontSize: 'clamp(34px, 5vw, 52px)' }}>Selected Work</h2>
          <div className="flex flex-wrap gap-2">
            {allFilters.map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 rounded-full text-[11px] font-mono border transition-all duration-200 ${filter === f ? 'border-white/35 bg-white/10 text-white' : 'border-white/8 text-white/28 hover:border-white/18 hover:text-white/50'}`}>{f}</button>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-5">
          {filtered.map((project) => (
            <article key={project.id} className="glass-card rounded-2xl p-8 group transition-all duration-300 hover:scale-[1.01]">
              <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-10">
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-4 mb-3">
                    <span className="font-mono text-white/15 text-xs pt-1.5 flex-shrink-0">{project.id}</span>
                    <div>
                      <h3 className="font-syne font-bold text-white text-xl mb-1">{project.name}</h3>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-mono text-white/20 text-[11px]">{project.team}</span>
                        <span className="text-white/10 text-xs">·</span>
                        <span className="font-mono text-white/20 text-[11px]">{project.timeline}</span>
                        <span className="text-white/10 text-xs">·</span>
                        <span className={`font-mono text-[11px] ${project.type === 'Solo Project' ? 'text-blue-400/50' : 'text-emerald-400/50'}`}>{project.type}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[14px] text-white/40 leading-relaxed mb-5 max-w-lg font-outfit pl-8">{project.description}</p>
                  <div className="flex flex-wrap gap-2 pl-8">
                    {project.tech.map((t) => <span key={t} className="tech-tag">{t}</span>)}
                  </div>
                </div>
                <div className="flex flex-row md:flex-col gap-3 flex-shrink-0">
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-[12px] text-white/40 hover:text-white hover:border-white/28 transition-all duration-200"><ExternalIcon />Live Demo</a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-[12px] text-white/40 hover:text-white hover:border-white/28 transition-all duration-200"><GithubIcon />GitHub</a>
                </div>
              </div>
              <div className="mt-7 pt-6 border-t border-white/[0.05] grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-mono text-[10px] text-white/18 uppercase tracking-widest mb-3">Features</p>
                  <ul className="flex flex-col gap-1.5">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5">
                        <span className="w-1 h-1 rounded-full bg-white/18 flex-shrink-0" />
                        <span className="text-[12px] text-white/28 font-outfit">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[10px] text-white/18 uppercase tracking-widest mb-3">Key Learnings</p>
                  <p className="text-[12px] text-white/28 leading-relaxed font-outfit italic">"{project.learning}"</p>
                  <p className="font-mono text-[10px] text-white/18 uppercase tracking-widest mt-4 mb-2">Challenge</p>
                  <p className="text-[12px] text-white/28 leading-relaxed font-outfit">{project.challenge}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 flex items-center gap-4">
          <div className="flex-1 h-px bg-white/[0.05]" />
          <span className="font-mono text-[11px] text-white/15 italic tracking-wide">More projects coming soon</span>
          <div className="flex-1 h-px bg-white/[0.05]" />
        </div>
      </div>
    </section>
  )
}
