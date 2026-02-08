import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

// Only import the images you actually have
import amazon from "../../Assets/Projects/amazon.png";
import netflix from "../../Assets/Projects/netflix.png";
import evangadi from "../../Assets/Projects/evangadi.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works</strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {/* Evangadi Project */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={evangadi}
              isBlog={false}
              title="Evangadi Forum"
              description="A community discussion forum built with React.js and Firebase for real-time chatting and resource sharing."
              ghLink="https://github.com/mikretadesse/evangadi-forum-G3"
              demoLink="" // Leave empty if no live demo
            />
          </Col>

          {/* Amazon Clone */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={amazon}
              isBlog={false}
              title="Amazon Clone"
              description="A fully functional Amazon-like e-commerce site built with React.js and Node.js for shopping and checkout experience."
              ghLink="https://github.com/simersonsime/Amazon-clone-2025"
              demoLink="https://amazon-clone-evangadi.vercel.app/"
            />
          </Col>

          {/* Netflix Clone */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={netflix}
              isBlog={false}
              title="Netflix Clone"
              description="A streaming platform clone built with React.js, Tailwind CSS, and Firebase for movie and series browsing."
              ghLink="https://github.com/simersonsime/Project-one"
              demoLink="https://project-one-fvy5.onrender.com/"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
