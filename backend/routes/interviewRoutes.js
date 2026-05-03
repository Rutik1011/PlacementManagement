const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/interviewController');
const { authenticate, authorize } = require('../middlewares/auth');

router.post('/', authenticate, authorize('company'), ctrl.schedule);
router.get('/', authenticate, ctrl.getMyInterviews);
router.patch('/:id/status', authenticate, authorize('company', 'admin'), ctrl.updateStatus);

module.exports = router;
