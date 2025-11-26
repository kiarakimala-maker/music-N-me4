import { Router } from 'express';
const router = Router();
router.post('/', async (req, res) => {
  // Minimal: log plays. In production store in DB for analytics.
  console.log('stream event', req.body);
  res.json({ status: 'ok' });
});
export default router;
