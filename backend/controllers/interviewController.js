const { Interview, Application, Internship, Student, Company, User } = require('../models');
const ApiResponse = require('../utils/apiResponse');
const notifSvc = require('../services/notificationService');

exports.schedule = async (req, res, next) => {
  try {
    const { applicationId, scheduledAt, mode, meetingLink, venue, duration, notes } = req.body;

    const app = await Application.findByPk(applicationId, {
      include: [
        { model: Internship, as: 'internship' },
        { model: Student, as: 'student', include: [{ model: User, as: 'user' }] },
      ],
    });
    if (!app) return ApiResponse.error(res, 'Application not found.', 404);

    const company = await Company.findOne({ where: { userId: req.user.id } });
    if (app.internship.companyId !== company.id) return ApiResponse.error(res, 'Forbidden.', 403);

    const existing = await Interview.findOne({ where: { applicationId } });
    let interview;
    if (existing) {
      interview = await existing.update({ scheduledAt, mode, meetingLink, venue, duration, notes, status: 'scheduled' });
    } else {
      interview = await Interview.create({ applicationId, scheduledAt, mode, meetingLink, venue, duration, notes });
    }

    // Update application status
    await app.update({ status: 'interview_scheduled' });

    // Notify student
    await notifSvc.notifyInterviewScheduled(app.student.userId, app.internship.title, scheduledAt, mode);

    return ApiResponse.success(res, interview, 'Interview scheduled');
  } catch (err) { next(err); }
};

exports.getMyInterviews = async (req, res, next) => {
  try {
    let userId = req.user.id;
    let interviews;

    if (req.user.role === 'student') {
      const student = await Student.findOne({ where: { userId } });
      interviews = await Interview.findAll({
        include: [{
          model: Application, as: 'application',
          where: { studentId: student.id },
          include: [{ model: Internship, as: 'internship', include: [{ model: Company, as: 'company' }] }],
        }],
        order: [['scheduledAt', 'ASC']],
      });
    } else if (req.user.role === 'company') {
      const company = await Company.findOne({ where: { userId } });
      interviews = await Interview.findAll({
        include: [{
          model: Application, as: 'application',
          include: [
            {
              model: Internship, as: 'internship',
              where: { companyId: company.id },
            },
            { model: Student, as: 'student', include: [{ model: User, as: 'user', attributes: ['name', 'email'] }] },
          ],
        }],
        order: [['scheduledAt', 'ASC']],
      });
    } else {
      // Admin sees all
      interviews = await Interview.findAll({
        include: [{
          model: Application, as: 'application',
          include: [
            { model: Internship, as: 'internship', include: [{ model: Company, as: 'company' }] },
            { model: Student, as: 'student', include: [{ model: User, as: 'user', attributes: ['name', 'email'] }] },
          ],
        }],
        order: [['scheduledAt', 'ASC']],
      });
    }

    return ApiResponse.success(res, interviews);
  } catch (err) { next(err); }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const interview = await Interview.findByPk(req.params.id);
    if (!interview) return ApiResponse.error(res, 'Interview not found.', 404);
    await interview.update({ status });
    return ApiResponse.success(res, interview, 'Interview status updated');
  } catch (err) { next(err); }
};
