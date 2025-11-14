const express = require('express');
const router = express.Router();

router.post('/stripe-webhook', (req, res) => {
  // acknowledge
  res.status(200).send('ok');
});

module.exports = router;
