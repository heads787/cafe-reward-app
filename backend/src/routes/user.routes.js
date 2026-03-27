const express = require('express');
const router = express.Router();

router.get('/:id', (req, res) => {
  res.json({ user_id: req.params.id });
});

module.exports = router;