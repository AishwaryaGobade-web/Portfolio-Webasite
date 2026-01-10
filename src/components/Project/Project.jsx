import React from 'react'
import "./Project.css"
import Card from '../Card/Card'
import va from "../../assets/va.png"
import cb from "../../assets/cb.png"
import airbnb from "../../assets/airbnb.png"
import ecomm from "../../assets/e-comm.png"
import chatapp from "../../assets/chat.png"
import food from "../../assets/delivery.png"
import task from "../../assets/task.png"
import { useGSAP } from "@gsap/react";

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)


const Project=()=>{

  useGSAP(()=>{
      gsap.from("#para", {
         y: 100,
         duration: 1,
         opacity: 0,
         stagger:1,
         scrollTrigger: {
            trigger: "#para",
            scroller: "body",  
            scrub: 2,
            start: "top 80%",
            end: "top 30%"
         }
      })
       gsap.from(".slider", {
         y: 100,
         duration: 1,
         opacity: 0,
         stagger:1,
         scrollTrigger: {
            trigger: ".slider",
            scroller: "body",  
            scrub: 2,
            start: "top 50%",
            end: "top 30%"
         }
      })

   })
  return (
    <div id='projects'>
      <h1 id='para'>Project</h1>
      <div className="slider">
        <Card className="card" title="VIRTUAL ASSISTANT" image={va} />
        <Card className="card" title="AI CHATBOT" image={cb} />
        <Card className="card" title="AIRBNB" image={airbnb} />
        <Card className="card" title="E-COMMERCE WEBSITE" image={ecomm} />
        <Card className="card" title="CHAT APP" image={chatapp} />
        <Card className="card" title="FOOD-DELIVERY APP" image={food} />
        <Card className="card" title="TASK MANAGEMENT APPLICATION" image={task}/>
      </div>

    </div>
  )
}

export default Project
