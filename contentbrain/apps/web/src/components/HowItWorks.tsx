import { motion } from 'framer-motion'

const steps = [
  { title: 'Choose Plan', icon: '🪙', desc: 'Pick the plan that fits your growth.' },
  { title: 'Submit Topic', icon: '📝', desc: 'Tell us your idea, audience, and tone.' },
  { title: 'Get Video / Auto-post', icon: '🚀', desc: 'We generate and post for you.' },
]

export default function HowItWorks() {
  return (
    <section id="how" className="py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="font-orbitron text-3xl text-center mb-10">How it works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.div key={s.title} initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-xl border border-white/10 bg-white/5 text-center">
              <div className="text-4xl mb-3">{s.icon}</div>
              <h3 className="font-orbitron text-xl">{s.title}</h3>
              <p className="text-white/70 mt-2">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}