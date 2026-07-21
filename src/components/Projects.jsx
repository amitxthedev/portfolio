import { useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { FiExternalLink, FiGithub, FiLayers, FiCloud } from 'react-icons/fi'
import { SiReact, SiSpringboot, SiMysql, SiFirebase, SiTailwindcss } from 'react-icons/si'

const projects = [
  {
    title: 'Northstar Market', subtitle: 'Enterprise Platform',
    description: "Built an enterprise marketplace from scratch — real-time inventory, multi-tenant setup, microservices on Spring Boot, React frontend, MySQL, deployed on AWS. The kind of project where you figure out what full stack actually means.",
    tags: ['Java', 'Spring Boot', 'React', 'MySQL', 'AWS'], year: '2026', role: 'Full Stack Developer',
    highlights: ['Microservices', 'Real-time', 'Cloud Deployed'],
    github: null, live: 'https://northstarmarketsglobal.com/',
  },
  {
    title: 'SmartTask24', subtitle: 'Task Manager',
    description: "Clean task management app — no bloat, just what you need. Create tasks, set priorities, track status. Fast enough to use on your phone. Deployed on Vercel.",
    tags: ['React', 'JavaScript', 'Responsive', 'REST APIs'], year: '2026', role: 'Frontend Developer',
    highlights: ['Task Management', 'Responsive', 'Deployed'],
    github: 'https://github.com/amitxthedev/SmartTask24', live: 'https://smart-task24.vercel.app/',
  },
  {
    title: 'Nearby Connect', subtitle: 'Location-Based App',
    description: "Find professionals and services near you. Mobile-first with React and Firebase. The fun part was making geolocation work without killing the battery.",
    tags: ['React', 'Firebase', 'REST APIs', 'Responsive'], year: '2026', role: 'Frontend Lead',
    highlights: ['Geolocation', 'Real-time Chat', 'Mobile-First'],
    github: 'https://github.com/amitxthedev/NearByConnect', live: 'https://nearbyconnect.fun/',
  },
  {
    title: 'Shoply', subtitle: 'Ecommerce Landing',
    description: "Premium fashion ecommerce landing page — monochrome design, smooth animations, mega menu nav, and a focus carousel for products. Fully responsive across all devices.",
    tags: ['React', 'Tailwind CSS', 'Vite', 'Responsive'], year: '2026', role: 'Frontend Developer',
    highlights: ['Monochrome Design', 'Smooth Animations', 'Responsive'],
    github: 'https://github.com/amitxthedev/Shoply-Ecommerce-Landing-Page', live: 'https://shoplylanding.vercel.app/',
  },
]

const tagIcons = {
  Java: <span className="text-[9px] font-bold">J</span>,
  'Spring Boot': <SiSpringboot size={10} />, React: <SiReact size={10} />,
  MySQL: <SiMysql size={10} />, AWS: <FiCloud size={10} />,
  Firebase: <SiFirebase size={10} />, 'REST APIs': <FiCloud size={10} />,
  Responsive: <FiLayers size={10} />,
  'Tailwind CSS': <SiTailwindcss size={10} />,
}

function ProjectCard({ project, index, isInView }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? {
        opacity: 1, y: 0,
        transition: { delay: 0.15 + index * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }
      } : {}}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <div
        className="rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-500 h-full"
        style={{
          background: 'linear-gradient(145deg, rgba(20, 20, 20, 0.9), rgba(10, 10, 10, 0.7))',
          border: hovered ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(255,255,255,0.05)',
          boxShadow: hovered ? '0 8px 40px rgba(0,0,0,0.4)' : 'none',
        }}
      >
        <div className="h-[2px] w-full bg-white/[0.06]" />

        <div className="relative h-32 sm:h-40 overflow-hidden">
          <div className="absolute inset-0 bg-white/[0.02]" />

          <motion.div
            className="absolute inset-3 sm:inset-4 rounded-xl overflow-hidden border border-white/[0.06]"
            animate={hovered ? { scale: 1.02, y: -2 } : { scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="h-5 sm:h-6 bg-white/[0.04] flex items-center gap-1.5 px-2.5 border-b border-white/[0.06]">
              <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
              <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
              <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
              <div className="flex-1 mx-2 h-2.5 sm:h-3 rounded bg-white/[0.04] border border-white/[0.05] flex items-center px-2">
                <span className="text-[7px] sm:text-[8px] text-white/20 font-display truncate">{project.live !== '#' ? new URL(project.live).hostname : 'localhost:3000'}</span>
              </div>
            </div>
            <div className="relative h-full bg-white/[0.01] p-2.5 sm:p-3">
              <div className="space-y-1.5">
                <div className="h-1.5 sm:h-2 w-1/3 rounded bg-white/[0.06]" />
                <div className="h-1 sm:h-1.5 w-2/3 rounded bg-white/[0.04]" />
                <div className="h-1 sm:h-1.5 w-1/2 rounded bg-white/[0.04]" />
                <div className="flex gap-1.5 mt-2">
                  <div className="h-4 sm:h-5 w-12 sm:w-14 rounded bg-white/[0.06]" />
                  <div className="h-4 sm:h-5 w-10 sm:w-12 rounded bg-white/[0.04]" />
                </div>
                <div className="grid grid-cols-3 gap-1 mt-2">
                  <div className="h-6 sm:h-8 rounded bg-white/[0.04]" />
                  <div className="h-6 sm:h-8 rounded bg-white/[0.06]" />
                  <div className="h-6 sm:h-8 rounded bg-white/[0.04]" />
                </div>
              </div>
            </div>
          </motion.div>

          <div className="absolute top-3 right-3 flex gap-2 z-10">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="p-2 sm:p-2.5 rounded-full bg-black/40 backdrop-blur-sm text-white/40 hover:text-white hover:bg-white/[0.12] transition-all duration-300 border border-white/[0.08]">
                <FiGithub size={13} />
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                className="p-2 sm:p-2.5 rounded-full bg-black/40 backdrop-blur-sm text-white/40 hover:text-white hover:bg-white/[0.12] transition-all duration-300 border border-white/[0.08]">
                <FiExternalLink size={13} />
              </a>
            )}
          </div>
          <div className="absolute bottom-3 left-3 z-10">
            <span className="text-[10px] sm:text-[11px] font-medium px-2.5 py-0.5 rounded-full font-display text-white/50 bg-black/40 backdrop-blur-sm border border-white/[0.08]">
              {project.year}
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="text-[11px] sm:text-xs font-medium font-display text-white/50">
              {project.subtitle}
            </span>
            <span className="text-[11px] sm:text-xs text-white/15">/</span>
            <span className="text-[11px] sm:text-xs text-white/30 font-display">{project.role}</span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 font-display">{project.title}</h3>
          <p className="text-xs sm:text-sm text-white/35 leading-relaxed mb-3 sm:mb-4">{project.description}</p>

          <div className="flex flex-wrap gap-1.5 mb-3 sm:mb-4">
            {project.highlights.map((h) => (
              <span key={h} className="text-[10px] sm:text-[11px] text-white/25 bg-white/[0.03] px-2.5 py-0.5 rounded-full border border-white/[0.04] font-display">
                {h}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.05]">
            {project.tags.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-lg font-display text-white/50 bg-white/[0.04] border border-white/[0.05]">
                {tagIcons[tag] || null}{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])

  return (
    <section id="projects" className="relative py-10 sm:py-14 overflow-hidden">
      <div className="absolute left-[29px] sm:left-[33px] lg:left-[calc(50%-530px+29px)] top-[52px] w-2 h-2 -translate-x-1/2 rounded-full bg-white/40 z-10" />
      <motion.div ref={ref} style={{ opacity }} className="max-w-[1060px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="bw-card overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-9">
            <div className="flex items-center gap-2 mb-4">
              <FiLayers size={14} className="text-white/40" />
              <span className="section-label text-white/40 font-display">Featured Work</span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-2 font-display"
            >
              <span className="text-white">Selected </span>
              <span className="text-gradient">Projects</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-xs sm:text-sm text-white/30 mb-6"
            >
              Projects I've poured real time and thought into — not just tutorials, but things that solve actual problems
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {projects.map((project, i) => (
                <ProjectCard key={project.title} project={project} index={i} isInView={isInView} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
