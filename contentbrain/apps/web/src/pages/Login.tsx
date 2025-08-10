import { useEffect, useState } from 'react'
import { useSearchParams, Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [search] = useSearchParams()
  const navigate = useNavigate()

  useEffect(() => {
    // noop, handle plan after login
  }, [])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await axios.post(`${API_URL}/auth/login`, { email, password })
    localStorage.setItem('token', res.data.token)
    const plan = search.get('plan')
    if (plan && plan !== 'free') {
      const checkout = await axios.post(`${API_URL}/stripe/checkout`, { planKey: plan }, { headers: { Authorization: `Bearer ${res.data.token}` } })
      window.location.href = checkout.data.url
      return
    }
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form onSubmit={onSubmit} className="w-full max-w-md p-8 rounded-xl border border-white/10 bg-white/5">
        <h1 className="font-orbitron text-2xl mb-6">Login</h1>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" type="email" className="w-full mb-3 px-4 py-3 rounded bg-baseBlack border border-white/10" />
        <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full mb-6 px-4 py-3 rounded bg-baseBlack border border-white/10" />
        <button className="w-full py-3 rounded bg-electric text-baseBlack font-semibold">Login</button>
        <p className="text-white/70 mt-4">No account? <Link className="text-electric" to="/register">Register</Link></p>
      </form>
    </div>
  )
}