import { motion } from 'framer-motion'

export default function IntensitySlider({ value, onChange, className = '' }) {
  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <label className="font-body text-xs text-echo-mist uppercase tracking-widest">
          Mood Intensity
        </label>
        <span className="font-display text-xl text-echo-cream">{value}</span>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full h-0.5 bg-echo-fog rounded-full" />
        </div>

        <input
          type="range"
          min="1"
          max="5"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="relative w-full h-2 appearance-none bg-transparent cursor-pointer z-10
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:w-6
            [&::-webkit-slider-thumb]:h-6
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:bg-echo-cream
            [&::-webkit-slider-thumb]:cursor-pointer
            [&::-webkit-slider-thumb]:shadow-lg
            [&::-webkit-slider-thumb]:shadow-black/50
            [&::-webkit-slider-thumb]:transition-transform
            [&::-webkit-slider-thumb]:duration-200
            [&::-webkit-slider-thumb]:hover:scale-110
            [&::-moz-range-thumb]:w-6
            [&::-moz-range-thumb]:h-6
            [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:bg-echo-cream
            [&::-moz-range-thumb]:border-0
            [&::-moz-range-thumb]:cursor-pointer
            [&::-moz-range-thumb]:shadow-lg
          "
        />

        <div className="absolute inset-0 flex items-center pointer-events-none">
          <div
            className="h-0.5 bg-gradient-to-r from-echo-fog to-echo-cream rounded-full transition-all duration-150"
            style={{ width: `${((value - 1) / 4) * 100}%` }}
          />
        </div>
      </div>

      <div className="flex justify-between text-[10px] text-echo-mist/60">
        <span>Subtle</span>
        <span>Overwhelming</span>
      </div>
    </div>
  )
}
