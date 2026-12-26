import React from "react";
import "./About.css";
import Card from "../Card/Card";
import mern from "../../assets/mern.png";
import dsa from "../../assets/dsa.png";
import java from "../../assets/java.png";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

function About() {
  useGSAP(() => {
    gsap.from(".circle", {
      x: -100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".circle",
        scroll: "body",
        scrub: 2,
        marker: true,
        start: "top 50%",
      },
    });
    gsap.from(
      ".aboutdetails .personalinfo h1, .aboutdetails .personalinfo li",
      {
        x: -100,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        scrollTrigger: {
          trigger: ".personalinfo",
          scroller: "body",
          start: "top 70%",
          end: "top 20%",
          scrub: 2,
        },
      },
    );
  });
  return (
    <div id="about">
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
                <span>Name</span> : Sumit Kumar Shrivastava
              </li>
              <li>
                <span>Age</span> : 22
              </li>
              <li>
                <span>Gender</span> : Male
              </li>
              <li>
                <span>Languages Known</span> : English , Hindi , French
              </li>
            </ul>
          </div>
          <div className="Education">
            <h1>Education</h1>
            <ul>
              <li>
                <span>Degree</span> : B.Tech
              </li>
              <li>
                <span>Branch</span> : Computer Science & Technology
              </li>
              <li>
                <span>CPGA</span> : 8.2
              </li>
            </ul>
          </div>
          <div className="Skills">
            <h1>Skills</h1>
            <ul>
              <li>Frontend Developer</li>
              <li>DSA</li>
              <li>AI & ML Developer</li>
              <li>Agentic AI</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="rightabout">
        <Card title="MERN STACK WEB DEVELOPER" image={mern} />
        <Card title="AI & ML DEVELOPER" image={java} />
        <Card title="DSA" image={dsa} />
      </div>
    </div>
  );
}

export default About;
