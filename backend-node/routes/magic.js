const express = require('express');
const router = express.Router();

router.post('/request', (req, res) => {
  return res.json({ ok: true, message: 'verification_requested', id: 'mock-verif-1' });
});
router.post('/verify', (req, res) => {
  return res.json({ ok: true, verified: true });
});

module.exports = router;
