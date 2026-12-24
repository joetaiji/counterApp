
import './App.css'
import Viewer from './components/Viewer'
import Controller from './components/Controller'
import { useState } from 'react'



function App() {  
  const [count, setCount] = useState(0)

  const onClickReset = () => {
    setCount(0)
  }
  const onClickButton = (value) => {
    setCount(Math.max(0, count + value))
  }

  return (    
    <main className="app">
      <h1 className="app-title">Simple Counter</h1>
      <section>
        <Viewer count={count} />
      </section>
      <section>
        <Controller onClickButton={onClickButton} onClickReset={onClickReset} />
      </section>
    </main>
  )
}

export default App
