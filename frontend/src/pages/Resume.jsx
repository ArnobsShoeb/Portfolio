import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import resumePdf from "../assets/pdf/CV of Shoeb Mahfuz.pdf";
import "../styles/Resume.css";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function Resume() {
  const viewerRef = useRef(null);
  const [pageWidth, setPageWidth] = useState(0);
  const [pageCount, setPageCount] = useState(0);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return undefined;

    const resizeObserver = new ResizeObserver(([entry]) => {
      setPageWidth(Math.floor(entry.contentRect.width));
    });
    resizeObserver.observe(viewer);

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <section className="resume-page" aria-labelledby="resume-title">
      <header className="resume-toolbar">
        <div>
          <p className="resume-eyebrow">DOCUMENT // 01</p>
          <h1 id="resume-title">Resume</h1>
        </div>
        <a
          className="resume-download"
          href={resumePdf}
          download="CV of Shoeb Mahfuz.pdf"
        >
          Download CV
        </a>
      </header>
      <div className="resume-viewer" ref={viewerRef}>
        <Document
          file={resumePdf}
          onLoadSuccess={({ numPages }) => setPageCount(numPages)}
          loading={<p className="resume-message">Loading CV...</p>}
          error={<p className="resume-message" role="alert">Unable to display the CV. Please use the download button.</p>}
        >
          {Array.from({ length: pageCount }, (_, index) => (
            <Page
              className="resume-pdf-page"
              key={`page-${index + 1}`}
              pageNumber={index + 1}
              width={pageWidth || undefined}
            />
          ))}
        </Document>
      </div>
    </section>
  );
}
