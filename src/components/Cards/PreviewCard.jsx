import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function PreviewCard({ room, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8 }}
      className="group"
    >
      <Link to="/create" className="block">
        <div className="glass rounded-2xl p-6 transition-all duration-300 group-hover:border-echo-mist/30">
          <div
            className="h-32 rounded-xl mb-4 transition-all duration-500 group-hover:scale-[1.02]"
            style={{
              background: `linear-gradient(135deg, ${room.moodColor}dd, ${room.moodColor}88)`
            }}
          >
            <div className="w-full h-full rounded-xl flex items-center justify-center">
              <AtmosphereIcon type={room.atmosphereType} />
            </div>
          </div>

          <h3 className="font-display text-xl mb-2 text-echo-cream group-hover:text-white transition-colors">
            {room.roomTitle}
          </h3>

          <p className="font-body text-xs text-echo-mist mb-3 line-clamp-2">
            "{room.originalEmotion}"
          </p>

          <div className="flex flex-wrap gap-2">
            {room.emotionalKeywords.slice(0, 3).map((keyword, i) => (
              <span
                key={i}
                className="text-[10px] px-2 py-1 rounded-full bg-echo-fog/50 text-echo-mist"
              >
                {keyword}
              </span>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-echo-fog/50 flex items-center justify-between">
            <span className="text-[10px] text-echo-mist uppercase tracking-widest">
              {room.atmosphereType}
            </span>
            <span className="text-[10px] text-echo-mist">
              {room.experience}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

function AtmosphereIcon({ type }) {
  const icons = {
    Fog: (
      <svg className="w-12 h-12 text-echo-cream/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M3 10h18M3 14h18M6 6h.01M6 18h.01M10.5 8.5h.01M10.5 15.5h.01M14 6h.01M14 18h.01M18 8.5h.01M18 15.5h.01" />
      </svg>
    ),
    Ocean: (
      <svg className="w-12 h-12 text-echo-cream/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M2 12c1.5-1.5 3-2 4.5-2s3 .5 4.5 2c1.5 1.5 3 2 4.5 2s3-.5 4.5-2M2 18c1.5-1.5 3-2 4.5-2s3 .5 4.5 2c1.5 1.5 3 2 4.5 2s3-.5 4.5-2" />
      </svg>
    ),
    Moon: (
      <svg className="w-12 h-12 text-echo-cream/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    ),
    Static: (
      <svg className="w-12 h-12 text-echo-cream/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M4 4l4 4M8 8l8 8M16 16l4 4M20 4l-4 4M12 8l-8 8M12 16l8 8" />
      </svg>
    ),
    Dream: (
      <svg className="w-12 h-12 text-echo-cream/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    )
  }

  return icons[type] || icons.Fog
}
