const { Internship, Company, Application, User } = require('../models');
const ApiResponse = require('../utils/apiResponse');
const { Op } = require('sequelize');
const notifSvc = require('../services/notificationService');

exports.create = async (req, res, next) => {
  try {
    const company = await Company.findOne({ where: { userId: req.user.id } });
    if (!company) return ApiResponse.error(res, 'Company profile required.', 400);
    if (!company.isVerified) return ApiResponse.error(res, 'Company must be verified to post internships.', 403);

    const internship = await Internship.create({ ...req.body, companyId: company.id });
    return ApiResponse.success(res, internship, 'Internship posted. Awaiting admin approval.', 201);
  } catch (err) { next(err); }
};

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '', location = '', type = '', status } = req.query;
    const offset = (page - 1) * limit;
    const where = {};

    // Students only see approved internships with valid last date
    if (req.user?.role === 'student') {
      where.status = 'approved';
      where.lastDate = { [Op.gte]: new Date() };
    } else if (status) {
      where.status = status;
    }

    if (search) where.title = { [Op.like]: `%${search}%` };
    if (location) where.location = { [Op.like]: `%${location}%` };
    if (type) where.type = type;

    const { count, rows } = await Internship.findAndCountAll({
      where,
      include: [{
        model: Company,
        as: 'company',
        attributes: ['id', 'companyName', 'logoPath', 'city', 'industry'],
        include: [{ model: User, as: 'user', attributes: ['name', 'email'] }],
      }],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']],
    });

    return ApiResponse.paginated(res, rows, {
      total: count, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(count / limit),
    });
  } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
  try {
    const internship = await Internship.findByPk(req.params.id, {
      include: [{
        model: Company, as: 'company',
        include: [{ model: User, as: 'user', attributes: ['name', 'email'] }],
      }],
    });
    if (!internship) return ApiResponse.error(res, 'Internship not found.', 404);
    return ApiResponse.success(res, internship);
  } catch (err) { next(err); }
};

exports.getMyInternships = async (req, res, next) => {
  try {
    const company = await Company.findOne({ where: { userId: req.user.id } });
    if (!company) return ApiResponse.error(res, 'Company profile not found.', 404);

    const internships = await Internship.findAll({
      where: { companyId: company.id },
      order: [['createdAt', 'DESC']],
    });
    return ApiResponse.success(res, internships);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const internship = await Internship.findByPk(req.params.id);
    if (!internship) return ApiResponse.error(res, 'Not found.', 404);

    const company = await Company.findOne({ where: { userId: req.user.id } });
    if (internship.companyId !== company?.id) return ApiResponse.error(res, 'Forbidden.', 403);
    if (internship.status === 'approved') return ApiResponse.error(res, 'Cannot edit approved internship.', 400);

    await internship.update({ ...req.body, status: 'pending' });
    return ApiResponse.success(res, internship, 'Internship updated');
  } catch (err) { next(err); }
};

exports.review = async (req, res, next) => {
  try {
    const { status, adminRemark } = req.body;
    const internship = await Internship.findByPk(req.params.id, {
      include: [{ model: Company, as: 'company' }],
    });
    if (!internship) return ApiResponse.error(res, 'Not found.', 404);

    await internship.update({ status, adminRemark, approvedAt: status === 'approved' ? new Date() : null });

    // Notify company
    if (status === 'approved') {
      await notifSvc.notifyInternshipApproved(internship.company.userId, internship.title, internship.id);
    } else {
      await notifSvc.notifyInternshipRejected(internship.company.userId, internship.title, adminRemark);
    }

    return ApiResponse.success(res, internship, `Internship ${status}`);
  } catch (err) { next(err); }
};
