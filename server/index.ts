import express from 'express';
import { createServer } from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { handlePing } from './routes/ping';
import { handleDemo } from './routes/demo';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createApp() {
  const app = express();
  
  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  
  // API routes
  app.get('/api/ping', handlePing);
  app.get('/api/demo', handleDemo);
  
  // Serve static files in production
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.join(__dirname, '../dist');
    app.use(express.static(distPath));
    
    // Handle client-side routing
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
  
  return app;
}

export function startServer(port: number = 8080) {
  const app = createApp();
  const server = createServer(app);
  
  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
  
  return server;
}

// Start server if this file is run directly
if (import.meta.url === `file://${process.argv[1]}`) {
  startServer();
}