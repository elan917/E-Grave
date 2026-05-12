import { useEffect, useState } from 'react'

export default function Background() {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    const count = window.innerWidth < 768 ? 30 : 60
    const newParticles = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.3 + 0.1
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0 bg-gradient-to-b from-echo-black via-echo-dark to-echo-black" />

      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-echo-fog rounded-full blur-[120px] animate-breathe" />
        <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-echo-mist rounded-full blur-[100px] animate-breathe" style={{ animationDelay: '2s' }} />
      </div>

      <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-echo-cream"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`
          }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-echo-black via-transparent to-transparent" />
    </div>
  )
}
