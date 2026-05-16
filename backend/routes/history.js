const express = require('express');
const router = express.Router();
const db = require('../utils/db');

router.get('/', (req, res) => {
  try {
    const generations = db.get('generations').value();
    res.json({
      success: true,
      data: generations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Database Error',
      message: error.message
    });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const item = db.get('generations').find({ id: parseInt(id) }).value();

    if (!item) {
      return res.status(404).json({
        success: false,
        error: 'Not Found',
        message: 'Content item not found.'
      });
    }

    db.get('generations').remove({ id: parseInt(id) }).write();
    res.json({
      success: true,
      message: 'Item deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Database Error',
      message: error.message
    });
  }
});

module.exports = router;
