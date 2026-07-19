import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { FiBriefcase, FiBook, FiMapPin } from 'react-icons/fi'

const experience = [
  { period: 'Apr 2026 — Present', title: 'Full Stack Developer', company: 'Northstar INT', desc: "Building the entire Northstar platform from scratch. React frontend, Spring Boot backend, MySQL for data, deployed on AWS. The stack is solid and the problems are real — microservices, clean APIs, making sure things don't break when users actually show up. Solve one problem at 2 PM, create three new ones by 4 PM. That's the job.", icon: <FiBriefcase size={16} /> },
]

const education = [
  { period: '2023 — 2027', title: 'Computer Science & Engineering', company: 'NSHM Knowledge Campus, Durgapur', desc: "Final year B.Tech CSE. College gave me the foundations — DSA, databases, networking — but the real learning happened when I started building stuff on the side. There's a gap between understanding a hash map in a textbook and actually implementing one. Balancing coursework with side projects has been messy, but it's made me a better dev.", icon: <FiBook size={16} /> },
]

function TimelineItem({ item, index, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.2 + index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="card-inner flex gap-3 sm:gap-4 p-4 sm:p-5"
    >
      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl shrink-0 flex items-center justify-center bg-white/[0.04] border border-white/[0.06]">
        <span className="text-white/50">{item.icon}</span>
      </div>
      <div className="min-w-0">
        <span className="text-[11px] sm:text-xs font-medium font-display text-white/35 block mb-0.5">
          {item.period}
        </span>
        <h3 className="text-sm sm:text-base font-bold text-white font-display">{item.title}</h3>
        <p className="text-xs sm:text-sm text-white/50 font-medium mt-0.5">{item.company}</p>
        <p className="text-xs sm:text-sm text-white/30 mt-1">{item.desc}</p>
      </div>
    </motion.div>
  )
}

function SectionHeader({ icon, label, title, gradient, isInView }) {
  return (
    <div className="mb-5 sm:mb-6">
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <span className="section-label text-white/40 font-display">{label}</span>
      </div>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight font-display"
      >
        <span className="text-white">{title} </span>
        <span className="text-gradient">{gradient}</span>
      </motion.h2>
    </div>
  )
}

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])

  return (
    <section id="about" className="relative py-10 sm:py-14 overflow-hidden">
      <div className="absolute left-[29px] sm:left-[33px] lg:left-[calc(50%-530px+29px)] top-[52px] w-2 h-2 -translate-x-1/2 rounded-full bg-white/40 z-10" />
      <motion.div ref={ref} style={{ opacity }} className="max-w-[1060px] mx-auto px-5 sm:px-6 lg:px-8">

        <div className="bw-card overflow-hidden mb-4 sm:mb-5">
          <div className="p-6 sm:p-8 lg:p-9">
            <SectionHeader
              icon={<FiMapPin size={14} className="text-white/40" />}
              label="About"
              title="About"
              gradient="Me"
              isInView={isInView}
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-sm sm:text-base lg:text-lg text-white/50 leading-relaxed"
            >
              I'm a full-stack dev who genuinely likes building things. I care about both the backend and the frontend — solid logic that doesn't break, and UI that doesn't look like it's from 2010. Whether it's client work or a side project, I put the same energy into everything. I've been that person who spends an extra two hours making a transition smoother or refactoring something that already works, just because I know it'll be worth it.
            </motion.p>
          </div>
        </div>

        <div className="bw-card overflow-hidden mb-4 sm:mb-5">
          <div className="p-6 sm:p-8 lg:p-9">
            <SectionHeader
              icon={<FiBriefcase size={14} className="text-white/40" />}
              label="Experience"
              title="Work"
              gradient="Experience"
              isInView={isInView}
            />

            <div className="space-y-2.5 sm:space-y-3">
              {experience.map((item, i) => (
                <TimelineItem key={item.period} item={item} index={i} isInView={isInView} />
              ))}
            </div>
          </div>
        </div>

        <div className="bw-card overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-9">
            <SectionHeader
              icon={<FiBook size={14} className="text-white/40" />}
              label="Education"
              title="Academic"
              gradient="Background"
              isInView={isInView}
            />

            <div className="space-y-2.5 sm:space-y-3">
              {education.map((item, i) => (
                <TimelineItem key={item.period} item={item} index={i} isInView={isInView} />
              ))}
            </div>
          </div>
        </div>

      </motion.div>
    </section>
  )
}
