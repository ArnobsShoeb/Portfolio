import { Container, Row } from "react-bootstrap";
import ProjectCard from "../components/ProjectCard";
import { useEffect } from "react";
import AOS from "aos";
import "../styles/Projects.css";
import securityProjectImage from "../assets/images/WPOC.png";
import networkingProjectImage from "../assets/images/simple network.jpg";
import bangalgigProjectImage from "../assets/images/banglagig.jpg";

export default function Projects() {
  useEffect(() => { AOS.init({ duration: 1000 }); }, []);

  const projectList = [
    {
      category: "Security Projects",
      title: "Windows Endpoint Security Research (PoC)",
      description: "Developed a proof-of-concept to study Windows endpoint security, remote administration, privilege management, and SSH-based secure remote access for cybersecurity research.",
      technologies: ["Windows Security", "Remote Administration", "SSH"],
      image: securityProjectImage,
      imageAlt: "Windows endpoint security proof-of-concept terminal output",
      link: "https://github.com/ArnobsShoeb/Cyber-Security-",
      index: "01",
    },
    {
      category: "Networking Projects",
      title: "Simple Secure Enterprise Network Design",
      description: "Designed a secure enterprise network using firewalls, routers, and switches in EVE-NG, with OSPF, BGP, and AS configuration.",
      technologies: ["EVE-NG", "OSPF", "BGP", "AS"],
      image: networkingProjectImage,
      imageAlt: "Enterprise network topology displayed in EVE-NG",
      index: "02",
    },
    {
      category: "Software Development",
      title: "BangalGig Freelancing Website",
      description: "Built BangalGig, a freelancing marketplace website using the MERN stack.",
      technologies: ["MongoDB", "Express", "React", "Node.js"],
      image: bangalgigProjectImage,
      imageAlt: "BangalGig freelancing website displayed on a laptop",
      index: "03",
    },
  ];

  return (
    <section className="projects-page">
      <Container fluid>
        <div className="projects-heading" data-aos="fade-up">
          <div>
            <p>SELECTED WORK</p>
            <h2>Projects</h2>
          </div>
          <span>{String(projectList.length).padStart(2, "0")} CATEGORIES</span>
        </div>
        <Row className="projects-grid">
          {projectList.map((project) => <ProjectCard key={project.category} {...project} />)}
        </Row>
      </Container>
    </section>
  );
}
