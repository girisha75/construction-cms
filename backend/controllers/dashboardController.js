import User from '../models/User.js';
import AuditLog from '../models/AuditLog.js';

export const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ status: 'Active' });
    const recentAudit = await AuditLog.find()
      .limit(10)
      .sort({ createdAt: -1 })
      .populate('userId', 'name email avatar');

    const roleDistribution = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } }
    ]);

    res.json({
      summary: {
        totalUsers,
        activeUsers,
        growth: '+12% from last month', // Static for now, can be calculated
        sessions: 342, // Dummy for now
      },
      recentActivity: recentAudit,
      roleDistribution,
      realTimeSessions: 12, // For socket integration later
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
