import React from 'react'
import Nav from './components/Nav/Nav'
import About from './components/About/About'
import Home from './components/Home/Home'
import Project from './components/Project/Project'
import Contact from './components/Contact/Contact'

const App = () => {
  return (
    <div>
         <Nav/>
         <Home/>
         <About/>
         <Project/>
         <Contact/>
    </div>
  )
}

export default App