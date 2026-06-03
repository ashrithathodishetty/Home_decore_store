import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const PORT = 5577;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STATIC_ROOT = fs.existsSync(path.join(__dirname, "dist"))
  ? path.join(__dirname, "dist")
  : __dirname;
const DATA_DIR = path.join(__dirname, "data");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
};

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/api/enquiry") {
    handleEnquiry(req, res);
    return;
  }

  if (req.method !== "GET") {
    sendJson(res, 405, { ok: false, message: "Method not allowed" });
    return;
  }

  const requestPath = decodeURIComponent(req.url.split("?")[0]);
  const safePath = requestPath === "/" ? "/index.html" : requestPath;
  const filePath = path.normalize(path.join(STATIC_ROOT, safePath));

  if (!filePath.startsWith(STATIC_ROOT)) {
    sendJson(res, 403, { ok: false, message: "Forbidden" });
    return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      sendJson(res, 404, { ok: false, message: "File not found" });
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
    res.end(content);
  });
});

function handleEnquiry(req, res) {
  let body = "";

  req.on("data", (chunk) => {
    body += chunk;
    if (body.length > 1_000_000) {
      req.destroy();
    }
  });

  req.on("end", () => {
    try {
      const enquiry = JSON.parse(body || "{}");
      const cleanEnquiry = {
        id: Date.now(),
        name: String(enquiry.name || "").trim(),
        email: String(enquiry.email || "").trim(),
        phone: String(enquiry.phone || "").trim(),
        service: String(enquiry.service || "").trim(),
        budget: String(enquiry.budget || "").trim(),
        message: String(enquiry.message || "").trim(),
        createdAt: new Date().toISOString(),
      };

      if (!cleanEnquiry.name || !cleanEnquiry.email) {
        sendJson(res, 400, { ok: false, message: "Name and email are required." });
        return;
      }

      fs.mkdirSync(DATA_DIR, { recursive: true });
      const existing = fs.existsSync(ENQUIRIES_FILE)
        ? JSON.parse(fs.readFileSync(ENQUIRIES_FILE, "utf8") || "[]")
        : [];

      existing.push(cleanEnquiry);
      fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(existing, null, 2));

      sendJson(res, 200, {
        ok: true,
        message: "Thank you. Your enquiry has been saved.",
      });
    } catch (error) {
      sendJson(res, 500, { ok: false, message: "Could not save enquiry." });
    }
  });
}

function sendJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

server.listen(PORT, () => {
  console.log(`Ashritha Aura backend running at http://127.0.0.1:${PORT}`);
});
