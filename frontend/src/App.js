import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import NavigationBar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import ResumeDashboard from "./pages/ResumeDashboard";

function App() {
  return (
    <Router>
      <div className="app-shell">
        <NavigationBar />
        <div className="portfolio-frame">
          <Header />
          <main className="app-main cyber-panel">
          <Routes>
            <Route path="/" element={<ResumeDashboard />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          </main>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
