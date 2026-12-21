import { useEffect, useRef } from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import NavigationBar from "./components/Navbar";
import Footer from "./components/Footer";
import NeonCursor from "./components/NeonCursor";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Resume from "./pages/Resume";
import ResumeDashboard from "./pages/ResumeDashboard";

function App() {
  const appShellRef = useRef(null);
  const matrixCanvasRef = useRef(null);

  useEffect(() => {
    const appShell = appShellRef.current;
    const canvas = matrixCanvasRef.current;
    const context = canvas?.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!appShell || !canvas || !context || reduceMotion) return undefined;

    const fontSize = 15;
    let columns = 0;
    let drops = [];
    let pageHeight = 0;
    let frameId;
    let lastFrameTime = 0;

    const resizeCanvas = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      const pageWidth = appShell.clientWidth;
      pageHeight = Math.max(appShell.scrollHeight, window.innerHeight);
      canvas.width = pageWidth * pixelRatio;
      canvas.height = pageHeight * pixelRatio;
      canvas.style.height = `${pageHeight}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      columns = Math.ceil(pageWidth / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * -40);
    };

    const draw = (time) => {
      frameId = window.requestAnimationFrame(draw);
      if (time - lastFrameTime < 55) return;
      lastFrameTime = time;

      context.fillStyle = "rgba(3, 10, 7, 0.055)";
      context.fillRect(0, 0, appShell.clientWidth, pageHeight);
      context.font = `${fontSize}px monospace`;

      drops.forEach((drop, column) => {
        const character = String.fromCharCode(0x30a0 + Math.random() * 96);
        context.fillStyle = "rgba(131, 245, 167, 0.55)";
        context.fillText(character, column * fontSize, drop * fontSize);

        if (drop * fontSize > pageHeight && Math.random() > 0.975) {
          drops[column] = 0;
        } else {
          drops[column] += 1;
        }
      });
    };

    resizeCanvas();
    frameId = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resizeCanvas);
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(appShell);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resizeCanvas);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <Router>
      <>
        <NeonCursor />
        <div className="app-shell" ref={appShellRef}>
          <canvas className="matrix-background" ref={matrixCanvasRef} aria-hidden="true" />
          <NavigationBar />
          <div className="portfolio-frame">
            <Header />
            <main className="app-main cyber-panel">
              <Routes>
                <Route path="/" element={<ResumeDashboard view="overview" key="overview" />} />
                <Route path="/home" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/experience" element={<ResumeDashboard view="experience" key="experience" />} />
                <Route path="/resume" element={<Resume />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </main>
          </div>
          <Footer />
        </div>
      </>
    </Router>
  );
}

export default App;
