import { motion } from 'framer-motion'

export default function TextInput({ value, onChange, placeholder, className = '', ...props }) {
  return (
    <motion.input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      whileFocus={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className={`
        w-full px-6 py-4
        bg-echo-dark/50
        border border-echo-fog
        rounded-full
        font-body text-sm
        text-echo-cream
        placeholder:text-echo-mist/50
        focus:outline-none focus:border-echo-mist
        transition-all duration-300
        ${className}
      `}
      {...props}
    />
  )
}
