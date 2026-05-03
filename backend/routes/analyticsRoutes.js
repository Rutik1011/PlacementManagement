const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/analyticsController');
const { authenticate, authorize } = require('../middlewares/auth');

router.get('/dashboard', authenticate, authorize('admin'), ctrl.getDashboardStats);

module.exports = router;
