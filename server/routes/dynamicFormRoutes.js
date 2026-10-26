const express = require('express');
const multer = require('multer');
const { verifyToken } = require('../middleware/authMiddleware');
const { checkRole } = require('../middleware/roleMiddleware');
const controller = require('../controllers/dynamicFormController');
const router = express.Router();

// Bound memory before parsing public multipart requests. These limits are per
// process; production proxy/WAF limits should cover a multi-process deployment.
const attempts = new Map();
let globalWindow = { start: Date.now(), count: 0 };
function rateLimit(req, res, next) {
  const now = Date.now();
  for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
  if (now - globalWindow.start >= 60000) globalWindow = { start: now, count: 0 };
  const key = req.ip;
  const value = attempts.get(key) || { count: 0, until: now + 15 * 60000 };
  if (++globalWindow.count > 120 || value.count >= 10 || attempts.size >= 10000) {
    res.set('Retry-After', '900');
    return res.status(429).json({ message: 'Too many submissions. Please try again later.' });
  }
  value.count++;
  attempts.set(key, value);
  next();
}
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 3, fields: 41, fieldSize: 20000, parts: 44 },
});
router.get('/public/:id', (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
}, controller.loadPublic);
router.post('/public/:id/submit', rateLimit, controller.loadPublic, (req, res, next) => {
  const fields = req.dynamicForm.config.fields.filter((field) => field.type === 'file')
    .map((field) => ({ name: field.id, maxCount: 1 }));
  upload.fields(fields)(req, res, (error) => {
    if (error) return res.status(400).json({ message: 'Upload rejected. Use only the configured file fields and files up to 2 MB.' });
    req.files = Object.values(req.files || {}).flat();
    next();
  });
}, controller.submit);

router.use(verifyToken, checkRole(['Admin']));
router.get('/', controller.list);
router.get('/:id', controller.get);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);
module.exports = router;
