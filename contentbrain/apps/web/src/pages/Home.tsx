import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Pricing from '../components/Pricing'
import HowItWorks from '../components/HowItWorks'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <div className="max-w-7xl mx-auto">
        <Features />
        <Pricing />
        <HowItWorks />
      </div>
      <Footer />
    </main>
  )
}