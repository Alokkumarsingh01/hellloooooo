import React from 'react'
import Header from './component/Header'
import Hero from './component/Hero'
import Contact from './component/Contact'
import Project from './component/Project'
import Skills from './component/Skill'
import Footer from './component/Footer'

const App = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      {/* <Contact /> */}
      <Project/>
      <Skills/>
      <Contact/>
      <Footer/>

    </div>
  )
}

export default App
