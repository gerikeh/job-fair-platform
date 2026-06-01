const express = require('express');
const router = express.Router();
const {
  getAllJobFairs,
  getJobFairById,
  createJobFair,
  deleteJobFair,
} = require('../controllers/jobFairController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', getAllJobFairs);
router.get('/:id', getJobFairById);
router.post('/', authenticate, authorize('organizer'), createJobFair);
router.delete('/:id', authenticate, authorize('organizer'), deleteJobFair);

module.exports = router;
