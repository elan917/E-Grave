import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

export default function EGraveLanding() {
  const navigate = useNavigate()
  const canvasRef = useRef(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const createParticle = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 1.5 + 0.5,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.2,
      opacity: Math.random() * 0.4 + 0.1,
      life: Math.random() * 500 + 200
    })

    for (let i = 0; i < 60; i++) {
      particles.push(createParticle())
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p, i) => {
        p.x += p.speedX
        p.y += p.speedY
        p.life--

        if (p.life <= 0 || p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height) {
          particles[i] = createParticle()
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(180, 180, 180, ${p.opacity})`
        ctx.fill()
      })

      animationId = requestAnimationFrame(animate)
    }

    resize()
    animate()

    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const handleEnter = () => {
    navigate('/cemetery')
  }

  return (
    <div className={`min-h-screen relative bg-[#050505] overflow-hidden transition-opacity duration-[3000ms] ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ opacity: 0.6 }} />

      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#060606] to-[#050505]" />

        <div className="absolute top-1/4 left-1/6 w-[200px] h-[120px] opacity-[0.03] blur-[40px]">
          <svg viewBox="0 0 200 120" className="w-full h-full">
            <rect x="70" y="20" width="60" height="80" fill="none" stroke="#666" strokeWidth="1" />
            <rect x="75" y="0" width="50" height="25" fill="none" stroke="#666" strokeWidth="1" />
            <line x1="100" y1="5" x2="100" y2="20" stroke="#666" strokeWidth="1" />
          </svg>
        </div>
        <div className="absolute top-1/3 right-1/5 w-[150px] h-[90px] opacity-[0.025] blur-[35px]">
          <svg viewBox="0 0 150 90" className="w-full h-full">
            <rect x="50" y="15" width="50" height="65" fill="none" stroke="#555" strokeWidth="1" />
            <rect x="55" y="0" width="40" height="20" fill="none" stroke="#555" strokeWidth="1" />
          </svg>
        </div>
        <div className="absolute bottom-1/3 left-1/4 w-[180px] h-[100px] opacity-[0.025] blur-[40px]">
          <svg viewBox="0 0 180 100" className="w-full h-full">
            <rect x="60" y="18" width="55" height="70" fill="none" stroke="#555" strokeWidth="1" />
            <path d="M 60 18 Q 87.5 0 115 18" fill="none" stroke="#555" strokeWidth="1" />
          </svg>
        </div>
        <div className="absolute top-1/2 right-1/3 w-[120px] h-[80px] opacity-[0.02] blur-[30px]">
          <svg viewBox="0 0 120 80" className="w-full h-full">
            <rect x="40" y="12" width="40" height="55" fill="none" stroke="#444" strokeWidth="1" />
            <rect x="45" y="0" width="30" height="18" fill="none" stroke="#444" strokeWidth="1" />
          </svg>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505] opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-transparent opacity-40" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.5, delay: 0.5, ease: 'easeOut' }}
          className="text-center"
        >
          <div className="relative">
            <GlitchText text="E-Grave" />

            <div className="absolute inset-0 opacity-[0.03]">
              <div className="absolute -top-1 left-1 w-full h-px bg-white animate-scan" />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2, delay: 1.5, ease: 'easeOut' }}
            className="mt-16 mb-20 space-y-1"
          >
            <p className="font-serif text-[#d9d9d9] text-lg sm:text-xl md:text-2xl tracking-wide leading-relaxed">
              Everything dies twice.
            </p>
            <p className="font-serif text-[#888888] text-base sm:text-lg md:text-xl tracking-wide leading-relaxed">
              Once in reality.
            </p>
            <p className="font-serif text-[#666666] text-sm sm:text-base md:text-lg tracking-wide leading-relaxed italic">
              And once when its last trace disappears.
            </p>
          </motion.div>

          <motion.button
            onClick={handleEnter}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 2.5, ease: 'easeOut' }}
            whileHover={{
              boxShadow: '0 0 20px rgba(156, 163, 175, 0.15), 0 0 40px rgba(156, 163, 175, 0.08)',
              borderColor: '#777777'
            }}
            whileTap={{ scale: 0.98 }}
            className="group relative px-10 py-4 border border-[#444444] bg-transparent
              font-mono text-[11px] sm:text-xs tracking-[0.25em] text-[#999999]
              transition-all duration-500 cursor-pointer"
          >
            <span className="relative z-10">Enter Cemetery</span>
            <motion.div
              className="absolute inset-0 bg-white opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500"
            />
          </motion.button>
        </motion.div>
      </div>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 3, ease: 'easeOut' }}
        className="absolute bottom-8 left-0 right-0 text-center px-6"
      >
        <p className="font-mono text-[10px] text-[#444444] tracking-[0.15em] leading-relaxed">
          A digital burial space for things that can no longer return.
        </p>
      </motion.footer>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(5,5,5,0.4)_100%)]" />
      </div>

      <div className="crt-overlay absolute inset-0 pointer-events-none opacity-[0.015]" />
    </div>
  )
}

function GlitchText({ text }) {
  const [glitching, setGlitching] = useState(false)

  useEffect(() => {
    const triggerGlitch = () => {
      setGlitching(true)
      setTimeout(() => setGlitching(false), 150 + Math.random() * 100)
    }

    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        triggerGlitch()
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative inline-block">
      <motion.h1
        animate={glitching ? {
          x: [0, -2, 3, -1, 0],
          textShadow: [
            '2px 0 #666, -2px 0 #888',
            '-3px 0 #555, 3px 0 #777',
            '1px 0 #777, -1px 0 #555',
            '0 0 transparent'
          ]
        } : {
          x: 0,
          textShadow: '0 0 transparent'
        }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#d9d9d9] tracking-[0.15em] font-light relative z-10"
      >
        {text}
      </motion.h1>

      {glitching && (
        <>
          <div
            className="absolute inset-0 font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.15em] font-light"
            style={{
              color: '#ff0000',
              mixBlendMode: 'screen',
              animation: 'glitch-1 0.2s infinite linear alternate-reverse'
            }}
          >
            {text}
          </div>
          <div
            className="absolute inset-0 font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.15em] font-light"
            style={{
              color: '#00ffff',
              mixBlendMode: 'screen',
              animation: 'glitch-2 0.3s infinite linear alternate'
            }}
          >
            {text}
          </div>
        </>
      )}
    </div>
  )
}
