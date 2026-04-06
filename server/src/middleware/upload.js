const fs = require('fs');
const multer = require('multer');
const path = require('path');
const ApiError = require('../utils/apiError');
const { FILE_UPLOAD } = require('../config/constants');

const uploadDirectory = path.resolve(__dirname, '../../public/images');
fs.mkdirSync(uploadDirectory, { recursive: true });

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadDirectory);
  },
  filename(req, file, cb) {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `product-${uniqueSuffix}${path.extname(file.originalname).toLowerCase()}`);
  }
});

const fileFilter = (req, file, cb) => {
  if (FILE_UPLOAD.ALLOWED_TYPES.includes(file.mimetype)) {
    cb(null, true);
    return;
  }

  cb(new ApiError(400, 'Invalid file type. Only JPG, PNG, and WEBP are allowed'), false);
};

const upload = multer({
  storage,
  limits: {
    fileSize: FILE_UPLOAD.MAX_SIZE
  },
  fileFilter
});

module.exports = upload;
