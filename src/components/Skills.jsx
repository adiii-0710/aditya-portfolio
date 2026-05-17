import { motion } from 'framer-motion'
import { skills } from '../data/portfolio'

const levelStyles = {
  comfortable: {
    chip: 'border-white/20 bg-white/[0.07] text-white/80',
    dot: 'bg-white/60',
  },
  familiar: {
    chip: 'border-white/10 bg-white/[0.03] text-white/45',
    dot: 'bg-white/30',
  },
  exploring: {
    chip: 'border-white/[0.06] bg-transparent text-white/22',
    dot: 'bg-white/15',
  },
}

const legendItems = [
  { level: 'comfortable', label: 'Comfortable' },
  { level: 'familiar', label: 'Familiar' },
  { level: 'exploring', label: 'Exploring' },
]

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto">

        {/* Label */}
        <motion.p
          className="section-label mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          02 — Skills
        </motion.p>

        {/* Title */}
        <motion.h2
          className="font-syne font-bold text-white mb-16"
          style={{ fontSize: 'clamp(34px, 5vw, 52px)' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.08 }}
        >
          Technical Stack
        </motion.h2>

        {/* Skills groups */}
        <div className="flex flex-col gap-11">
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: gi * 0.07 }}
            >
              {/* Category row */}
              <div className="flex items-center gap-5 mb-5">
                <span className="font-mono text-[10px] text-white/18 uppercase tracking-[0.22em] flex-shrink-0 w-32">
                  {group.category}
                </span>
                <div className="flex-1 h-px bg-white/[0.05]" />
              </div>

              {/* Chips */}
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((skill, si) => {
                  const s = levelStyles[skill.level]
                  return (
                    <motion.span
                      key={skill.name}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-[13px] font-outfit cursor-default transition-all duration-200 hover:scale-105 ${s.chip}`}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: gi * 0.05 + si * 0.04, duration: 0.35 }}
                    >
                      <span className={`w-1 h-1 rounded-full flex-shrink-0 ${s.dot}`} />
                      {skill.name}
                    </motion.span>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Legend */}
        <motion.div
          className="mt-16 pt-8 border-t border-white/[0.05] flex items-center gap-6 flex-wrap"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <span className="font-mono text-[10px] text-white/15 uppercase tracking-widest">Proficiency:</span>
          {legendItems.map(({ level, label }) => {
            const s = levelStyles[level]
            return (
              <span
                key={level}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-outfit ${s.chip}`}
              >
                <span className={`w-1 h-1 rounded-full flex-shrink-0 ${s.dot}`} />
                {label}
              </span>
            )
          })}
        </motion.div>

        {/* Coursework note */}
        <motion.p
          className="mt-6 font-mono text-[11px] text-white/15 italic"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          Coursework: Python · C++ · DSA · Web Development · JavaScript · React.js · HTML/CSS · German
        </motion.p>
      </div>
    </section>
  )
}