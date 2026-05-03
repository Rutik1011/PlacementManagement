const multer = require('multer');
const path = require('path');
const fs = require('fs');

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = 'uploads/misc';
    if (file.fieldname === 'resume') folder = 'uploads/resumes';
    else if (file.fieldname === 'certificate') folder = 'uploads/certificates';
    else if (file.fieldname === 'logo') folder = 'uploads/logos';
    ensureDir(folder);
    cb(null, folder);
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  if (file.fieldname === 'resume' || file.fieldname === 'certificate') {
    if (file.mimetype !== 'application/pdf') {
      return cb(new Error('Only PDF files are allowed for resume/certificate.'), false);
    }
  } else if (file.fieldname === 'logo') {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) {
      return cb(new Error('Only JPEG/PNG/WebP images allowed for logo.'), false);
    }
  }
  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 },
});

module.exports = upload;
