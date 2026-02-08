import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={12} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              Hi, I’m Simerson — a student developer currently learning
              full-stack web development.
              <br />
              <br />I enjoy working on hands-on projects and turning ideas into
              functional, interactive websites using real tools and technologies
              <i>
                <br />
                <br />
                So far, I’ve worked with
                <b className="purple">
                  {" "}
                  HTML, CSS, JavaScript, React, Node.js, Express, and SQL{" "}
                </b>
              </i>
              and I’m focused on improving my skills through practice and
              experimentation.
              <br />
              <br />
              My key areas of interest include developing
              <i>
                <b className="purple">
                  {" "}
                  Web Applications, Blockchain Solutions,{" "}
                </b>
              </i>
              and exploring new ways to bridge on-chain and off-chain systems.
              <br />
              <br />
              Whenever possible, I love building projects with
              <b className="purple"> Node.js </b> and modern frameworks like{" "}
              <i>
                <b className="purple">React.js</b> and{" "}
                <b className="purple">Next.js</b>.
              </i>
            </p>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
