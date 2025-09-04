import Posts from './Posts'
import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <h3>React Core Concepts Recap</h3>
      <ol>
        <li>Component</li>
        <li>JSX</li>
        <li>Props</li>
        <li>Event Handler</li>
        <li>State</li>
        <li>Load Data</li>
        
      </ol>
      <hr/>
     
     <Posts /> {/**self close */}
    
    </>
  )
}

export default App
