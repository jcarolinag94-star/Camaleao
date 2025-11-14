const express = require('express');
const router = express.Router();

router.get('/flagged', (req, res) => {
  return res.json({ ok: true, flagged: [] });
});
router.post('/approve/:id', (req, res) => {
  return res.json({ ok: true, action: 'approved', id: req.params.id });
});
router.post('/reject/:id', (req, res) => {
  return res.json({ ok: true, action: 'rejected', id: req.params.id });
});

module.exports = router;
