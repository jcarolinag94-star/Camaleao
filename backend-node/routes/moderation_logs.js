const express = require('express');
const router = express.Router();

router.post('/comment/:postId', (req, res) => {
  return res.json({ ok: true, postId: req.params.postId, commentId: 'mock-c1' });
});

module.exports = router;
