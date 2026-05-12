import { motion } from 'framer-motion'

export default function SecondaryButton({ children, onClick, disabled, type = 'button', className = '' }) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`
        relative px-8 py-4 font-body text-sm tracking-wider
        bg-transparent text-echo-cream
        border border-echo-fog rounded-full
        overflow-hidden
        transition-all duration-300
        hover:border-echo-mist
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}
