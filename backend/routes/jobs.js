const express = require('express');
const router = express.Router();
const { getAllJobs, getJobById, createJob, deleteJob } = require('../controllers/jobController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', getAllJobs);
router.get('/:id', getJobById);
router.post('/', authenticate, authorize('company', 'organizer'), createJob);
router.delete('/:id', authenticate, authorize('company', 'organizer'), deleteJob);

module.exports = router;
