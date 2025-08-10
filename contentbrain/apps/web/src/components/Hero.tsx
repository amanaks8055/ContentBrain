import { motion } from 'framer-motion'
import AnimatedBackground from './AnimatedBackground'

export default function Hero() {
  const scrollToPricing = () => {
    const el = document.getElementById('pricing')
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-[95vh] flex items-center justify-center text-center overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="font-orbitron text-4xl sm:text-6xl font-extrabold text-baseWhite neon-text"
        >
          From idea to viral post — in seconds.
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-6 text-lg sm:text-xl text-white/80"
        >
          AI that writes your scripts, finds the trends, makes the videos, and posts them for you.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-10"
        >
          <button onClick={scrollToPricing} className="px-8 py-4 rounded-full bg-electric text-baseBlack font-semibold shadow-neon neon-hover transition-all">
            Start for Free
          </button>
        </motion.div>
      </div>
    </section>
  )
}