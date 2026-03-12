import Contact from './components/Contact'
import About from './components/About'
import Projects from './components/Projects'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import './App.css'

const DeltaruneBattleBg = '/img/Deltarune_Battle_Background__DOWNLOAD.mp4'
function App() {
  return (
    <div>
      <div className="global-video-bg">
        <video autoPlay loop muted playsInline src={DeltaruneBattleBg} />
        <div className="video-overlay" />
      </div>

      <Navbar />
      <Hero />
      <Projects />
      <About />
      <Contact />
      <Footer />
    </div>
  )
}

export default App