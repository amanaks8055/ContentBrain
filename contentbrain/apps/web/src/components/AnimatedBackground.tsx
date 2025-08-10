import { motion } from 'framer-motion'

export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute -inset-1 opacity-40"
        initial={{ backgroundPositionX: 0 }}
        animate={{ backgroundPositionX: 800 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(0,246,255,0.15), transparent 40%), repeating-linear-gradient(90deg, rgba(157,78,221,0.08) 0px, rgba(157,78,221,0.08) 2px, transparent 2px, transparent 20px)',
          backgroundSize: '1200px 1200px, 40px 40px',
        }}
      />
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0.3 }}
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
        style={{
          background:
            'radial-gradient(600px 200px at 20% 30%, rgba(0,246,255,0.18), transparent), radial-gradient(600px 200px at 80% 70%, rgba(157,78,221,0.18), transparent)'
        }}
      />
    </div>
  )
}