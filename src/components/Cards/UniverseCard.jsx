import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function UniverseCard({ room, onClick, index }) {
  const formattedDate = new Date(room.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  })

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.03, y: -5 }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="glass rounded-2xl p-5 h-full transition-all duration-300 group-hover:border-echo-mist/40 group-hover:shadow-lg group-hover:shadow-black/20">
        <div
          className="h-40 rounded-xl mb-4 transition-all duration-500 group-hover:scale-[1.02] relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${room.moodColor}ee, ${room.moodColor}66)`
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <AtmosphereIcon type={room.atmosphereType} />
          </div>
          <div className="absolute top-3 right-3">
            <span className="text-[10px] px-2 py-1 rounded-full bg-black/30 backdrop-blur-sm text-echo-cream/80">
              {room.atmosphereType}
            </span>
          </div>
        </div>

        <h3 className="font-display text-lg mb-2 text-echo-cream group-hover:text-white transition-colors">
          {room.roomTitle}
        </h3>

        <p className="font-body text-xs text-echo-mist mb-3 italic line-clamp-2">
          {room.poeticParagraph}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {room.emotionalKeywords.slice(0, 3).map((keyword, i) => (
            <span
              key={i}
              className="text-[9px] px-2 py-0.5 rounded-full bg-echo-fog/40 text-echo-mist/80"
            >
              {keyword}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-echo-fog/30">
          <span className="text-[10px] text-echo-mist/60">
            {formattedDate}
          </span>
          <span className="text-[10px] text-echo-mist/60 flex items-center gap-1">
            <IntensityDots level={room.intensity} />
          </span>
        </div>
      </div>
    </motion.div>
  )
}

function IntensityDots({ level }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={`w-1.5 h-1.5 rounded-full transition-colors ${
            i <= level ? 'bg-echo-cream/60' : 'bg-echo-fog/40'
          }`}
        />
      ))}
    </div>
  )
}

function AtmosphereIcon({ type }) {
  const icons = {
    Fog: (
      <svg className="w-16 h-16 text-echo-cream/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
        <path d="M3 10h18M3 14h18" />
      </svg>
    ),
    Ocean: (
      <svg className="w-16 h-16 text-echo-cream/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
        <path d="M2 12c1.5-1.5 3-2 4.5-2s3 .5 4.5 2c1.5 1.5 3 2 4.5 2s3-.5 4.5-2" />
      </svg>
    ),
    Moon: (
      <svg className="w-16 h-16 text-echo-cream/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    ),
    Static: (
      <svg className="w-16 h-16 text-echo-cream/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
        <path d="M4 4l4 4M8 8l8 8M16 16l4 4M20 4l-4 4" />
      </svg>
    ),
    Dream: (
      <svg className="w-16 h-16 text-echo-cream/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4" />
      </svg>
    )
  }

  return icons[type] || icons.Fog
}
