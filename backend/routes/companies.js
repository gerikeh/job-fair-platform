const express = require('express');
const router = express.Router();
const {
  getAllCompanies,
  getCompanyById,
  createCompany,
  updateCompany,
  deleteCompany,
} = require('../controllers/companyController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', getAllCompanies);
router.get('/:id', getCompanyById);
router.post('/', authenticate, authorize('company', 'organizer'), createCompany);
router.put('/:id', authenticate, authorize('company', 'organizer'), updateCompany);
router.delete('/:id', authenticate, authorize('organizer'), deleteCompany);

module.exports = router;
