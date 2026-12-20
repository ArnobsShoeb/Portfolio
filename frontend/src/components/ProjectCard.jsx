import { Col } from "react-bootstrap";

export default function ProjectCard({ title, description, code, index }) {
  return (
    <Col lg={4} md={6} xs={12} className="project-column">
      <article className="project-card" data-aos="fade-up">
        <div className="project-scan">
          <span>{index}</span>
          <div className="project-grid" />
        </div>
        <div className="project-content">
          <p>{code}</p>
          <h3>{title}</h3>
          <span>{description}</span>
          <div className="project-status"><i /> ARCHIVE</div>
        </div>
      </article>
    </Col>
  );
}
