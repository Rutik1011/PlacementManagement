const Joi = require('joi');
const ApiResponse = require('../utils/apiResponse');

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false, allowUnknown: false });
  if (error) {
    const errors = error.details.map((d) => d.message);
    return ApiResponse.error(res, 'Validation failed', 400, errors);
  }
  next();
};

// Auth schemas - companyName is fully optional
const registerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(100).required(),
  role: Joi.string().valid('student', 'company').required(),
  companyName: Joi.string().max(200).optional().allow('', null),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

// Internship schema
const internshipSchema = Joi.object({
  title: Joi.string().min(3).max(200).required(),
  description: Joi.string().min(20).required(),
  location: Joi.string().max(200).required(),
  type: Joi.string().valid('onsite', 'remote', 'hybrid').default('onsite'),
  stipend: Joi.number().min(0).optional().allow('', null),
  duration: Joi.string().max(100).required(),
  requiredSkills: Joi.string().optional().allow('', null),
  openings: Joi.number().integer().min(1).default(1),
  lastDate: Joi.date().greater('now').required(),
});

// Application schema
const applicationSchema = Joi.object({
  internshipId: Joi.number().integer().required(),
  coverLetter: Joi.string().max(2000).optional().allow('', null),
});

// Interview schema
const interviewSchema = Joi.object({
  applicationId: Joi.number().integer().required(),
  scheduledAt: Joi.date().greater('now').required(),
  mode: Joi.string().valid('online', 'offline').required(),
  meetingLink: Joi.string().uri().optional().allow('', null),
  venue: Joi.string().optional().allow('', null),
  duration: Joi.number().integer().min(15).optional().allow(null),
  notes: Joi.string().optional().allow('', null),
});

module.exports = {
  validate,
  schemas: { registerSchema, loginSchema, internshipSchema, applicationSchema, interviewSchema },
};