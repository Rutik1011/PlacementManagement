const { User, Student, Company, Internship, Application, Interview } = require('../models');
const ApiResponse = require('../utils/apiResponse');
const { sequelize } = require('../config/database');
const { Op } = require('sequelize');

exports.getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalStudents,
      totalCompanies,
      totalInternships,
      totalApplications,
      pendingInternships,
      upcomingInterviews,
      selectedCount,
    ] = await Promise.all([
      Student.count(),
      Company.count(),
      Internship.count({ where: { status: 'approved' } }),
      Application.count(),
      Internship.count({ where: { status: 'pending' } }),
      Interview.count({
        where: {
          scheduledAt: { [Op.gte]: new Date() },
          status: 'scheduled',
        },
      }),
      Application.count({ where: { status: 'selected' } }),
    ]);

    const placementRatio =
      totalApplications > 0
        ? ((selectedCount / totalApplications) * 100).toFixed(2)
        : 0;

    // Monthly applications for last 6 months
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const [monthlyApps] = await sequelize.query(`
      SELECT 
        MONTH(appliedAt) as month,
        YEAR(appliedAt) as year,
        COUNT(id) as count
      FROM applications
      WHERE appliedAt >= :sixMonthsAgo
      GROUP BY YEAR(appliedAt), MONTH(appliedAt)
      ORDER BY YEAR(appliedAt) ASC, MONTH(appliedAt) ASC
    `, {
      replacements: { sixMonthsAgo },
      type: sequelize.QueryTypes.SELECT,
    });

    // Top 5 companies by internship count
    const [companyStats] = await sequelize.query(`
      SELECT 
        c.id,
        c.companyName,
        COUNT(i.id) as internshipCount
      FROM companies c
      LEFT JOIN internships i ON i.companyId = c.id AND i.status = 'approved'
      GROUP BY c.id, c.companyName
      ORDER BY internshipCount DESC
      LIMIT 5
    `, {
      type: sequelize.QueryTypes.SELECT,
    });

    return ApiResponse.success(res, {
      totalStudents,
      totalCompanies,
      totalInternships,
      totalApplications,
      pendingInternships,
      upcomingInterviews,
      selectedCount,
      placementRatio,
      monthlyApps: Array.isArray(monthlyApps) ? monthlyApps : (monthlyApps ? [monthlyApps] : []),
      companyStats: Array.isArray(companyStats) ? companyStats : (companyStats ? [companyStats] : []),
    });
  } catch (err) {
    next(err);
  }
};