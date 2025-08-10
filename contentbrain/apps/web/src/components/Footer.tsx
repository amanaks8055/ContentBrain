export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
        <div>
          <div className="font-orbitron text-xl"><span className="text-electric">Content</span>Brain</div>
          <p className="text-white/60 mt-2">© {new Date().getFullYear()} ContentBrain. All rights reserved.</p>
        </div>
        <div className="flex gap-10 text-white/80">
          <div>
            <div className="font-semibold mb-3">Links</div>
            <ul className="space-y-2">
              <li><a href="#features" className="hover:text-electric">Features</a></li>
              <li><a href="#pricing" className="hover:text-electric">Pricing</a></li>
              <li><a href="#how" className="hover:text-electric">How it works</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-3">Social</div>
            <div className="flex gap-4">
              <a className="hover:text-electric" href="#">Twitter</a>
              <a className="hover:text-electric" href="#">Instagram</a>
              <a className="hover:text-electric" href="#">YouTube</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}