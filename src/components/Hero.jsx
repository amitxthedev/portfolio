import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import GitHubCalendar from './GitHubCalendar'

function FloatingDots() {
  const dots = useRef(
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 1,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.1 + 0.02,
    }))
  ).current

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {dots.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -25, 0, 15, 0],
            x: [0, 8, -8, 4, 0],
            opacity: [p.opacity, p.opacity * 2, p.opacity, p.opacity * 0.5, p.opacity],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 0.4], [0, -60])

  return (
    <section ref={sectionRef} className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
        <FloatingDots />
        <div className="absolute top-[15%] left-[10%] w-[400px] sm:w-[500px] h-[400px] sm:h-[500px] rounded-full bg-white/[0.02] blur-[140px] animate-[pulse-glow_7s_ease-in-out_infinite]" />
        <div className="absolute bottom-[20%] right-[5%] w-[350px] sm:w-[400px] h-[350px] sm:h-[400px] rounded-full bg-white/[0.015] blur-[120px] animate-[pulse-glow_9s_ease-in-out_infinite_3s]" />
      </motion.div>

      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 w-full px-5 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-12 sm:pb-16"
      >
        <div className="max-w-[1060px] mx-auto">
          <GitHubCalendar username="amitxthedev" />
        </div>
      </motion.div>
    </section>
  )
}
