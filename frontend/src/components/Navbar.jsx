import { useEffect } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import "../styles/Navbar.css";

const items = [
  { path: "/", label: "Overview" },
  { path: "/projects", label: "Project" },
  { path: "/experience", label: "Experience" },
  { path: "/resume", label: "Resume" },
  { path: "/contact", label: "Contact" },
];

export default function NavigationBar() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Navbar collapseOnSelect expand="lg" sticky="top" className="custom-navbar">
      <Container fluid="lg">
        <div className="nav-status">
          <span className="status-dot" />
          <span>SM://SYSTEM</span>
        </div>
        <Navbar.Toggle aria-controls="main-navigation" aria-label="Toggle navigation" />
        <Navbar.Collapse id="main-navigation">
          <Nav className="ms-auto nav-links">
            {items.map((item) => (
              <Nav.Link
                key={item.path}
                as={Link}
                to={item.path}
                className={location.pathname === item.path ? "active" : ""}
              >
                <span>/{item.label}</span>
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
