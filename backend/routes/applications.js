const express = require('express');
const router = express.Router();
const {
  applyForJob,
  getMyApplications,
  getMyAppliedJobIds,
  updateApplicationStatus,
} = require('../controllers/applicationController');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/', authenticate, authorize('student'), applyForJob);
router.get('/', authenticate, getMyApplications);
router.get('/my-job-ids', authenticate, getMyAppliedJobIds);
router.patch('/:id/status', authenticate, authorize('company', 'organizer'), updateApplicationStatus);

module.exports = router;
