const express = require('express');
const router = express.Router();
const { getSlots } = require('../controllers/meetingSlotController');

router.get('/', getSlots);

module.exports = router;
