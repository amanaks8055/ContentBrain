import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await axios.post(`${API_URL}/auth/register`, { email, password })
    localStorage.setItem('token', res.data.token)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form onSubmit={onSubmit} className="w-full max-w-md p-8 rounded-xl border border-white/10 bg-white/5">
        <h1 className="font-orbitron text-2xl mb-6">Create account</h1>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" type="email" className="w-full mb-3 px-4 py-3 rounded bg-baseBlack border border-white/10" />
        <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full mb-6 px-4 py-3 rounded bg-baseBlack border border-white/10" />
        <button className="w-full py-3 rounded bg-electric text-baseBlack font-semibold">Create account</button>
      </form>
    </div>
  )
}