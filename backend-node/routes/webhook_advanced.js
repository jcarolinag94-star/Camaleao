const express = require('express');
const router = express.Router();

router.post('/stripe-webhook-advanced', (req, res) => {
  res.status(200).send('ok');
});

module.exports = router;
