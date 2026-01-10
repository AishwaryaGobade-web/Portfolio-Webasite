import React from "react";
import "./Home.css";
import man from "../../assets/man.png";
import { Typewriter } from "react-simple-typewriter";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";  

const Home = () => {
  useGSAP(() => {
    let tl1 = gsap.timeline();
    tl1.from(".line1", {
      y: 80,
      duration: 1,
      opacity: 0,
    });
    tl1.from(".line2", {
      y: 80,
      duration: 1,
      opacity: 0,
    });
    tl1.from(".line3", {
      y: 80,
      duration: 1,
      opacity: 0,
    });
  });

  return (
    <div id="home">
      <div className="lefthome">
        <div className="homedetails">
          <div className="line1">I'M</div>
          <div className="line2">AISHWARYA GOBADE</div>
          <div className="line3">
            <Typewriter
              words={[
                "FRONTEND DEVELOPER",
                "JAVA DEVELOPER",
                "WEB DEVELOPER",
                "SOFTWARE DEVELOPER",
                "SOFTWARE ENGINEERING",
                "FULL STACK DEVLOPER"
              ]}
              loop={true}
              cursorStyle="_"
              typeSpeed={100}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </div>
          <button>HIRE ME</button>
        </div>
      </div>
      <div className="righthome">
        <img src={man} alt="profile" />
      </div>
    </div>
  );
};

export default Home;
