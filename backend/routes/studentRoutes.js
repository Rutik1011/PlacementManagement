const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/studentController');
const { authenticate, authorize } = require('../middlewares/auth');
const upload = require('../middlewares/upload');

router.get('/profile', authenticate, authorize('student'), ctrl.getProfile);
router.put('/profile', authenticate, authorize('student'), ctrl.updateProfile);
router.post('/resume', authenticate, authorize('student'), upload.single('resume'), ctrl.uploadResume);
router.post('/certificate', authenticate, authorize('student'), upload.single('certificate'), ctrl.uploadCertificate);

// Admin only
router.get('/', authenticate, authorize('admin'), ctrl.getAllStudents);

module.exports = router;
