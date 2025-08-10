import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-baseBlack/60 border-b border-white/5">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="font-orbitron text-xl text-baseWhite">
          <span className="text-electric">Content</span>Brain
        </Link>
        <div className="hidden md:flex gap-6 items-center">
          <a href="#features" className="hover:text-electric transition">Features</a>
          <a href="#pricing" className="hover:text-electric transition">Pricing</a>
          <a href="#how" className="hover:text-electric transition">How it works</a>
          <Link to="/login" className="px-4 py-2 rounded-md border border-electric text-electric hover:bg-electric hover:text-baseBlack transition-all">Login</Link>
        </div>
        <button className="md:hidden" onClick={()=>setOpen(!open)} aria-label="menu">
          <span className="text-2xl">☰</span>
        </button>
      </nav>
      {open && (
        <div className="md:hidden px-6 pb-4 space-y-3">
          <a href="#features" className="block" onClick={()=>setOpen(false)}>Features</a>
          <a href="#pricing" className="block" onClick={()=>setOpen(false)}>Pricing</a>
          <a href="#how" className="block" onClick={()=>setOpen(false)}>How it works</a>
          <Link to="/login" className="inline-block px-4 py-2 rounded-md border border-electric text-electric" onClick={()=>setOpen(false)}>Login</Link>
        </div>
      )}
    </header>
  )
}