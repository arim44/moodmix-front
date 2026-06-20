import { useState } from 'react'
import './App.css'
import MoodMix from './component/moodmix'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <MoodMix />
    </>
  )
}

export default App
