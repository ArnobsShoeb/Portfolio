import { Container, Row } from "react-bootstrap";
import ProjectCard from "../components/ProjectCard";
import { useEffect } from "react";
import AOS from "aos";
import "../styles/Projects.css";

export default function Projects() {
  useEffect(() => { AOS.init({ duration: 1000 }); }, []);

  const projectList = [
    { title: "Freelance Marketplace", description: "MERN stack freelance platform.", code: "MERN / PLATFORM", index: "01" },
    { title: "Portfolio Website", description: "My personal portfolio.", code: "REACT / PERSONAL", index: "02" },
    { title: "Weather App", description: "Real-time weather app.", code: "API / REAL-TIME", index: "03" },
  ];

  return (
    <section className="projects-page">
      <Container fluid>
        <div className="projects-heading" data-aos="fade-up">
          <div>
            <p>SELECTED OPERATIONS</p>
            <h2>Projects</h2>
          </div>
          <span>{String(projectList.length).padStart(2, "0")} ACTIVE</span>
        </div>
        <Row className="projects-grid">
          {projectList.map((project, index) => <ProjectCard key={index} {...project} />)}
        </Row>
      </Container>
    </section>
  );
}
