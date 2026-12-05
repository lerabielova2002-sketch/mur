import { useEffect, useState } from 'react'
import { slides } from './slides'
import { ProgressBar } from './components/ProgressBar'
import Controls from './components/Controls'

const last = slides.length - 1
const clamp = (i) => Math.min(Math.max(i, 0), last)
const fromHash = () => clamp((parseInt(window.location.hash.slice(1), 10) || 1) - 1)

export default function App() {
  const [index, setIndex] = useState(fromHash)

  const go = (i) => setIndex(clamp(i))
  const next = () => setIndex((i) => clamp(i + 1))
  const prev = () => setIndex((i) => clamp(i - 1))

  useEffect(() => {
    window.history.replaceState(null, '', `#${index + 1}`)
  }, [index])

  useEffect(() => {
    const onKey = (e) => {
      if (['ArrowRight', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault()
        next()
      }
      if (['ArrowLeft', 'PageUp'].includes(e.key)) prev()
      if (e.key === 'Home') go(0)
      if (e.key === 'End') go(last)
    }
    window.addEventListener('keydown', onKey)
  }, [])

  const Slide = slides[index]

  return (
    <div className="deck">
      <ProgressBar current={index} total={slides.length} />

      <main className="stage">
        <section className="slide" key={index}>
          <Slide go={go} />
        </section>
      </main>

      <Controls index={index} total={slides.length} onPrev={prev} onNext={next} onGo={go} />
    </div>
  )
}
