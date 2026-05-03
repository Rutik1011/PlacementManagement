const { Company, User } = require('../models');
const ApiResponse = require('../utils/apiResponse');

exports.getProfile = async (req, res, next) => {
  try {
    const company = await Company.findOne({
      where: { userId: req.user.id },
      include: [{ model: User, as: 'user', attributes: ['name', 'email'] }],
    });
    if (!company) return ApiResponse.error(res, 'Profile not found.', 404);
    return ApiResponse.success(res, company);
  } catch (err) { next(err); }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { companyName, description, industry, website, phone, address, city, state } = req.body;
    const company = await Company.findOne({ where: { userId: req.user.id } });
    if (!company) return ApiResponse.error(res, 'Profile not found.', 404);
    await company.update({ companyName, description, industry, website, phone, address, city, state });
    return ApiResponse.success(res, company, 'Profile updated');
  } catch (err) { next(err); }
};

exports.uploadLogo = async (req, res, next) => {
  try {
    if (!req.file) return ApiResponse.error(res, 'Please upload an image.', 400);
    const company = await Company.findOne({ where: { userId: req.user.id } });
    await company.update({ logoPath: req.file.path });
    return ApiResponse.success(res, { logoPath: req.file.path }, 'Logo uploaded');
  } catch (err) { next(err); }
};

exports.getAllCompanies = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '', verified } = req.query;
    const offset = (page - 1) * limit;
    const { Op } = require('sequelize');
    const where = {};
    if (verified !== undefined) where.isVerified = verified === 'true';
    if (search) where.companyName = { [Op.like]: `%${search}%` };

    const { count, rows } = await Company.findAndCountAll({
      where,
      include: [{ model: User, as: 'user', attributes: ['name', 'email', 'isActive', 'createdAt'] }],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    return ApiResponse.paginated(res, rows, {
      total: count, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(count / limit),
    });
  } catch (err) { next(err); }
};

exports.verifyCompany = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isVerified } = req.body;
    const company = await Company.findByPk(id);
    if (!company) return ApiResponse.error(res, 'Company not found.', 404);
    await company.update({ isVerified, verifiedAt: isVerified ? new Date() : null });
    return ApiResponse.success(res, company, `Company ${isVerified ? 'verified' : 'unverified'}`);
  } catch (err) { next(err); }
};
