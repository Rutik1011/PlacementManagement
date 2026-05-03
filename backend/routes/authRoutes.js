const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/authController');
const { validate, schemas } = require('../middlewares/validate');
const { authenticate } = require('../middlewares/auth');

router.post('/register', validate(schemas.registerSchema), ctrl.register);
router.post('/login', validate(schemas.loginSchema), ctrl.login);
router.post('/refresh-token', ctrl.refreshToken);
router.post('/logout', authenticate, ctrl.logout);
router.get('/me', authenticate, ctrl.getMe);

module.exports = router;
