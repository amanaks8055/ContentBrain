import { motion } from 'framer-motion'

const plans = [
  { key: 'free', name: 'Starter Spark', price: '$0', period: '', quota: '2/week', features: ['Simple visuals', 'GPT-5 Lite', 'Manual post'], highlight: false },
  { key: 'creator', name: 'Creator Boost', price: '$3', period: '', quota: '6/week', features: ['Clean visuals', 'GPT-5 Full', 'Manual post'], highlight: false },
  { key: 'pro', name: 'Viral Pro', price: '$7', period: '', quota: '15/month', features: ['HD visuals + AI animations', 'GPT-5 Premium', 'Auto-post to Instagram'], highlight: true },
  { key: 'max', name: 'Business Max', price: '$15', period: '', quota: 'Unlimited', features: ['Cinematic visuals', 'GPT-5 Trend Research', 'Auto-post + Priority delivery'], highlight: false },
]

export default function Pricing() {
  const goToCheckout = (key: string) => {
    if (key === 'free') {
      window.location.href = '/register'
      return
    }
    window.location.href = `/login?plan=${key}`
  }

  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-orbitron text-3xl text-center mb-10">Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {plans.map((p) => (
            <motion.div
              key={p.key}
              whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(0,246,255,0.7), 0 0 50px rgba(157,78,221,0.5)' }}
              className={`rounded-2xl border border-white/10 p-6 bg-white/5 backdrop-blur transition relative ${p.highlight ? 'ring-2 ring-electric' : ''}`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-electric text-baseBlack text-xs font-semibold px-3 py-1 rounded-full">Best Value</div>
              )}
              <h3 className="font-orbitron text-xl">{p.name}</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold">{p.price}</span>
                {p.period && <span className="text-white/60">/{p.period}</span>}
              </div>
              <p className="text-white/70 mt-2">{p.quota}</p>
              <ul className="mt-6 space-y-2 text-white/80">
                {p.features.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
              <button onClick={() => goToCheckout(p.key)} className="mt-8 w-full py-3 rounded-lg bg-electric text-baseBlack font-semibold neon-hover">Choose</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}