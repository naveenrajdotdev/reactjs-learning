import { useState } from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CityInfo from './CityInfo.jsx'

function App() {
 const id01 = {city: "Madurai", temperature: "100 deg"};
 const id02 = {city: "Chennai", temperature: "98 deg"};
 console.log("abc");
  return (
    <>

      <Header />
      <CityInfo a={id01} />
      <CityInfo a={id02} />
      <Footer />
    </>
  )
}

export default App
