import express from "express";
import cors from "cors";
import path from "path";

export function createServer() {
  const app = express();

  // CORS configuration
  app.use(cors());

  // JSON body parsing
  app.use(express.json());

  // API routes
  app.get("/api/ping", (req, res) => {
    res.json({ message: "pong" });
  });

  app.get("/api/demo", (req, res) => {
    res.json({ message: "Hello from demo endpoint!" });
  });

  // Serve static files in production
  if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(process.cwd(), "dist/spa")));
    
    // Handle SPA routing
    app.get("*", (req, res) => {
      res.sendFile(path.join(process.cwd(), "dist/spa/index.html"));
    });
  }

  return app;
}