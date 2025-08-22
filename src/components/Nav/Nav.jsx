import React, { useRef } from 'react'
import "./Nav.css"
import { Link } from "react-scroll"
import { useGSAP } from "@gsap/react";
import gsap from 'gsap';

const Nav = () => {
  const menu = useRef()
  const mobile = useRef()

  useGSAP(() => {
    let t1 = gsap.timeline()
    gsap.from("nav h1", {
      y: -100,
      duration: 1,
      opacity: 0
    })
    t1.from("nav ul li", {
      y: -100,
      duration: 1,
      opacity: 0,
      stagger: 1  
    })
  })

  const handleOnClick = () => {
    mobile.current.classList.toggle("activemobile")
    menu.current.classList.toggle("activeham")   // ✅ keep same name as CSS
  }

  return (
    <nav>
      <h1>PORTFOLIO</h1>

      <ul className='desktopmenu'>
        <li><Link to='home' spy={true} activeClass='active' smooth={true} duration={500}>Home</Link></li>
        <li><Link to='about' spy={true} activeClass='active' smooth={true} duration={500}>About</Link></li>
        <li><Link to='projects' spy={true} activeClass='active' smooth={true} duration={500}>Project</Link></li> 
        <li><Link to='contact' spy={true} activeClass='active' smooth={true} duration={500}>Contact</Link></li>
      </ul>

      <div className="hamburger" ref={menu} onClick={handleOnClick}>
        <div className="ham"></div>
        <div className="ham"></div>
        <div className="ham"></div>
      </div>

      <ul className='mobilemenu' ref={mobile}>
        <li><Link to='home' spy={true} activeClass='active' smooth={true} duration={500}>Home</Link></li>
        <li><Link to='about' spy={true} activeClass='active' smooth={true} duration={500}>About</Link></li>
        <li><Link to='projects' spy={true} activeClass='active' smooth={true} duration={500}>Project</Link></li> 
        <li><Link to='contact' spy={true} activeClass='active' smooth={true} duration={500}>Contact</Link></li>
      </ul>
    </nav>
  )
}

export default Nav
