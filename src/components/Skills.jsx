import { useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { SiSpringboot, SiReact, SiMysql, SiGit, SiGithub, SiFigma, SiJavascript, SiHtml5, SiCss, SiTailwindcss, SiNodedotjs, SiPostman } from 'react-icons/si'
import { FiCode, FiCloud, FiServer, FiGlobe } from 'react-icons/fi'

const skills = [
  { name: 'Java', icon: <span className="text-lg font-bold">J</span> },
  { name: 'Spring Boot', icon: <SiSpringboot size={18} /> },
  { name: 'React', icon: <SiReact size={18} /> },
  { name: 'MySQL', icon: <SiMysql size={18} /> },
  { name: 'AWS', icon: <FiCloud size={18} /> },
  { name: 'Git', icon: <SiGit size={18} /> },
  { name: 'GitHub', icon: <SiGithub size={18} /> },
  { name: 'Figma', icon: <SiFigma size={18} /> },
  { name: 'REST APIs', icon: <SiPostman size={18} /> },
  { name: 'JavaScript', icon: <SiJavascript size={18} /> },
  { name: 'HTML', icon: <SiHtml5 size={18} /> },
  { name: 'CSS', icon: <SiCss size={18} /> },
  { name: 'Tailwind', icon: <SiTailwindcss size={18} /> },
  { name: 'Node.js', icon: <SiNodedotjs size={18} /> },
  { name: 'Microservices', icon: <FiServer size={18} /> },
  { name: 'Responsive', icon: <FiGlobe size={18} /> },
]

function SkillCard({ skill, index, isInView }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? {
        opacity: 1, y: 0,
        transition: { delay: index * 0.04, duration: 0.6, ease: [0.16, 1, 0.3, 1] }
      } : {}}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <div
        className="card-inner flex items-center gap-3 sm:gap-4 p-3 sm:p-4 cursor-pointer"
        style={{
          borderColor: hovered ? 'rgba(255,255,255,0.12)' : undefined,
          background: hovered ? 'rgba(255,255,255,0.04)' : undefined,
        }}
      >
        <div
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 bg-white/[0.05] border border-white/[0.08] text-white/60"
          style={{
            transform: hovered ? 'scale(1.1)' : 'scale(1)',
            color: hovered ? '#ffffff' : undefined,
          }}
        >
          {skill.icon}
        </div>
        <span
          className="text-xs sm:text-sm font-medium font-display transition-colors duration-300"
          style={{ color: hovered ? '#ffffff' : 'rgba(255,255,255,0.4)' }}
        >
          {skill.name}
        </span>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])

  return (
    <section id="skills" className="relative py-10 sm:py-14 overflow-hidden">
      <div className="absolute left-[29px] sm:left-[33px] lg:left-[calc(50%-530px+29px)] top-[52px] w-2 h-2 -translate-x-1/2 rounded-full bg-white/40 z-10" />
      <motion.div ref={ref} style={{ opacity }} className="max-w-[1060px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="bw-card overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-9">
            <div className="flex items-center gap-2 mb-4">
              <FiCode size={14} className="text-white/40" />
              <span className="section-label text-white/40 font-display">Tech Stack</span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-2 font-display"
            >
              <span className="text-white">Skills </span>
              <span className="text-gradient">& Stack</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-xs sm:text-sm text-white/30 mb-6"
            >
              The tools I actually use day to day — not just listed on a resume, but used in real projects
            </motion.p>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
              {skills.map((skill, i) => (
                <SkillCard key={skill.name} skill={skill} index={i} isInView={isInView} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
