const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/notificationController');
const { authenticate } = require('../middlewares/auth');

router.get('/', authenticate, ctrl.getMyNotifications);
router.get('/unread-count', authenticate, ctrl.getUnreadCount);
router.patch('/mark-all-read', authenticate, ctrl.markAllRead);
router.patch('/:id/read', authenticate, ctrl.markRead);

module.exports = router;
