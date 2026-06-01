const express = require('express');
const router = express.Router();
const { getMeetings, createMeeting, updateMeetingStatus } = require('../controllers/meetingController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', authenticate, getMeetings);
router.post('/', authenticate, authorize('student'), createMeeting);
router.patch('/:id/status', authenticate, authorize('company', 'organizer'), updateMeetingStatus);

module.exports = router;
