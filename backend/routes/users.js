import express from 'express';
import { getUsers, getUserById, createUser, updateUser, deleteUser } from '../controllers/userController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect); // All user routes protected

router.get('/', authorize('Admin', 'Owner'), getUsers);
router.get('/:id', getUserById);
router.post('/', authorize('Admin', 'Owner'), createUser);
router.put('/:id', authorize('Admin', 'Owner'), updateUser);
router.delete('/:id', authorize('Admin', 'Owner'), deleteUser);

export default router;
