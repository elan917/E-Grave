import { motion } from 'framer-motion'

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

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
}

export default function About() {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen relative z-10 pt-28 pb-16 px-6"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-echo-cream mb-4">
            Why EchoRoom exists
          </h1>
          <p className="font-body text-echo-mist text-base md:text-lg max-w-xl mx-auto">
            A project about feeling, reflection, and the quiet spaces between words
          </p>
        </motion.div>

        <motion.div
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          initial="hidden"
          animate="visible"
          className="space-y-16"
        >
          <Section
            number="01"
            title="The Problem"
            content="Modern life moves fast, and emotions often arrive before we have words for them. Young people today carry feelings they cannot clearly express—not because they lack the capacity, but because our world doesn't always create space for emotional complexity. We rush to diagnose, categorize, or simply push through. But what if technology could slow down with us?"
          />

          <Section
            number="02"
            title="The Idea"
            content="AI is often asked to answer questions, solve problems, optimize tasks. But what if AI could also hold space for feelings without trying to fix them? EchoRoom doesn't analyze your emotions—it transforms them into visual poetry, ambient soundscapes, and quiet digital rooms. The goal isn't to tell you what you feel, but to help you sit with it, see it differently, and perhaps find comfort in its reflection."
          />

          <Section
            number="03"
            title="The Design"
            content="EchoRoom transforms emotion into three layers: visual space through atmosphere selection, poetic language through AI-generated text, and interactive experience through exploration. The aesthetic—quiet, foggy, glass-like—deliberately avoids the bright, energetic patterns of typical apps. It should feel like stepping into a museum of your own feelings."
          />

          <Section
            number="04"
            title="My Role"
            content="This project emerged from a deep interest in the intersection of technology and human emotion. I handled the product concept, user experience design, AI interaction design, and all visual direction. Every choice—from the color palette to the animation timing—reflects a commitment to creating something that feels genuinely thoughtful and emotionally resonant."
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 pt-12 border-t border-echo-fog/30 text-center"
        >
          <p className="font-display text-2xl md:text-3xl text-echo-cream/70 tracking-wide">
            Be Yourself, Be Emotional
          </p>
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-20 pt-12 text-center"
        >
          <div className="mb-6">
            <svg className="w-12 h-12 mx-auto text-echo-fog" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" opacity="0.3" />
              <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="1" opacity="0.2" />
              <circle cx="50" cy="50" r="10" fill="currentColor" opacity="0.3" />
            </svg>
          </div>

          <p className="font-display text-lg text-echo-cream/60 mb-2">
            EchoRoom
          </p>
          <p className="font-body text-xs text-echo-mist/40 mb-4">
            An experiment in emotional technology
          </p>
          <a
            href="mailto:elan_shen@foxmail.com"
            className="inline-block font-body text-xs text-echo-mist/30 hover:text-echo-mist/60 transition-colors duration-300"
          >
            elan_shen@foxmail.com
          </a>
        </motion.footer>
      </div>
    </motion.div>
  )
}

function Section({ number, title, content }) {
  return (
    <motion.div
      variants={sectionVariants}
      className="relative pl-12 md:pl-16"
    >
      <span className="absolute left-0 top-0 font-display text-5xl text-echo-fog/40">
        {number}
      </span>

      <h2 className="font-display text-2xl md:text-3xl text-echo-cream mb-4">
        {title}
      </h2>

      <p className="font-body text-sm md:text-base text-echo-mist leading-relaxed">
        {content}
      </p>
    </motion.div>
  )
}
