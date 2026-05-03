const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/internshipController');
const { authenticate, authorize } = require('../middlewares/auth');
const { validate, schemas } = require('../middlewares/validate');

router.get('/', authenticate, ctrl.getAll);
router.get('/my', authenticate, authorize('company'), ctrl.getMyInternships);
router.get('/:id', authenticate, ctrl.getById);

router.post('/', authenticate, authorize('company'), validate(schemas.internshipSchema), ctrl.create);
router.put('/:id', authenticate, authorize('company'), validate(schemas.internshipSchema), ctrl.update);
router.patch('/:id/review', authenticate, authorize('admin'), ctrl.review);

module.exports = router;
