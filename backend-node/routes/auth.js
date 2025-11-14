const express = require('express');
const router = express.Router();

// Mocked register
router.post('/register', (req, res) => {
  return res.status(201).json({ ok: true, user: { id: 'mock-user-1', email: req.body && req.body.email ? req.body.email : 'user@example.com' } });
});

// Mocked login
router.post('/login', (req, res) => {
  return res.json({ ok: true, token: 'mock-jwt-token', user: { id: 'mock-user-1' } });
});

module.exports = router;
