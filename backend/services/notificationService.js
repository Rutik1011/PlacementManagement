const { Notification } = require('../models');

const createNotification = async ({ userId, title, message, type = 'general', relatedId = null, relatedType = null }) => {
  try {
    return await Notification.create({ userId, title, message, type, relatedId, relatedType });
  } catch (err) {
    console.error('Notification creation failed:', err);
  }
};

const notifyInternshipApproved = (userId, internshipTitle, internshipId) =>
  createNotification({
    userId,
    title: 'Internship Approved!',
    message: `Your internship "${internshipTitle}" has been approved and is now live.`,
    type: 'internship_approved',
    relatedId: internshipId,
    relatedType: 'internship',
  });

const notifyInternshipRejected = (userId, internshipTitle, remark) =>
  createNotification({
    userId,
    title: 'Internship Rejected',
    message: `Your internship "${internshipTitle}" was rejected. Remark: ${remark || 'N/A'}`,
    type: 'internship_rejected',
  });

const notifyApplicationStatus = (userId, internshipTitle, status) =>
  createNotification({
    userId,
    title: 'Application Status Updated',
    message: `Your application for "${internshipTitle}" has been updated to: ${status}.`,
    type: 'application_update',
  });

const notifyInterviewScheduled = (userId, internshipTitle, scheduledAt, mode) =>
  createNotification({
    userId,
    title: 'Interview Scheduled!',
    message: `Interview for "${internshipTitle}" scheduled on ${new Date(scheduledAt).toLocaleString()} (${mode}).`,
    type: 'interview_scheduled',
  });

module.exports = {
  createNotification,
  notifyInternshipApproved,
  notifyInternshipRejected,
  notifyApplicationStatus,
  notifyInterviewScheduled,
};
