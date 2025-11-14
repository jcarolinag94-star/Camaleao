const express = require('express');
const router = express.Router();

router.post('/create-checkout-session', (req, res) => {
  return res.json({ ok: true, sessionId: 'mock_session_123' });
});

module.exports = router;
