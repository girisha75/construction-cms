import AuditLog from '../models/AuditLog.js';

export const getAuditLogs = async (req, res) => {
  try {
    const { module, action, search, page = 1, limit = 20 } = req.query;
    const query = {};
    if (module) query.module = module;
    if (action) query.action = action;
    if (search) {
      query.$or = [
        { action: { $regex: search, $options: 'i' } },
        { module: { $regex: search, $options: 'i' } }
      ];
    }
    const logs = await AuditLog.find(query)
      .populate('userId', 'name email avatar')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const totalLogs = await AuditLog.countDocuments(query);
    res.json({
      logs,
      totalPages: Math.ceil(totalLogs / limit),
      currentPage: page,
      totalLogs
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAuditById = async (req, res) => {
  try {
    const log = await AuditLog.findById(req.params.id).populate('userId', 'name email avatar');
    if (!log) return res.status(404).json({ error: 'Log not found' });
    res.json(log);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
