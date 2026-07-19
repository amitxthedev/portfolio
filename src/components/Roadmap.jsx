import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { FiTarget } from 'react-icons/fi'

const steps = [
  {
    step: '01',
    title: 'Learn a Programming Language',
    desc: 'Started with Java. Grinded through OOP, data structures, algorithms — the boring stuff that turns out to be everything. Spent weeks just solving problems on paper and terminal before writing a single line of web code. But that foundation is what makes everything else make sense.',
    tech: ['Java', 'OOP', 'Data Structures', 'Algorithms'],
    done: true,
  },
  {
    step: '02',
    title: 'Make It Interactive',
    desc: 'Static pages got boring fast. Picked up React and everything changed — suddenly apps felt alive. Tailwind made me actually enjoy writing CSS. Git saved me from myself more times than I can count.',
    tech: ['React', 'Tailwind CSS', 'Git & GitHub'],
    done: true,
  },
  {
    step: '03',
    title: 'Go Backend',
    desc: 'Frontend was fun but incomplete. Java felt intimidating at first, then clicky. Spring Boot was a rabbit hole — but once APIs started working, I understood how the real web works.',
    tech: ['Java', 'Spring Boot', 'REST APIs'],
    done: true,
  },
  {
    step: '04',
    title: 'Store Your Data',
    desc: 'The part where I realized data is everything. Spent nights designing schemas, fixing queries, figuring out why my joins returned duplicate rows. MySQL became my second language.',
    tech: ['MySQL', 'JPA / Hibernate', 'JDBC'],
    done: true,
  },
  {
    step: '05',
    title: 'Connect Everything',
    desc: 'The first time I saw a React app talk to my Spring Boot backend and render real data — that was the moment. Full stack. End to end. I built something that actually worked.',
    tech: ['React + Spring Boot', 'Axios / Fetch', 'Authentication'],
    done: true,
  },
  {
    step: '06',
    title: 'Deploy & Scale',
    desc: 'Code on localhost doesn\'t impress anyone. Learned AWS, Docker, how to think about systems that serve real users. Deploying Northstar from scratch taught me more than any tutorial ever could.',
    tech: ['AWS', 'Docker', 'Microservices'],
    done: true,
  },
  {
    step: '07',
    title: 'What\'s Ahead',
    desc: 'There\'s always another layer. Distributed systems, message queues, CI/CD pipelines, system design. The deeper I go, the more I realize how much there is to learn — and honestly, that\'s what keeps me going.',
    tech: ['Kafka', 'Redis', 'CI/CD', 'System Design'],
    done: false,
  },
]

function Step({ item, index, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.15 + index * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="flex gap-4 sm:gap-5"
    >
      <div className="flex flex-col items-center shrink-0">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold font-display border ${
          item.done ? 'bg-white text-black border-white' : 'bg-transparent text-white/40 border-white/20'
        }`}>
          {item.step}
        </div>
        {index < steps.length - 1 && (
          <div className={`w-px flex-1 min-h-[24px] ${item.done ? 'bg-white/20' : 'bg-white/[0.06]'}`} />
        )}
      </div>
      <div className="pb-6 sm:pb-7">
        <h3 className="text-sm sm:text-base font-bold text-white font-display">{item.title}</h3>
        <p className="text-xs sm:text-sm text-white/35 mt-1 leading-relaxed max-w-md">{item.desc}</p>
        <div className="flex flex-wrap gap-1.5 mt-2.5">
          {item.tech.map((t) => (
            <span key={t} className={`text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-full font-display border ${
              item.done ? 'text-white/60 bg-white/[0.06] border-white/[0.1]' : 'text-white/25 bg-white/[0.02] border-white/[0.05]'
            }`}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Roadmap() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])

  return (
    <section id="roadmap" className="relative py-10 sm:py-14 overflow-hidden">
      <motion.div ref={ref} style={{ opacity }} className="max-w-[1060px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="bw-card overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-9">
            <div className="flex items-center gap-2 mb-4">
              <FiTarget size={14} className="text-white/40" />
              <span className="section-label text-white/40 font-display">Learning Path</span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-2 font-display"
            >
              <span className="text-white">My </span>
              <span className="text-gradient">Roadmap</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-xs sm:text-sm text-white/30 mb-8"
            >
              The step-by-step path I followed to become a Java full-stack developer
            </motion.p>

            <div className="max-w-2xl">
              {steps.map((item, i) => (
                <Step key={i} item={item} index={i} isInView={isInView} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
