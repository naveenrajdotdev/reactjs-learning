import { useState } from 'react'
import Props from './Props'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const arr=["Naveen", "Raj", "Kumar"];
  const obj={Name: "Raju", Mobile: "01234556789"}

  return (
    <>
      <p>App.js Welcome</p>
      <Props a={10} b={20} c={arr} d={obj} e={true}/>
    </>
  )
}

export default App
