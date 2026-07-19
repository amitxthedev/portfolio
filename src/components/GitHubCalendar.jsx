import { useState, useEffect, useRef, lazy, Suspense } from 'react'
import { motion, useInView } from 'framer-motion'
import { SiGithub } from 'react-icons/si'
import { FiExternalLink, FiLinkedin, FiMail, FiArrowUpRight } from 'react-icons/fi'

const Globe3D = lazy(() => import('./ui/Globe3D'))

const LEVEL_COLORS = {
  0: 'rgba(255,255,255,0.04)',
  1: 'rgba(255,255,255,0.12)',
  2: 'rgba(255,255,255,0.25)',
  3: 'rgba(255,255,255,0.45)',
  4: 'rgba(255,255,255,0.70)',
}

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const DAYS = ['Mon','','Wed','','Fri','','Sun']

const roles = [
  'Full Stack Developer',
  'Java & React Guy',
  'I write clean code',
  'Bug Fixer by Day',
  'UI Nerd',
]

const currentlyDoing = [
  { text: 'Jamming to', value: 'Tame Impala' },
  { text: 'Reading', value: 'Atomic Habits' },
  { text: 'Powered by', value: 'Chai & VS Code' },
]

function processContributions(data) {
  const weekMap = new Map()
  data.forEach(({ date, count, level }) => {
    const d = new Date(date)
    const dayOfWeek = (d.getDay() + 6) % 7
    const weekStart = new Date(d)
    weekStart.setDate(d.getDate() - dayOfWeek)
    const key = weekStart.toISOString().slice(0, 10)
    if (!weekMap.has(key)) weekMap.set(key, [])
    weekMap.get(key).push({ date, count, level, dayOfWeek })
  })
  const weeks = []
  weekMap.forEach((days) => {
    days.sort((a, b) => a.dayOfWeek - b.dayOfWeek)
    weeks.push(days)
  })
  return weeks
}

function getMonthLabels(weeks) {
  const labels = []
  let lastMonth = -1
  weeks.forEach((week, i) => {
    const d = new Date(week[0]?.date)
    const m = d.getMonth()
    if (m !== lastMonth) {
      labels.push({ month: MONTHS[m], index: i })
      lastMonth = m
    }
  })
  return labels
}

function useTypingLoop(words, speed = 80, pause = 2000) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex]
    let timeout
    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), pause)
    } else if (isDeleting && text === '') {
      setIsDeleting(false)
      setWordIndex((prev) => (prev + 1) % words.length)
    } else {
      timeout = setTimeout(() => {
        setText(isDeleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1))
      }, isDeleting ? speed / 2 : speed)
    }
    return () => clearTimeout(timeout)
  }, [text, isDeleting, wordIndex, words, speed, pause])

  return text
}

