import { motion } from 'framer-motion'

const atmospheres = ['Fog', 'Ocean', 'Moon', 'Static', 'Dream']

export default function AtmosphereSelector({ value, onChange, className = '' }) {
  return (
    <div className={`space-y-3 ${className}`}>
      <label className="font-body text-xs text-echo-mist uppercase tracking-widest block">
        Atmosphere
      </label>

      <div className="grid grid-cols-5 gap-2">
        {atmospheres.map((atmosphere) => {
          const isSelected = value === atmosphere
          return (
            <motion.button
              key={atmosphere}
              type="button"
              onClick={() => onChange(atmosphere)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`
                relative p-3 rounded-xl
                font-body text-[10px] uppercase tracking-wider
                transition-all duration-300
                ${isSelected
                  ? 'bg-echo-cream text-echo-black border border-echo-cream'
                  : 'bg-echo-dark/50 border border-echo-fog text-echo-mist hover:border-echo-mist'
                }
              `}
            >
              <AtmosphereIcon type={atmosphere} isSelected={isSelected} />
              <span className="block mt-2">{atmosphere}</span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

function AtmosphereIcon({ type, isSelected }) {
  const color = isSelected ? 'currentColor' : 'currentColor'

  const icons = {
    Fog: (
      <svg className="w-6 h-6 mx-auto" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
        <path d="M3 10h18M3 14h18" />
      </svg>
    ),
    Ocean: (
      <svg className="w-6 h-6 mx-auto" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
        <path d="M2 12c1.5-1.5 3-2 4.5-2s3 .5 4.5 2c1.5 1.5 3 2 4.5 2s3-.5 4.5-2" />
      </svg>
    ),
    Moon: (
      <svg className="w-6 h-6 mx-auto" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    ),
    Static: (
      <svg className="w-6 h-6 mx-auto" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
        <path d="M4 4l4 4M8 8l8 8M16 16l4 4M20 4l-4 4" />
      </svg>
    ),
    Dream: (
      <svg className="w-6 h-6 mx-auto" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4" />
      </svg>
    )
  }

  return icons[type]
}
