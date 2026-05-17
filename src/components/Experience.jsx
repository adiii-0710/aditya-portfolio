import { motion } from 'framer-motion'
import { experience } from '../data/portfolio'

const typeConfig = {
  education: {
    badge: 'bg-blue-500/8 text-blue-400/55 border-blue-500/15',
    dot: 'bg-blue-400/50',
    label: 'Education',
  },
  volunteer: {
    badge: 'bg-emerald-500/8 text-emerald-400/55 border-emerald-500/15',
    dot: 'bg-emerald-400/50',
    label: 'Volunteer',
  },
  sports: {
    badge: 'bg-orange-500/8 text-orange-400/55 border-orange-500/15',
    dot: 'bg-orange-400/50',
    label: 'Sports',
  },
}

export default function Experience() {
  return (
    <section id="experience" className="py-32 px-6 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto">

        {/* Label */}
        <motion.p
          className="section-label mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          04 — Experience
        </motion.p>

        {/* Title */}
        <motion.h2
          className="font-syne font-bold text-white mb-4"
          style={{ fontSize: 'clamp(34px, 5vw, 52px)' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.08 }}
        >
          My Journey
        </motion.h2>

        <motion.p
          className="text-[14px] text-white/30 font-outfit mb-16 max-w-md"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          From the football pitch to the IDE — every experience has shaped who I am as a builder.
        </motion.p>

        {/* Timeline */}
        <div className="relative pl-6 md:pl-0">

          {/* Vertical line — left on mobile, center on desktop */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-px">
            <div className="h-full bg-gradient-to-b from-transparent via-white/8 to-transparent" />
          </div>

          <div className="flex flex-col gap-10">
            {experience.map((item, i) => {
              const cfg = typeConfig[item.type]
              const isRight = i % 2 !== 0

              return (
                <motion.div
                  key={i}
                  className={`relative flex flex-col md:flex-row gap-6 ${
                    isRight ? 'md:flex-row-reverse' : ''
                  }`}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute -left-[25px] md:left-1/2 top-7 w-2.5 h-2.5 rounded-full ring-[3px] ring-black md:-translate-x-1/2 ${cfg.dot}`}
                  />

                  {/* Card */}
                  <div className="md:w-[calc(50%-28px)]">
                    <div className="glass-card rounded-2xl p-6 hover:scale-[1.01] transition-transform duration-300">

                      {/* Header */}
                      <div className="flex items-start justify-between gap-3 mb-3 flex-wrap">
                        <div>
                          <h3 className="font-syne font-bold text-white text-base mb-0.5">
                            {item.title}
                          </h3>
                          <p className="text-[13px] text-white/40 font-outfit">{item.org}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full border text-[10px] font-mono flex-shrink-0 ${cfg.badge}`}>
                          {cfg.label}
                        </span>
                      </div>

                      {/* Meta */}
                      <div className="flex items-center gap-3 mb-4 flex-wrap">
                        <span className="font-mono text-[11px] text-white/20">{item.year}</span>
                        <span className="text-white/10">·</span>
                        <span className="font-mono text-[11px] text-white/20">{item.location}</span>
                        {item.highlight && (
                          <>
                            <span className="text-white/10">·</span>
                            <span className="font-mono text-[11px] text-white/30">{item.highlight}</span>
                          </>
                        )}
                      </div>

                      <p className="text-[13px] text-white/38 leading-[1.8] font-outfit">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block md:w-[calc(50%-28px)]" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}