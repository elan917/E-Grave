import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import SecondaryButton from '../components/Button/SecondaryButton'
import UniverseCard from '../components/Cards/UniverseCard'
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

export default function Universe() {
  const navigate = useNavigate()
  const { rooms, setCurrentRoom, removeRoom } = useRooms()
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleRoomClick = (room) => {
    setSelectedRoom(room)
  }

  const handleViewRoom = () => {
    if (selectedRoom) {
      setCurrentRoom(selectedRoom)
      navigate('/room', { state: { room: selectedRoom } })
    }
  }

  const handleDeleteRoom = () => {
    if (selectedRoom) {
      removeRoom(selectedRoom.id)
      setSelectedRoom(null)
      setShowDeleteConfirm(false)
    }
  }

  const handleCloseDetail = () => {
    setSelectedRoom(null)
    setShowDeleteConfirm(false)
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen relative z-10 pt-28 pb-16 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-echo-cream mb-4">
            Emotional Universe
          </h1>
          <p className="font-body text-echo-mist text-sm md:text-base max-w-md mx-auto">
            {rooms.length > 0
              ? `${rooms.length} room${rooms.length > 1 ? 's' : ''} in your personal universe`
              : 'Your collection of emotional spaces awaits'
            }
          </p>
        </motion.div>

        {rooms.length === 0 ? (
          <EmptyState />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {rooms.map((room, index) => (
              <UniverseCard
                key={room.id}
                room={room}
                index={index}
                onClick={() => handleRoomClick(room)}
              />
            ))}
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {selectedRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
            onClick={handleCloseDetail}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="glass-strong rounded-3xl p-8 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="h-32 rounded-xl mb-6"
                style={{
                  background: `linear-gradient(135deg, ${selectedRoom.moodColor}ee, ${selectedRoom.moodColor}66)`
                }}
              />

              <h3 className="font-display text-2xl text-echo-cream mb-2">
                {selectedRoom.roomTitle}
              </h3>

              <p className="font-body text-sm text-echo-mist mb-2 italic">
                "{selectedRoom.originalEmotion}"
              </p>

              <p className="font-body text-xs text-echo-mist/70 mb-6 line-clamp-3">
                {selectedRoom.poeticParagraph}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedRoom.emotionalKeywords.map((keyword, i) => (
                  <span
                    key={i}
                    className="text-[10px] px-2 py-1 rounded-full bg-echo-fog/50 text-echo-mist"
                  >
                    {keyword}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-3">
                <SecondaryButton onClick={handleViewRoom} className="w-full">
                  Enter Room
                </SecondaryButton>

                {!showDeleteConfirm ? (
                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="text-xs text-echo-mist/50 hover:text-red-400/70 transition-colors py-2"
                  >
                    Delete this room
                  </button>
                ) : (
                  <div className="flex items-center justify-center gap-4 py-2">
                    <span className="text-xs text-red-400/70">Are you sure?</span>
                    <button
                      onClick={handleDeleteRoom}
                      className="text-xs text-red-400 hover:text-red-300 transition-colors"
                    >
                      Yes, delete
                    </button>
                    <button
                      onClick={() => setShowDeleteConfirm(false)}
                      className="text-xs text-echo-mist/50 hover:text-echo-mist transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function EmptyState() {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="text-center py-20"
    >
      <div className="mb-8">
        <svg className="w-24 h-24 mx-auto text-echo-fog" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="1" opacity="0.2" />
          <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="1" opacity="0.1" />
          <path d="M30 50 Q50 30 70 50 Q50 70 30 50" stroke="currentColor" strokeWidth="0.5" opacity="0.2" fill="none" />
        </svg>
      </div>

      <h3 className="font-display text-2xl text-echo-cream/60 mb-3">
        Your Universe Awaits
      </h3>

      <p className="font-body text-sm text-echo-mist/60 mb-8 max-w-sm mx-auto">
        When you create and save emotional rooms, they will appear here as part of your personal universe.
      </p>

      <SecondaryButton onClick={() => navigate('/create')}>
        Create Your First Room
      </SecondaryButton>
    </motion.div>
  )
}
