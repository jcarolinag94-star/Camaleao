const express = require('express');
const router = express.Router();

router.post('/check', (req, res) => {
  return res.json({ ok: true, allowed: true, reason: 'mocked' });
});

module.exports = router;
