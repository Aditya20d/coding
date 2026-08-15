const express = require('express');
const router = express.Router();
const multer = require('multer');
const { uploadWallpaper } = require('../controllers/adminController');
const { protect, admin } = require('../middlewares/authMiddleware');

const upload = multer({ dest: 'uploads/' }); // Temp local storage before Cloudinary

router.post('/wallpapers', protect, admin, upload.single('image'), uploadWallpaper);

module.exports = router;
