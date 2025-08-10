import { motion } from 'framer-motion'
import { ReactNode } from 'react'

function Card({ title, desc, icon }: { title: string; desc: string; icon: ReactNode }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(0,246,255,0.6), 0 0 40px rgba(157,78,221,0.4)' }}
      className="p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur glow-border transition"
    >
      <div className="text-electric text-3xl mb-4">{icon}</div>
      <h3 className="font-orbitron text-xl">{title}</h3>
      <p className="text-white/70 mt-2">{desc}</p>
    </motion.div>
  )
}

export default function Features() {
  return (
    <section id="features" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-orbitron text-3xl text-center mb-10">Power features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card title="AI Scriptwriter" desc="GPT-5 creates hooks, captions, hashtags." icon={<span>🧠</span>} />
          <Card title="Visual Engine" desc="Stock clips on Free, AI animations on higher plans." icon={<span>🎬</span>} />
          <Card title="Automation Hub" desc="Auto-post to Instagram (Pro & Max)." icon={<span>🤖</span>} />
          <Card title="Trend Hunter" desc="Finds trending topics & hashtags." icon={<span>📈</span>} />
        </div>
      </div>
    </section>
  )
}