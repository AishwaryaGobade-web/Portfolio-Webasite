import React from 'react'
import "./About.css"
import Card from '../Card/Card'
import react from "../../assets/react.png"
import java from "../../assets/java.png"
import sql from "../../assets/sql.png"
import MERN from "../../assets/MERN.png"
import { useGSAP } from "@gsap/react";
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)

const About = () => {
   useGSAP(() => {
      gsap.from(".circle", {
         x: -100,
         duration: 1,
         opacity: 0,
         scrollTrigger: {
            trigger: ".circle",
            scroller: "body",  
            scrub: 2,
            start: "top 60%",
            end: "top 20%"
         }
      })

      gsap.from(".line", {
         x: -100,
         duration: 1,
         opacity: 0,
         stagger: 1,
         scrollTrigger: {
            trigger: ".line",
            scroller: "body", 
            scrub: 2,
            start: "top 60%",
            end: "top 30%"
         }
      })


      gsap.from(".aboutdetails h1", {
         x: -100,
         duration: 1,
         opacity: 0,
         stagger: 1,
         scrollTrigger: {
            trigger: ".aboutdetails h1",
            scroller: "body", 
            scrub: 2,
            start: "top 60%",
            end: "top 30%"
         }
      })

       gsap.from(".aboutdetails ul", {
         y: 100,
         duration: 1,
         opacity: 0,
         stagger: 1,
         scrollTrigger: {
            trigger: ".aboutdetails ul",
            scroller: "body", 
            scrub: 2,
            start: "top 60%",
            end: "top 30%"
         }
      })

       gsap.from(".rightabout", {
         x: 100,
         duration: 1,
         opacity: 0,
         stagger: 1,
         scrollTrigger: {
            trigger: ".rightabout",
            scroller: "body", 
            scrub: 2,
            start: "top 60%",
            end: "top 30%"
         }
      })
   })

  return (
    <div id='about'>
        <div className="leftabout">
               <div className="circle-line">
                   <div className="circle"></div>
                   <div className="line"></div>
                   <div className="circle"></div>
                   <div className="line"></div>
                   <div className="circle"></div>
              </div>
              <div className="aboutdetails">
                  <div className="personalinfo">
                       <h1>Personal Info</h1>
                       <ul>
                          <li>
                             <span>Name</span>: Aishwarya Gobade
                          </li>
                           <li>
                             <span>Age</span>: 22 Years
                          </li>
                           <li>
                             <span>Gender</span>: Female
                          </li>
                           <li>
                             <span>Languages Known</span>: English, Hindi, Marathi
                          </li>
                       </ul>
                  </div>
                   <div className="education">
                       <h1>Education</h1>
                       <ul>
                          <li>
                             <span>Degree</span>: B.Tech
                          </li>
                           <li>
                             <span>Branch</span>: Electronics and Telecommunication Engineering
                          </li>
                           <li>
                             <span>CGPA</span>: 8.2
                          </li>
                       </ul>
                  </div>
                   <div className="skills">
                       <h1>Skills</h1>
                       <ul>
                          <li>React Web Developer</li>
                          <li>Java Developer</li>
                          <li>Node.js </li>
                          <li>Express.js</li>
                          <li>Database Management (MySQL)</li>
                          <li>MongoDB</li>

                          
                       </ul>
                  </div>
              </div>
        </div>

        <div className="rightabout">
             <Card title="React Web Developer" image={react}/>
             <Card title="Java" image={java} />
             <Card title="MySQL" image={sql}/>
             <Card title="MERN Stack Developer " image={MERN}/>
        </div>
    </div>
  )
}

export default About
