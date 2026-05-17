import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { social, emailjsConfig } from '../data/portfolio'

const socialLinks = [
  { label: 'GitHub', sub: 'github.com/adiii-0710', href: social.github },
  { label: 'LinkedIn', sub: 'linkedin.com/in/aditya-khare', href: social.linkedin },
  { label: 'Instagram', sub: '@_adii_070', href: social.instagram },
  { label: 'Email', sub: 'adikhare2005@gmail.com', href: social.email },
]

function StatusMessage({ status }) {
  if (status === 'idle') return null
  const map = {
    loading: { text: 'Sending your message...', color: 'text-white/40' },
    success: { text: '✓ Message sent! I\'ll get back to you soon.', color: 'text-emerald-400/70' },
    error: { text: '✕ Something went wrong — try emailing me directly.', color: 'text-red-400/70' },
  }
  const { text, color } = map[status]
  return (
    <motion.p
      className={`text-[13px] font-mono mt-2 ${color}`}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {text}
    </motion.p>
  )
}

export default function Contact() {
  const formRef = useRef()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      await emailjs.sendForm(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        formRef.current,
        emailjsConfig.publicKey
      )
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
    setTimeout(() => setStatus('idle'), 5000)
  }

  return (
    <section id="contact" className="py-32 px-6 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto">

        {/* Label */}
        <motion.p
          className="section-label mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          06 — Contact
        </motion.p>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">

          {/* LEFT: headline + social */}
          <div>
            <motion.h2
              className="font-syne font-bold leading-[1.05] mb-6"
              style={{ fontSize: 'clamp(36px, 5.5vw, 58px)' }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.08 }}
            >
              <span className="text-white">Let's Build</span>
              <br />
              <span className="text-white/22">Something</span>
              <br />
              <span className="text-white/08">Together.</span>
            </motion.h2>

            <motion.p
              className="text-[14px] text-white/38 leading-[1.85] font-outfit mb-12 max-w-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.18 }}
            >
              Open to internships, freelance work, and meaningful tech collaborations.
              If you have an idea or opportunity — I'd genuinely love to hear from you.
            </motion.p>

            {/* Social link list */}
            <motion.ul
              className="flex flex-col divide-y divide-white/[0.05]"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
            >
              {socialLinks.map(({ label, sub, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between py-4 group"
                  >
                    <div>
                      <p className="text-[13px] text-white/50 group-hover:text-white transition-colors duration-200 font-outfit">
                        {label}
                      </p>
                      <p className="font-mono text-[11px] text-white/18 mt-0.5">{sub}</p>
                    </div>
                    <span className="text-white/18 group-hover:text-white/60 group-hover:translate-x-1.5 transition-all duration-200 text-sm">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* RIGHT: form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.65, delay: 0.15 }}
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >
              {/* Name */}
              <div>
                <label className="block font-mono text-[10px] text-white/22 uppercase tracking-[0.2em] mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className="form-input"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block font-mono text-[10px] text-white/22 uppercase tracking-[0.2em] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="form-input"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block font-mono text-[10px] text-white/22 uppercase tracking-[0.2em] mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project, opportunity, or just say hi..."
                  className="form-input resize-none"
                />
              </div>

              {/* Submit */}
              <div>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-3.5 bg-white text-black text-[13px] font-medium rounded-xl hover:bg-white/92 active:scale-[0.98] transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed font-outfit"
                >
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </button>
                <StatusMessage status={status} />
              </div>

              {/* Disclaimer */}
              <p className="font-mono text-[10px] text-white/15 text-center">
                Or email me directly at{' '}
                <a
                  href="mailto:adikhare2005@gmail.com"
                  className="text-white/25 hover:text-white/50 transition-colors"
                >
                  adikhare2005@gmail.com
                </a>
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}