export default function GitHubCalendar({ username = 'amitxthedev' }) {
  const [weeks, setWeeks] = useState([])
  const [tooltip, setTooltip] = useState(null)
  const [totalContributions, setTotalContributions] = useState(0)
  const [profile, setProfile] = useState(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const typedText = useTypingLoop(roles, 70, 2200)

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}`)
      .then((r) => r.json())
      .then((data) => {
        setProfile({
          name: data.name || username,
          bio: data.bio || '',
          location: data.location || '',
        })
      })
      .catch(() => setProfile({ name: 'Amit Rajwar', bio: '', location: '' }))

    fetch(`https://github-contributions-api.jogruber.de/v4/${username}`)
      .then((r) => r.json())
      .then((data) => {
        const allContributions = [...(data.contributions || [])]
        allContributions.sort((a, b) => new Date(a.date) - new Date(b.date))
        const today = new Date()
        const oneYearAgo = new Date(today)
        oneYearAgo.setFullYear(today.getFullYear() - 1)
        const filtered = allContributions.filter(c => {
          const d = new Date(c.date)
          return d >= oneYearAgo && d <= today
        })
        const total = filtered.reduce((sum, c) => sum + c.count, 0)
        setTotalContributions(total)
        setWeeks(processContributions(filtered))
      })
      .catch(() => {
        const mock = []
        for (let i = 364; i >= 0; i--) {
          const d = new Date()
          d.setDate(d.getDate() - i)
          mock.push({
            date: d.toISOString().slice(0, 10),
            count: Math.random() > 0.7 ? Math.floor(Math.random() * 8) + 1 : 0,
            level: Math.random() > 0.7 ? Math.floor(Math.random() * 4) + 1 : 0,
          })
        }
        setWeeks(processContributions(mock))
      })
  }, [username])

  const monthLabels = weeks.length ? getMonthLabels(weeks) : []

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="bw-card overflow-hidden w-full"
    >
      <div className="p-6 sm:p-8 pb-0">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative shrink-0">
            <img
              src={`https://github.com/${username}.png`}
              alt={username}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border border-white/[0.08] object-cover"
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'flex'
              }}
            />
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border border-white/[0.08] bg-white/[0.05] items-center justify-center hidden">
              <span className="text-lg font-bold text-white font-display">
                {username.charAt(0).toUpperCase()}
              </span>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <span className="text-base sm:text-lg font-bold text-white font-display truncate">
                {profile?.name || 'Amit Rajwar'}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-[3px] rounded-full text-[10px] sm:text-[11px] font-medium font-display border border-white/[0.12] bg-white/[0.06] text-white/60 leading-none align-middle">
                <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse" />
                Open to work
              </span>
            </div>
            <div className="text-xs sm:text-sm text-white/40 font-display mt-0.5 truncate">@{username}</div>
          </div>
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl hover:bg-white/[0.05] transition-all duration-300 shrink-0"
          >
            <FiExternalLink size={14} className="text-white/40" />
          </a>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-[2rem] sm:text-[2.8rem] lg:text-[3.6rem] font-bold tracking-[-0.03em] leading-[1] mb-3 font-display whitespace-nowrap"
        >
          <span className="text-white">Amit </span>
          <span className="text-gradient">Rajwar</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mb-4"
        >
          <div className="text-sm sm:text-base lg:text-lg text-white/50 font-light font-display whitespace-nowrap overflow-hidden">
            {typedText}
            <motion.span
              className="inline-block w-[2px] h-[1em] bg-white ml-0.5 align-middle"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="text-sm sm:text-base text-white/50 max-w-xl leading-relaxed mb-2"
        >
          Full-stack dev who actually enjoys this stuff. Java and Spring Boot on the backend, React on the frontend. I like things that work, look decent, and don't fall apart in prod.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="text-xs sm:text-sm text-white/30 max-w-lg leading-relaxed mb-5"
        >
          Right now I'm deep into real-time systems and keeping code maintainable. Shipped a few things that people actually use — which is the best feeling.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7 }}
          className="flex flex-nowrap items-center gap-2.5 sm:gap-3 mb-5"
        >
          <motion.a
            href="#projects"
            className="bw-btn-primary whitespace-nowrap text-xs sm:text-sm lg:text-base px-4 py-2.5 sm:px-6 sm:py-3"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>See my work</span>
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </motion.a>
          <motion.a
            href="#contact"
            className="bw-btn whitespace-nowrap text-xs sm:text-sm lg:text-base px-4 py-2.5 sm:px-6 sm:py-3"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>Let's talk</span>
            <span className="text-white/40">→</span>
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.7 }}
          className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1 mb-4 overflow-hidden"
        >
          {currentlyDoing.map((item) => (
            <span key={item.text} className="text-[11px] sm:text-sm text-white/30 font-display">
              {item.text}{' '}
              <span className="text-white/60">{item.value}</span>
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.7 }}
          className="flex items-center gap-3 sm:gap-4 mb-5"
        >
          {[
            { icon: <FiLinkedin size={14} />, href: 'https://www.linkedin.com/in/amit-rajwar-705754316', label: 'LinkedIn' },
            { icon: <FiMail size={14} />, href: 'mailto:amitxrajwar@gmail.com', label: 'Email' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs sm:text-sm text-white/40 hover:text-white transition-all duration-300 whitespace-nowrap"
            >
              {link.icon}
              {link.label}
            </a>
          ))}
          <div className="w-px h-4 bg-white/[0.08]" />
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs sm:text-sm text-white/40 hover:text-white transition-all duration-300 whitespace-nowrap"
          >
            @{username}
            <FiArrowUpRight size={10} />
          </a>
        </motion.div>

        <div className="flex items-center gap-2 pt-4">
          <SiGithub size={14} className="text-white/40 shrink-0" />
          <span className="text-xs sm:text-sm text-white/40 font-display">
            {totalContributions} contributions in the last year
          </span>
        </div>
          </div>
          <div className="hidden lg:flex items-center justify-center w-[420px] shrink-0">
            <Suspense fallback={
              <div className="w-[400px] h-[400px] rounded-full bg-white/[0.02] border border-white/[0.06] flex items-center justify-center">
                <span className="text-xs text-white/20 font-display">Loading...</span>
              </div>
            }>
              <Globe3D
                className="w-[400px] h-[400px]"
                config={{ radius: 2.0, autoRotateSpeed: 0.4, enableZoom: false }}
                markers={[{ lat: 23.55, lng: 87.32, src: `https://github.com/${username}.png`, label: 'Durgapur, India' }]}
              />
            </Suspense>
          </div>
        </div>
      </div>

      <div className="px-6 sm:px-8 pb-6 pt-5">
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex relative h-3 mb-1.5 ml-8 sm:ml-10">
            {monthLabels.map(({ month, index }, i) => {
              const nextIndex = i < monthLabels.length - 1 ? monthLabels[i + 1].index : weeks.length
              const span = nextIndex - index
              const widthPx = span * 14
              return (
                <div
                  key={`${month}-${index}`}
                  className="text-[10px] sm:text-[11px] text-white/30 shrink-0 font-display"
                  style={{ width: widthPx }}
                >
                  {month}
                </div>
              )
            })}
          </div>

          <div className="flex">
            <div className="flex flex-col gap-[3px] mr-2 shrink-0">
              {DAYS.map((day, i) => (
                <div key={i} className="text-[10px] sm:text-[11px] text-white/25 h-[11px] sm:h-[12px] flex items-center font-display">
                  {day}
                </div>
              ))}
            </div>

            <div className="flex gap-[3px]">
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {Array.from({ length: 7 }, (_, di) => {
                    const day = week.find(d => d.dayOfWeek === di)
                    if (!day) return <div key={di} className="w-[11px] sm:w-[12px] h-[11px] sm:h-[12px]" />
                    return (
                      <motion.div
                        key={di}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{
                          delay: 0.8 + wi * 0.01 + di * 0.003,
                          duration: 0.3,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="w-[11px] sm:w-[12px] h-[11px] sm:h-[12px] rounded-[2px] cursor-pointer transition-all duration-300 hover:ring-2 hover:ring-white/20 hover:scale-[1.6] hover:z-10"
                        style={{ background: LEVEL_COLORS[day.level] }}
                        onMouseEnter={(e) => {
                          const rect = e.target.getBoundingClientRect()
                          setTooltip({
                            text: `${day.count} contribution${day.count !== 1 ? 's' : ''} on ${day.date}`,
                            x: rect.left + rect.width / 2,
                            y: rect.top - 10,
                          })
                        }}
                        onMouseLeave={() => setTooltip(null)}
                      />
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 mt-3 sm:mt-4 justify-end">
          <span className="text-[10px] sm:text-[11px] text-white/25 mr-1 font-display">Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className="w-[11px] sm:w-[12px] h-[11px] sm:h-[12px] rounded-[2px]"
              style={{ background: LEVEL_COLORS[level] }}
            />
          ))}
          <span className="text-[10px] sm:text-[11px] text-white/25 ml-1 font-display">More</span>
        </div>
      </div>

      {tooltip && (
        <div
          className="fixed z-[100] px-3 py-1.5 rounded-lg glass-strong text-xs text-white pointer-events-none whitespace-nowrap font-display"
          style={{
            left: tooltip.x,
            top: tooltip.y,
            transform: 'translate(-50%, -100%)',
          }}
        >
          {tooltip.text}
        </div>
      )}

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </motion.div>
  )
}
