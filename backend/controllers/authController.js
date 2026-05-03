const { User, Student, Company } = require('../models');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../services/authService');
const ApiResponse = require('../utils/apiResponse');

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role, companyName } = req.body;

    const exists = await User.findOne({ where: { email } });
    if (exists) return ApiResponse.error(res, 'Email already registered.', 409);

    const user = await User.create({ name, email, password, role });

    if (role === 'student') {
      await Student.create({ userId: user.id });
    } else if (role === 'company') {
      await Company.create({ userId: user.id, companyName: companyName || name });
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    await user.update({ refreshToken, lastLogin: new Date() });

    return ApiResponse.success(res, { user, accessToken, refreshToken }, 'Registered successfully', 201);
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user || !user.isActive) return ApiResponse.error(res, 'Invalid credentials.', 401);

    const valid = await user.comparePassword(password);
    if (!valid) return ApiResponse.error(res, 'Invalid credentials.', 401);

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    await user.update({ refreshToken, lastLogin: new Date() });

    return ApiResponse.success(res, { user, accessToken, refreshToken }, 'Login successful');
  } catch (err) {
    next(err);
  }
};

exports.refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return ApiResponse.error(res, 'Refresh token required.', 401);

    const decoded = verifyRefreshToken(refreshToken);
    const user = await User.findByPk(decoded.id);
    if (!user || user.refreshToken !== refreshToken) {
      return ApiResponse.error(res, 'Invalid refresh token.', 401);
    }

    const newAccessToken = generateAccessToken(user);
    const newRefreshToken = generateRefreshToken(user);
    await user.update({ refreshToken: newRefreshToken });

    return ApiResponse.success(res, { accessToken: newAccessToken, refreshToken: newRefreshToken }, 'Token refreshed');
  } catch (err) {
    next(err);
  }
};

exports.logout = async (req, res, next) => {
  try {
    await req.user.update({ refreshToken: null });
    return ApiResponse.success(res, null, 'Logged out successfully');
  } catch (err) {
    next(err);
  }
};

exports.getMe = async (req, res, next) => {
  try {
    let profile = null;
    if (req.user.role === 'student') {
      profile = await Student.findOne({ where: { userId: req.user.id } });
    } else if (req.user.role === 'company') {
      profile = await Company.findOne({ where: { userId: req.user.id } });
    }
    return ApiResponse.success(res, { user: req.user, profile });
  } catch (err) {
    next(err);
  }
};
