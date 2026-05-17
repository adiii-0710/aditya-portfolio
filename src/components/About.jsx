import { motion } from 'framer-motion'
import { personalInfo, stats } from '../data/portfolio'

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  },
})

const details = [
  { label: 'Studying', value: personalInfo.degree },
  { label: 'At', value: personalInfo.universityFull },
  { label: 'Based in', value: personalInfo.location },
  { label: 'Graduating', value: personalInfo.expectedGraduation },
]

export default function About() {
  return (
    <section id="about" className="py-32 px-6 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto">

        {/* Section label */}
        <motion.p
          className="section-label mb-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUp(0)}
        >
          01 — About
        </motion.p>

        <div className="grid md:grid-cols-[1fr_1fr] gap-16 lg:gap-24 items-start">

          {/* LEFT: text */}
          <div className="flex flex-col gap-8">
            <motion.h2
              className="font-syne font-bold leading-tight"
              style={{ fontSize: 'clamp(36px, 5vw, 54px)' }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp(0.05)}
            >
              <span className="text-white">Developer.</span>
              <br />
              <span className="text-white/22">Athlete.</span>
              <br />
              <span className="text-white/10">Builder.</span>
            </motion.h2>

            <motion.p
              className="text-[15px] text-white/45 leading-[1.85] font-outfit"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp(0.1)}
            >
              {personalInfo.bio}
            </motion.p>

            {/* Info list */}
            <motion.ul
              className="flex flex-col gap-2.5"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp(0.15)}
            >
              {details.map(({ label, value }) => (
                <li key={label} className="flex items-start gap-4 text-sm">
                  <span className="font-mono text-white/18 w-20 flex-shrink-0 pt-px">{label}</span>
                  <span className="text-white/50 font-outfit">{value}</span>
                </li>
              ))}
            </motion.ul>

            {/* CV download placeholder */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp(0.2)}
            >
              <button
                disabled
                className="flex items-center gap-2.5 px-5 py-2.5 border border-white/8 rounded-full text-sm text-white/25 font-outfit cursor-not-allowed select-none"
                title="Resume coming soon"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download Resume
                <span className="text-[10px] font-mono text-white/15 ml-1">(coming soon)</span>
              </button>
            </motion.div>
          </div>

          {/* RIGHT: stats + athlete card */}
          <div className="flex flex-col gap-5">

            {/* Stats 2x2 */}
            <motion.div
              className="grid grid-cols-2 gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp(0.1)}
            >
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  className="glass-card rounded-2xl p-6 group hover:scale-[1.02] transition-transform duration-300"
                >
                  <p className="font-syne font-bold text-white mb-1.5" style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}>
                    {value}
                  </p>
                  <p className="font-mono text-[10px] text-white/25 uppercase tracking-[0.18em]">{label}</p>
                </div>
              ))}
            </motion.div>

            {/* Athlete mindset card */}
            <motion.div
              className="glass-card rounded-2xl p-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp(0.18)}
            >
              <div className="flex items-start gap-4">
                <span className="text-xl mt-0.5">⚡</span>
                <div>
                  <p className="text-sm font-syne font-bold text-white mb-2.5">The Athlete Mindset</p>
                  <p className="text-[13px] text-white/38 leading-[1.8] font-outfit">
                    7+ years as an Attacking Midfielder. Medals in kickboxing &amp; mixed karate.
                    Athletics didn't just build my body — it built my work ethic. Showing up
                    consistently, performing under pressure, and pushing past limits are habits
                    I carry directly into every line of code I write.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Dream companies card */}
            <motion.div
              className="glass-card rounded-2xl p-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp(0.24)}
            >
              <p className="font-mono text-[10px] text-white/20 uppercase tracking-[0.18em] mb-4">Dream Companies</p>
              <div className="flex flex-wrap gap-2">
                {['Apple', 'Google', 'OpenAI', 'Tesla', 'Nike'].map((co) => (
                  <span
                    key={co}
                    className="px-3 py-1.5 border border-white/8 rounded-full text-xs text-white/30 font-mono hover:border-white/18 hover:text-white/55 transition-all duration-200 cursor-default"
                  >
                    {co}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}