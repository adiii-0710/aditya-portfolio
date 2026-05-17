import { motion } from 'framer-motion'
import { achievements } from '../data/portfolio'

const categoryColors = {
  Sports: 'text-orange-400/60 bg-orange-500/8 border-orange-500/12',
  Tech: 'text-blue-400/60 bg-blue-500/8 border-blue-500/12',
  Community: 'text-emerald-400/60 bg-emerald-500/8 border-emerald-500/12',
  Academic: 'text-purple-400/60 bg-purple-500/8 border-purple-500/12',
}

export default function Achievements() {
  return (
    <section id="achievements" className="py-32 px-6 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto">

        {/* Label */}
        <motion.p
          className="section-label mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          05 — Achievements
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
          Milestones
        </motion.h2>

        <motion.p
          className="text-[14px] text-white/30 font-outfit mb-14 max-w-md"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          A first-year student with real wins — on the pitch, in the ring, and in code.
        </motion.p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((item, i) => (
            <motion.div
              key={i}
              className="glass-card rounded-2xl p-6 cursor-default group"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
            >
              {/* Icon */}
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
                {item.icon}
              </div>

              {/* Category badge */}
              <span
                className={`inline-flex items-center px-2.5 py-1 rounded-full border text-[10px] font-mono mb-3 ${
                  categoryColors[item.category]
                }`}
              >
                {item.category}
              </span>

              {/* Title */}
              <h3 className="font-syne font-bold text-white text-[15px] mb-2 leading-snug">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-[12px] text-white/32 leading-[1.75] font-outfit">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          className="mt-14 p-6 glass-card rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <span className="text-xl flex-shrink-0"></span>
          <div>
            <p className="text-[13px] font-syne font-bold text-white mb-1">Just Getting Started</p>
            <p className="text-[12px] text-white/32 font-outfit">
              As a 1st-year student, I'm building the foundation — every project shipped, every competition entered,
              and every skill learned is a step toward the developer and person I'm becoming.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}