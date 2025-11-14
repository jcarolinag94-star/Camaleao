/**
 * Camaleão v1.0 - server entrypoint
 * Author: Jéssica Carolina Gomes Pires
 * Signature ID: CML-AUTH-SIGN-PRIME
 * Signature Hash: AUTH::JESSICA-CAROLINA-GOMES-PIRES::CAMALEAO_CORE_1.0
 * Generated/updated by AUTOFIX (autonomia_assistida)
 */

const express = require('express');
const path = require('path');
const fs = require('fs');
const morgan = require('morgan');

const app = express();

// Basic middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// optional logger, if morgan installed
try { app.use(morgan('dev')); } catch (e) { /* ignore if not installed */ }

// Health checks independent of DB
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'camaleao' });
});

app.get('/camaleao/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime(), timestamp: Date.now() });
});

// Attempt to auto-mount routers from routes/ directory
const routesDir = path.join(__dirname, 'routes');
if (fs.existsSync(routesDir)) {
  fs.readdirSync(routesDir).forEach((file) => {
    if (!file.endsWith('.js')) return;
    const full = path.join(routesDir, file);
    try {
      const mod = require(full);
      // If module exports a router directly
      if (mod && typeof mod === 'function' && mod.name === 'router') {
        app.use('/', mod);
      } else if (mod && mod.stack && Array.isArray(mod.stack)) {
        // likely an express Router
        app.use('/', mod);
      } else if (mod && mod.router) {
        app.use('/', mod.router);
      } else if (typeof mod === 'function') {
        // If it's a function that expects app
        try { mod(app); } catch (e) { /* ignore */ }
      } else {
        // fallback: require executed for side effects
      }
    } catch (err) {
      console.warn('Failed to mount route file', file, err && err.message);
    }
  });
}

// Export app for tests and server wrappers
module.exports = app;

// Conditional listen so tests can import the app without starting the server
if (require.main === module) {
  const PORT = process.env.PORT || process.env.NODE_PORT || 3000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}
