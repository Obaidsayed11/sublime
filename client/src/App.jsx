import React,{ useState } from 'react'
import './App.css'

import { ScheduleSlot } from './Components/ScheduleSlot'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
 <ScheduleSlot  />
       
    </>
  )
}

export default App
