import { motion } from 'framer-motion'

export default function Cemetery() {
  return (
    <div className="min-h-screen bg-[#050505] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#060606] to-[#050505]" />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="text-center"
        >
          <h1 className="font-serif text-3xl sm:text-4xl text-[#888888] tracking-[0.1em] mb-8">
            Cemetery
          </h1>
          <p className="font-mono text-xs text-[#555555] tracking-[0.15em] leading-relaxed max-w-md">
            Coming soon. The cemetery awaits its first visitor.
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}
