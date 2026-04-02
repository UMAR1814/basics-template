import React from 'react'
import './App.css'
import Appbar from './components/Appbar'
import Hero from './components/Hero'
import Section from './components/Section'

function App() {
  return (
    <div className="bg-black text-white">
      <Appbar />
      <Hero />
      <Section />
    </div>
  )
}

export default App
