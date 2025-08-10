import { useEffect, useState } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

type Video = {
  id: string
  title: string
  status: 'PROCESSING' | 'READY' | 'POSTED'
  downloadUrl?: string
}

export default function Dashboard() {
  const [title, setTitle] = useState('')
  const [audience, setAudience] = useState('')
  const [tone, setTone] = useState('')
  const [platform, setPlatform] = useState('instagram')
  const [videos, setVideos] = useState<Video[]>([])

  const token = localStorage.getItem('token')
  const auth = { headers: { Authorization: `Bearer ${token}` } }

  const fetchVideos = async () => {
    const res = await axios.get(`${API_URL}/videos`, auth)
    setVideos(res.data)
  }

  useEffect(() => {
    fetchVideos()
  }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    await axios.post(`${API_URL}/videos`, { title, audience, tone, platform }, auth)
    setTitle('')
    setAudience('')
    setTone('')
    await fetchVideos()
  }

  const upgrade = async () => {
    const res = await axios.post(`${API_URL}/stripe/portal`, {}, auth)
    window.location.href = res.data.url
  }

  return (
    <div className="min-h-screen max-w-6xl mx-auto px-6 py-10">
      <h1 className="font-orbitron text-3xl mb-6">Dashboard</h1>
      <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 rounded-xl border border-white/10 bg-white/5">
        <input className="px-4 py-3 rounded bg-baseBlack border border-white/10" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input className="px-4 py-3 rounded bg-baseBlack border border-white/10" placeholder="Audience" value={audience} onChange={e=>setAudience(e.target.value)} />
        <input className="px-4 py-3 rounded bg-baseBlack border border-white/10" placeholder="Tone" value={tone} onChange={e=>setTone(e.target.value)} />
        <select className="px-4 py-3 rounded bg-baseBlack border border-white/10" value={platform} onChange={e=>setPlatform(e.target.value)}>
          <option value="instagram">Instagram</option>
          <option value="download">Download only</option>
        </select>
        <div className="md:col-span-2 flex justify-between items-center mt-2">
          <button className="px-6 py-3 rounded bg-electric text-baseBlack font-semibold">Request Video</button>
          <button type="button" onClick={upgrade} className="px-6 py-3 rounded border border-electric text-electric">Upgrade Plan</button>
        </div>
      </form>

      <h2 className="font-orbitron text-2xl mt-10 mb-4">Your Videos</h2>
      <div className="space-y-3">
        {videos.map(v => (
          <div key={v.id} className="p-4 rounded-xl border border-white/10 bg-white/5 flex items-center justify-between">
            <div>
              <div className="font-semibold">{v.title}</div>
              <div className="text-white/70 text-sm">Status: {v.status}</div>
            </div>
            <div className="flex gap-3 items-center">
              {v.downloadUrl && <a className="px-4 py-2 rounded bg-electric text-baseBlack" href={v.downloadUrl} target="_blank" rel="noreferrer">Download</a>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}