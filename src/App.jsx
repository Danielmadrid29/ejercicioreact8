import { useState } from 'react'
import Empleado from './assets/components/Empleado'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
   <Empleado />
  )
}

export default App
