const express = require('express');
const router = express.Router();

// Create post
router.post('/', (req, res) => {
  return res.status(201).json({ ok: true, post: { id: 'mock-post-1', title: req.body && req.body.title ? req.body.title : 'Mock Title' } });
});
// List posts
router.get('/', (req, res) => {
  return res.json({ ok: true, posts: [{ id: 'mock-post-1', title: 'Mock Title' }] });
});
// Get post by id
router.get('/:id', (req, res) => {
  return res.json({ ok: true, post: { id: req.params.id, title: 'Mock Title' } });
});

module.exports = router;
