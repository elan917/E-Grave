import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import PrimaryButton from '../components/Button/PrimaryButton'
import SecondaryButton from '../components/Button/SecondaryButton'
import TextInput from '../components/Inputs/TextInput'
import IntensitySlider from '../components/Inputs/IntensitySlider'
import AtmosphereSelector from '../components/Inputs/AtmosphereSelector'
import ExperienceSelector from '../components/Inputs/ExperienceSelector'
import { generateRoom } from '../utils/roomGenerator'
import { useRooms } from '../context/RoomsContext'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.4, ease: 'easeIn' }
  }
}

export default function Create() {
  const location = useLocation()
  const navigate = useNavigate()
  const { setCurrentRoom } = useRooms()

  const [emotion, setEmotion] = useState('')
  const [intensity, setIntensity] = useState(3)
  const [atmosphere, setAtmosphere] = useState('Fog')
  const [experience, setExperience] = useState('Comfort')
  const [isGenerating, setIsGenerating] = useState(false)

  useEffect(() => {
    if (location.state?.emotion) {
      setEmotion(location.state.emotion)
    }
  }, [location.state])

  const handleGenerate = () => {
    if (!emotion.trim()) return

    setIsGenerating(true)

    setTimeout(() => {
      const room = generateRoom(emotion, intensity, atmosphere, experience)
      setCurrentRoom(room)
      navigate('/room')
    }, 1500)
  }

  const handleClear = () => {
    setEmotion('')
    setIntensity(3)
    setAtmosphere('Fog')
    setExperience('Comfort')
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen relative z-10 pt-28 pb-16 px-6"
    >
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-4xl md:text-5xl text-echo-cream mb-4">
            Create Your Room
          </h1>
          <p className="font-body text-echo-mist text-sm">
            Customize the atmosphere of your emotional space
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-strong rounded-3xl p-8 md:p-10 space-y-8"
        >
          <div className="space-y-2">
            <label className="font-body text-xs text-echo-mist uppercase tracking-widest">
              Emotion Sentence
            </label>
            <TextInput
              value={emotion}
              onChange={(e) => setEmotion(e.target.value)}
              placeholder="How are you feeling right now?"
            />
          </div>

          <IntensitySlider
            value={intensity}
            onChange={setIntensity}
          />

          <AtmosphereSelector
            value={atmosphere}
            onChange={setAtmosphere}
          />

          <ExperienceSelector
            value={experience}
            onChange={setExperience}
          />

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <div className="flex-1">
              <SecondaryButton onClick={handleClear} className="w-full">
                Reset
              </SecondaryButton>
            </div>
            <div className="flex-1">
              <PrimaryButton
                onClick={handleGenerate}
                disabled={!emotion.trim() || isGenerating}
                className="w-full"
              >
                {isGenerating ? (
                  <span className="flex items-center justify-center gap-2">
                    <LoadingSpinner />
                    Generating...
                  </span>
                ) : (
                  'Generate Room'
                )}
              </PrimaryButton>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <p className="font-body text-xs text-echo-mist/50">
            Your room is generated instantly and saved locally
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}

function LoadingSpinner() {
  return (
    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  )
}
