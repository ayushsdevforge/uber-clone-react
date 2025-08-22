import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Suggestion from './components/Suggestion'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Hero/>
      <Suggestion/>
    </>
  )
}

export default App
