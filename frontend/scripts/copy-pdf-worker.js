const fs = require("fs");
const path = require("path");

const source = require.resolve("pdfjs-dist/build/pdf.worker.min.js");
const destination = path.join(__dirname, "..", "public", "pdf.worker.min.js");

fs.copyFileSync(source, destination);
