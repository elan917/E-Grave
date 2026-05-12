import { motion } from 'framer-motion'

const experiences = ['Comfort', 'Reflection', 'Escape']

const experienceDescriptions = {
  Comfort: 'A space that holds and soothes',
  Reflection: 'A space for inner observation',
  Escape: 'A space to dissolve into'
}

export default function ExperienceSelector({ value, onChange, className = '' }) {
  return (
    <div className={`space-y-3 ${className}`}>
      <label className="font-body text-xs text-echo-mist uppercase tracking-widest block">
        Experience
      </label>

      <div className="grid grid-cols-3 gap-3">
        {experiences.map((experience) => {
          const isSelected = value === experience
          return (
            <motion.button
              key={experience}
              type="button"
              onClick={() => onChange(experience)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`
                relative p-4 rounded-xl text-center
                transition-all duration-300
                ${isSelected
                  ? 'bg-echo-cream text-echo-black border border-echo-cream'
                  : 'bg-echo-dark/50 border border-echo-fog text-echo-mist hover:border-echo-mist'
                }
              `}
            >
              <span className="block font-body text-xs uppercase tracking-wider">
                {experience}
              </span>
              <span className={`
                block text-[9px] mt-1
                ${isSelected ? 'text-echo-black/60' : 'text-echo-mist/60'}
              `}>
                {experienceDescriptions[experience]}
              </span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
