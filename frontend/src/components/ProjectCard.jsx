import { Col } from "react-bootstrap";

export default function ProjectCard({ category, title, description, technologies, image, imageAlt, link, index }) {
  return (
    <Col xs={12} className="project-column">
      <article className="project-card" data-aos="fade-up">
        <h3 className="project-category">{category}</h3>
        <div className="project-details">
          <div className={`project-scan project-scan-${index}`}>
            <img src={image} alt={imageAlt} />
            <span>{index}</span>
          </div>
          <div className="project-content">
            <p className="project-name">{title}</p>
            <div className="project-description">{description}</div>
            <div className="project-technologies">
              {technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
            {link && <a className="project-link" href={link} target="_blank" rel="noreferrer">View on GitHub</a>}
          </div>
        </div>
      </article>
    </Col>
  );
}
