const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/companyController');
const { authenticate, authorize } = require('../middlewares/auth');
const upload = require('../middlewares/upload');

router.get('/profile', authenticate, authorize('company'), ctrl.getProfile);
router.put('/profile', authenticate, authorize('company'), ctrl.updateProfile);
router.post('/logo', authenticate, authorize('company'), upload.single('logo'), ctrl.uploadLogo);

// Admin
router.get('/', authenticate, authorize('admin'), ctrl.getAllCompanies);
router.patch('/:id/verify', authenticate, authorize('admin'), ctrl.verifyCompany);

module.exports = router;
