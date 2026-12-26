import React, { useEffect, useState } from "react";
import "./Home.css";
import man from "../../assets/man.png";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function Home() {
  useGSAP(() => {
    let tl1 = gsap.timeline();
    tl1.from(".line1", {
      y: 100,
      duration: 1,
      opacity: 0,
    });
    tl1.from(".line2", {
      y: 100,
      duration: 1,
      opacity: 0,
    });
    tl1.from(".line3", {
      y: 100,
      duration: 1,
      opacity: 0,
    });
  });
  const roles = ["WEB DEVELOPER", "SOFTWARE DEVELOPER", "AI & ML DEVELOPER"];

  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let charIndex = 0;

    const typing = setInterval(() => {
      charIndex++;
      setText(currentRole.substring(0, charIndex));

      if (charIndex === currentRole.length) {
        clearInterval(typing);

        setTimeout(() => {
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 1200);
      }
    }, 100);

    return () => clearInterval(typing);
  }, [roleIndex]);

  return (
    <section id="home">
      <div className="lefthome">
        <div className="homedetails">
          <h3 className="line1">HELLO, I'M</h3>
          <h1 className="line2">Sumit Kumar Shrivastava</h1>
          <h2 className="line3">
            I'm a <span>{text}</span>
            <span className="cursor">|</span>
          </h2>
          <button>HIRE ME</button>
        </div>
      </div>

      <div className="righthome">
        <img src={man} alt="Sumit Kumar Shrivastava" />
      </div>
    </section>
  );
}

export default Home;
