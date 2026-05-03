const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/applicationController');
const { authenticate, authorize } = require('../middlewares/auth');

router.post('/', authenticate, authorize('student'), ctrl.apply);
router.get('/my', authenticate, authorize('student'), ctrl.getMyApplications);
router.delete('/:id/withdraw', authenticate, authorize('student'), ctrl.withdraw);

router.get('/internship/:internshipId', authenticate, authorize('company', 'admin'), ctrl.getInternshipApplications);
router.patch('/:id/status', authenticate, authorize('company', 'admin'), ctrl.updateStatus);

module.exports = router;
