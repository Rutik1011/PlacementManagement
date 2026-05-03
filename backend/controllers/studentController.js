const { Student, User } = require('../models');
const ApiResponse = require('../utils/apiResponse');
const path = require('path');

exports.getProfile = async (req, res, next) => {
  try {
    const student = await Student.findOne({
      where: { userId: req.user.id },
      include: [{ model: User, as: 'user', attributes: ['name', 'email'] }],
    });
    if (!student) return ApiResponse.error(res, 'Profile not found.', 404);
    return ApiResponse.success(res, student);
  } catch (err) { next(err); }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { phone, college, branch, year, cgpa, skills, bio, linkedinUrl, githubUrl } = req.body;
    const student = await Student.findOne({ where: { userId: req.user.id } });
    if (!student) return ApiResponse.error(res, 'Profile not found.', 404);

    await student.update({ phone, college, branch, year, cgpa, skills, bio, linkedinUrl, githubUrl });

    // Check profile completeness
    const complete = !!(phone && college && branch && year && cgpa && skills);
    await student.update({ profileComplete: complete });

    return ApiResponse.success(res, student, 'Profile updated');
  } catch (err) { next(err); }
};

exports.uploadResume = async (req, res, next) => {
  try {
    if (!req.file) return ApiResponse.error(res, 'Please upload a PDF file.', 400);
    const student = await Student.findOne({ where: { userId: req.user.id } });
    await student.update({ resumePath: req.file.path });
    return ApiResponse.success(res, { resumePath: req.file.path }, 'Resume uploaded');
  } catch (err) { next(err); }
};

exports.uploadCertificate = async (req, res, next) => {
  try {
    if (!req.file) return ApiResponse.error(res, 'Please upload a PDF file.', 400);
    const student = await Student.findOne({ where: { userId: req.user.id } });
    const existing = student.certificates ? JSON.parse(student.certificates) : [];
    existing.push(req.file.path);
    await student.update({ certificates: JSON.stringify(existing) });
    return ApiResponse.success(res, { certificates: existing }, 'Certificate uploaded');
  } catch (err) { next(err); }
};

exports.getAllStudents = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const offset = (page - 1) * limit;
    const { Op } = require('sequelize');

    const { count, rows } = await Student.findAndCountAll({
      include: [{
        model: User, as: 'user',
        attributes: ['name', 'email', 'isActive', 'createdAt'],
        where: search ? { name: { [Op.like]: `%${search}%` } } : {},
      }],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    return ApiResponse.paginated(res, rows, {
      total: count, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(count / limit),
    });
  } catch (err) { next(err); }
};
