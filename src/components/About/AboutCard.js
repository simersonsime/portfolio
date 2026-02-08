import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Simerson Sime</span>.
            <br />
            I’m a <span className="purple">9th-grade student</span> and an
            aspiring <span className="purple">Full Stack Web Developer</span>.
            <br />
            <br />
            I’m currently focused on building modern, responsive web
            applications and strengthening my skills across both frontend and
            backend development.
            <br />
            <br />
            As someone early in my tech journey, I enjoy learning by building
            real projects, experimenting with new technologies, and solving
            problems through clean and practical code.
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Building full-stack web applications
            </li>
            <li className="about-activity">
              <ImPointRight /> Improving problem-solving skills
            </li>
            <li className="about-activity">
              <ImPointRight /> Learning modern web technologies
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Every expert was once a beginner."
          </p>
          <footer className="blockquote-footer"></footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
