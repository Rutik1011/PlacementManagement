const { Application, Internship, Student, User, Company, Interview } = require('../models');
const ApiResponse = require('../utils/apiResponse');
const notifSvc = require('../services/notificationService');

exports.apply = async (req, res, next) => {
  try {
    const { internshipId, coverLetter } = req.body;
    const student = await Student.findOne({ where: { userId: req.user.id } });
    if (!student) return ApiResponse.error(res, 'Student profile not found.', 404);
    if (!student.resumePath) return ApiResponse.error(res, 'Please upload resume before applying.', 400);

    const internship = await Internship.findByPk(internshipId);
    if (!internship) return ApiResponse.error(res, 'Internship not found.', 404);
    if (internship.status !== 'approved') return ApiResponse.error(res, 'Internship not open for applications.', 400);
    if (new Date(internship.lastDate) < new Date()) return ApiResponse.error(res, 'Application deadline passed.', 400);

    const existing = await Application.findOne({ where: { internshipId, studentId: student.id } });
    if (existing) return ApiResponse.error(res, 'Already applied for this internship.', 409);

    const app = await Application.create({ internshipId, studentId: student.id, coverLetter });
    return ApiResponse.success(res, app, 'Application submitted', 201);
  } catch (err) { next(err); }
};

exports.getMyApplications = async (req, res, next) => {
  try {
    const student = await Student.findOne({ where: { userId: req.user.id } });
    const applications = await Application.findAll({
      where: { studentId: student.id },
      include: [{
        model: Internship, as: 'internship',
        include: [{ model: Company, as: 'company', attributes: ['companyName', 'logoPath'] }],
      }, { model: Interview, as: 'interview' }],
      order: [['appliedAt', 'DESC']],
    });
    return ApiResponse.success(res, applications);
  } catch (err) { next(err); }
};

exports.getInternshipApplications = async (req, res, next) => {
  try {
    const { internshipId } = req.params;
    const { page = 1, limit = 10, status } = req.query;
    const offset = (page - 1) * limit;

    // Verify company owns internship
    if (req.user.role === 'company') {
      const company = await Company.findOne({ where: { userId: req.user.id } });
      const internship = await Internship.findOne({ where: { id: internshipId, companyId: company.id } });
      if (!internship) return ApiResponse.error(res, 'Forbidden.', 403);
    }

    const where = { internshipId };
    if (status) where.status = status;

    const { count, rows } = await Application.findAndCountAll({
      where,
      include: [{
        model: Student, as: 'student',
        include: [{ model: User, as: 'user', attributes: ['name', 'email'] }],
      }, { model: Interview, as: 'interview' }],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['appliedAt', 'DESC']],
    });

    return ApiResponse.paginated(res, rows, {
      total: count, page: parseInt(page), limit: parseInt(limit), pages: Math.ceil(count / limit),
    });
  } catch (err) { next(err); }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, companyRemark } = req.body;

    const app = await Application.findByPk(id, {
      include: [
        { model: Internship, as: 'internship' },
        { model: Student, as: 'student', include: [{ model: User, as: 'user' }] },
      ],
    });
    if (!app) return ApiResponse.error(res, 'Application not found.', 404);

    if (req.user.role === 'company') {
      const company = await Company.findOne({ where: { userId: req.user.id } });
      if (app.internship.companyId !== company.id) return ApiResponse.error(res, 'Forbidden.', 403);
    }

    await app.update({ status, companyRemark, updatedStatusAt: new Date() });

    // Notify student
    await notifSvc.notifyApplicationStatus(app.student.userId, app.internship.title, status);

    return ApiResponse.success(res, app, 'Status updated');
  } catch (err) { next(err); }
};

exports.withdraw = async (req, res, next) => {
  try {
    const student = await Student.findOne({ where: { userId: req.user.id } });
    const app = await Application.findOne({ where: { id: req.params.id, studentId: student.id } });
    if (!app) return ApiResponse.error(res, 'Application not found.', 404);
    if (['selected', 'rejected'].includes(app.status)) return ApiResponse.error(res, 'Cannot withdraw at this stage.', 400);
    await app.update({ status: 'withdrawn' });
    return ApiResponse.success(res, null, 'Application withdrawn');
  } catch (err) { next(err); }
};
