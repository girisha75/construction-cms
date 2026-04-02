import express from 'express';
import SiteSettings from '../models/SiteSettings.js';
import authenticateToken from './auth.js'; // import the function
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// Get site settings (dynamic CMS)
router.get('/', async (req, res) => {
  try {
    const settings = await SiteSettings.findOne() || {};
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update site settings
router.put('/', authenticateToken, async (req, res) => {
  try {
    const settings = await SiteSettings.findOneAndUpdate(
      {},
      { ...req.body, updatedBy: req.user.userId, updatedAt: new Date() },
      { upsert: true, new: true }
    );
    // Emit real-time update
    // io.emit('cms-updated', settings);
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Upload media
router.post('/media', authenticateToken, upload.single('file'), (req, res) => {
  res.json({ 
    url: `/uploads/${req.file.filename}`,
    originalName: req.file.originalname 
  });
});

export default router;

