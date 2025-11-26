import { Router } from 'express';
import multer from 'multer';
import { uploadToStorage } from '../services/storage';
const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 200_000_000 } });
router.post('/', upload.single('audio'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No audio uploaded' });
    const metadata = req.body;
    const result = await uploadToStorage(req.file.buffer, req.file.originalname, req.file.mimetype || 'audio/mpeg');
    // TODO: save track metadata in DB
    return res.json({ url: result.url, key: result.key, metadata });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'upload_failed' });
  }
});
export default router;
