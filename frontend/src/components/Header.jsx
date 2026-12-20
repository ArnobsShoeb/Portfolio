import profilePic from "../assets/images/IMG_8622.jpg";
import "../styles/Header.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin, faGithub } from "@fortawesome/free-brands-svg-icons";

export default function Header() {
  return (
    <header className="hero-section">
      <div className="hero-grid">
        <div className="profile-circle" data-aos="fade-right">
          <span className="profile-index">01</span>
          <img src={profilePic} alt="Shoeb Mahfuz" />
          <span className="profile-ring" />
        </div>

        <div className="hero-text" data-aos="fade-left">
          <p className="hero-kicker"><span>●</span> AVAILABLE FOR OPPORTUNITIES</p>
          <h1>SHOEB <strong>MAHFUZ</strong></h1>
          <p className="hero-role">Network &amp; Cybersecurity Enthusiast <b>/</b> Software Developer</p>
          <div className="hero-meta">
            <a href="mailto:arnobshoeb@gmail.com">arnobshoeb@gmail.com</a>
            <span>+880 1737208993</span>
          </div>
        </div>

        <div className="hero-links">
          <a href="https://github.com/ArnobsShoeb" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FontAwesomeIcon icon={faGithub} />
          </a>
          <a href="https://www.linkedin.com/in/shoebmahfuz" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
        </div>
      </div>
    </header>
  );
}