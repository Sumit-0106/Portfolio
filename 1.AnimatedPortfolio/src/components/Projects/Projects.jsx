import React from "react";
import Card from "../Card/Card";
import "./Projects.css";
import va from "../../assets/va.png";
import fw from "../../assets/fw.png";
import br from "../../assets/br.png";
import cb from "../../assets/cb.png";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function Projects() {
  return (
    <div id="projects">
      <h1 id="para">2+ YEARS EXPERINCED IN PROJECTS</h1>
      <div className="slinder">
        <Card title="VIRTUAL ASSISTANT" image={va} />
        <Card title="RAG" image={fw} />
        <Card title="AI RESUME ANALYSER" image={cb} />
        <Card title="VIDEO CONFERENCING" image={br} />
      </div>
    </div>
  );
}

export default Projects;
