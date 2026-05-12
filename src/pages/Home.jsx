import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import PrimaryButton from '../components/Button/PrimaryButton'
import PreviewCard from '../components/Cards/PreviewCard'
import TextInput from '../components/Inputs/TextInput'
import { exampleRooms } from '../utils/roomGenerator'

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

export default function Home() {
  const navigate = useNavigate()
  const [emotion, setEmotion] = useState('')

  const handleGenerate = () => {
    if (emotion.trim()) {
      navigate('/create', { state: { emotion: emotion.trim() } })
    }
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen flex flex-col relative z-10"
    >
      <section className="flex-1 flex flex-col items-center justify-center px-6 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.h1
            className="font-display text-5xl md:text-7xl lg:text-8xl text-echo-cream mb-6 leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            How are you feeling tonight?
          </motion.h1>

          <motion.p
            className="font-body text-echo-mist text-lg md:text-xl mb-12 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Turn a sentence into a quiet digital room.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-lg mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="w-full sm:w-auto flex-1">
              <TextInput
                value={emotion}
                onChange={(e) => setEmotion(e.target.value)}
                placeholder="I'm feeling..."
                onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
                className="w-full"
              />
            </div>
            <PrimaryButton onClick={handleGenerate}>
              Generate My Room
            </PrimaryButton>
          </motion.div>
        </motion.div>

        <motion.div
          className="w-full max-w-5xl px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <div className="text-center mb-8">
            <span className="font-body text-xs text-echo-mist uppercase tracking-widest">
              Example Rooms
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {exampleRooms.map((room, index) => (
              <PreviewCard key={room.id} room={room} index={index} />
            ))}
          </div>
        </motion.div>
      </section>

      <motion.footer
        className="py-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <p className="font-body text-xs text-echo-mist/50">
          An emotional space generator
        </p>
      </motion.footer>
    </motion.div>
  )
}
