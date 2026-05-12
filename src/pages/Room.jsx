import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import PrimaryButton from '../components/Button/PrimaryButton'
import SecondaryButton from '../components/Button/SecondaryButton'
import { useRooms } from '../context/RoomsContext'
import { generateRoom } from '../utils/roomGenerator'

const pageVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.8 }
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.4 }
  }
}

const atmosphereGradients = {
  Fog: 'from-gray-900/90 via-gray-800/70 to-gray-900/90',
  Ocean: 'from-blue-950/90 via-blue-900/70 to-indigo-950/90',
  Moon: 'from-slate-900/90 via-slate-800/70 to-slate-900/90',
  Static: 'from-neutral-900/90 via-neutral-800/70 to-neutral-900/90',
  Dream: 'from-purple-950/90 via-violet-900/70 to-purple-950/90'
}

export default function Room() {
  const navigate = useNavigate()
  const location = useLocation()
  const { currentRoom, addRoom, setCurrentRoom } = useRooms()
  const [room, setRoom] = useState(null)
  const [showSaved, setShowSaved] = useState(false)
  const [showCopied, setShowCopied] = useState(false)
  const [floatingKeywords, setFloatingKeywords] = useState([])

  useEffect(() => {
    if (location.state?.room) {
      setRoom(location.state.room)
      setCurrentRoom(location.state.room)
    } else if (currentRoom) {
      setRoom(currentRoom)
    } else {
      navigate('/create')
    }
  }, [location.state, currentRoom, navigate, setCurrentRoom])

  useEffect(() => {
    if (room) {
      const keywords = room.emotionalKeywords.map((keyword, i) => ({
        text: keyword,
        x: 10 + Math.random() * 80,
        y: 10 + Math.random() * 80,
        duration: 10 + Math.random() * 10,
        delay: Math.random() * 5,
        size: 0.8 + Math.random() * 0.6
      }))
      setFloatingKeywords(keywords)
    }
  }, [room])

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center relative z-10">
        <div className="text-echo-mist">Loading...</div>
      </div>
    )
  }

  const handleSave = () => {
    addRoom(room)
    setShowSaved(true)
    setTimeout(() => setShowSaved(false), 2000)
  }

  const handleRegenerate = () => {
    const newRoom = generateRoom(
      room.originalEmotion,
      Math.floor(Math.random() * 5) + 1,
      ['Fog', 'Ocean', 'Moon', 'Static', 'Dream'][Math.floor(Math.random() * 5)],
      ['Comfort', 'Reflection', 'Escape'][Math.floor(Math.random() * 3)]
    )
    setRoom(newRoom)
    setCurrentRoom(newRoom)
  }

  const handleShare = () => {
    const shareText = `"${room.originalEmotion}" → ${room.roomTitle}\n\n${room.poeticParagraph}\n\n— Created with EchoRoom`
    navigator.clipboard.writeText(shareText)
    setShowCopied(true)
    setTimeout(() => setShowCopied(false), 2000)
  }

  const handleBack = () => {
    navigate('/create')
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={`min-h-screen relative z-10 bg-gradient-to-br ${atmosphereGradients[room.atmosphereType]}`}
    >
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px] animate-breathe"
          style={{ backgroundColor: room.moodColor }}
        />

        {floatingKeywords.map((kw, i) => (
          <motion.div
            key={i}
            className="absolute font-display text-echo-cream/20 pointer-events-none"
            style={{
              left: `${kw.x}%`,
              top: `${kw.y}%`,
              fontSize: `${kw.size * 2}rem`,
              animation: `float ${kw.duration}s ease-in-out infinite`,
              animationDelay: `${kw.delay}s`
            }}
          >
            {kw.text}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl w-full text-center"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest text-echo-mist mb-6"
          >
            {room.atmosphereType} · {room.experience}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-display text-4xl md:text-6xl lg:text-7xl text-echo-cream mb-8 leading-tight"
          >
            {room.roomTitle}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="font-body text-lg md:text-xl text-echo-mist/90 leading-relaxed mb-10 max-w-xl mx-auto"
          >
            {room.poeticParagraph}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mb-12"
          >
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {room.emotionalKeywords.map((keyword, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 1 + i * 0.1 }}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-echo-cream/80 backdrop-blur-sm"
                >
                  {keyword}
                </motion.span>
              ))}
            </div>

            <div className="glass rounded-2xl p-6 max-w-md mx-auto">
              <p className="font-display text-lg text-echo-cream/90 italic mb-4">
                "{room.comfortMessage}"
              </p>
              <div className="flex items-center justify-center gap-2 text-echo-mist/60">
                <AmbientIcon type={room.atmosphereType} />
                <span className="text-xs">{room.ambientSoundLabel}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
          >
            <PrimaryButton onClick={handleSave}>
              {showSaved ? '✓ Saved' : 'Save Room'}
            </PrimaryButton>
            <SecondaryButton onClick={handleRegenerate}>
              Regenerate
            </SecondaryButton>
            <SecondaryButton onClick={handleShare}>
              {showCopied ? '✓ Copied' : 'Share'}
            </SecondaryButton>
            <SecondaryButton onClick={handleBack}>
              Back to Create
            </SecondaryButton>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}

function AmbientIcon({ type }) {
  const icons = {
    Fog: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 10h18M3 14h18" />
      </svg>
    ),
    Ocean: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 12c1.5-1.5 3-2 4.5-2s3 .5 4.5 2c1.5 1.5 3 2 4.5 2s3-.5 4.5-2" />
      </svg>
    ),
    Moon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    ),
    Static: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    Dream: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="2" />
        <path d="M12 2v4M12 18v4" />
      </svg>
    )
  }

  return icons[type] || icons.Fog
}
