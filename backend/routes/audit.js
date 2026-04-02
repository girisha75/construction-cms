import express from 'express';
import { getAuditLogs, getAuditById } from '../controllers/auditController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.use(authorize('Admin', 'Owner'));

router.get('/', getAuditLogs);
router.get('/:id', getAuditById);

export default router;
