import { useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { FiMail, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const validate = (data) => {
    const e = {}
    if (!data.name?.trim()) e.name = 'Name is required'
    if (!data.email?.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Enter a valid email'
    if (!data.message?.trim()) e.message = 'Message is required'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const data = Object.fromEntries(formData.entries())

    const v = validate(data)
    if (Object.keys(v).length > 0) { setErrors(v); return }
    setErrors({})

    setSubmitting(true)
    try {
      formData.append('access_key', import.meta.env.VITE_ACCESS_KEY)
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const result = await res.json()
      setSubmitted(result.success)
    } catch {
      setSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="relative py-10 sm:py-14 overflow-hidden">
      <div className="absolute left-[29px] sm:left-[33px] lg:left-[calc(50%-530px+29px)] top-[52px] w-2 h-2 -translate-x-1/2 rounded-full bg-white/40 z-10" />
      <motion.div ref={ref} style={{ opacity }} className="max-w-[1060px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="bw-card overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-9">
            <div className="flex items-center gap-2 mb-4">
              <FiMail size={14} className="text-white/40" />
              <span className="section-label text-white/40 font-display">Get In Touch</span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-2 font-display"
            >
              <span className="text-white">Let's Build </span>
              <span className="text-gradient">Something Great</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-xs sm:text-sm text-white/30 leading-relaxed mb-6 sm:mb-7 max-w-lg"
            >
              Got an idea you want to build? Need help bringing a design to life? Or just want to talk code? I'm always down for a good conversation. Drop me a message — let's figure out what we can build.
            </motion.p>

            <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-7">
              {[
                { icon: <FiSend size={16} />, href: 'mailto:amitxrajwar@gmail.com', label: 'Email' },
                { icon: <FiGithub size={16} />, href: 'https://github.com/amitxthedev', label: 'GitHub' },
                { icon: <FiLinkedin size={16} />, href: 'https://www.linkedin.com/in/amit-rajwar-705754316', label: 'LinkedIn' },
              ].map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.25 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-white/50 hover:text-white hover:bg-white/[0.1] hover:border-white/[0.15] transition-all duration-300"
                  aria-label={link.label}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="space-y-3 sm:space-y-4"
                onSubmit={handleSubmit}
              >
                {submitted ? (
                  <div className="card-inner p-6 text-center">
                    <p className="text-sm text-white/60 font-display">Thanks for reaching out. I'll get back to you soon.</p>
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="block text-[10px] sm:text-xs text-white/30 mb-1.5 uppercase tracking-wider font-display">Name</label>
                      <input
                        type="text"
                        name="name"
                        className={`w-full bg-white/[0.03] border rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-white placeholder:text-white/15 focus:outline-none transition-all duration-300 ${errors.name ? 'border-white/30' : 'border-white/[0.06] focus:border-white/[0.15]'}`}
                        placeholder="Your name"
                      />
                      {errors.name && <p className="text-[10px] text-white/40 mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-[10px] sm:text-xs text-white/30 mb-1.5 uppercase tracking-wider font-display">Email</label>
                      <input
                        type="email"
                        name="email"
                        className={`w-full bg-white/[0.03] border rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-white placeholder:text-white/15 focus:outline-none transition-all duration-300 ${errors.email ? 'border-white/30' : 'border-white/[0.06] focus:border-white/[0.15]'}`}
                        placeholder="your@email.com"
                      />
                      {errors.email && <p className="text-[10px] text-white/40 mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-[10px] sm:text-xs text-white/30 mb-1.5 uppercase tracking-wider font-display">Message</label>
                      <textarea
                        name="message"
                        rows={3}
                        className={`w-full bg-white/[0.03] border rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-white placeholder:text-white/15 focus:outline-none transition-all duration-300 resize-none ${errors.message ? 'border-white/30' : 'border-white/[0.06] focus:border-white/[0.15]'}`}
                        placeholder="Tell me about your project..."
                      />
                      {errors.message && <p className="text-[10px] text-white/40 mt-1">{errors.message}</p>}
                    </div>
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      className="bw-btn-primary w-full py-3 sm:py-3.5 text-sm sm:text-base font-semibold disabled:opacity-50"
                      whileHover={{ scale: submitting ? 1 : 1.02 }}
                      whileTap={{ scale: submitting ? 1 : 0.98 }}
                    >
                      {submitting ? 'Sending...' : 'Send Message'}
                    </motion.button>
                  </>
                )}
              </motion.form>
            </div>
          </div>
        </div>

        <div className="mt-3 sm:mt-4">
          <div className="bw-card">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 p-4 sm:p-5">
              <div className="flex items-center gap-2.5">
                <span className="text-base sm:text-lg font-bold text-gradient font-display">AR</span>
                <span className="text-[10px] sm:text-xs text-white/25">Full Stack Developer</span>
              </div>
              <p className="text-[10px] sm:text-xs text-white/20 font-display">
                Built with React, Tailwind CSS, Framer Motion & Vite
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
