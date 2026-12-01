import { useCallback, useState } from 'react'
import { About } from './components/About'
import { AIFocus } from './components/AIFocus'
import { Beyond } from './components/Beyond'
import { ChatWidget } from './components/ChatWidget'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
// Para voltar ao hero anterior: importe { Hero } de './components/Hero' e use <Hero /> abaixo.
import { HeroEditorial } from './components/HeroEditorial'
import { Loader } from './components/Loader'
import { Navbar } from './components/Navbar'
import { Skills } from './components/Skills'
import { ScrollProgress } from './components/ui/ScrollProgress'

function App() {
  const [ready, setReady] = useState(false)
  const handleReady = useCallback(() => setReady(true), [])

  return (
    <div className="grain relative">
      <Loader onDone={handleReady} />
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroEditorial started={ready} />
        <About />
        <Experience />
        <AIFocus />
        <Skills />
        <Beyond />
      </main>
      <Contact />
      <ChatWidget />
    </div>
  )
}

export default App
