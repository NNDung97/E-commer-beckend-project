import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Tạo folder nếu chưa tồn tại
// const uploadDir = path.join('uploads', 'slide');
// if (!fs.existsSync(uploadDir)) {
//   fs.mkdirSync(uploadDir, { recursive: true });
// }

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, uploadDir);
//   },
//   filename: function (req, file, cb) {
//     const uniqueName = Date.now() + '-' + file.originalname;
//     cb(null, uniqueName);
//   }
// });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Lấy tên thư mục từ params hoặc query
    // Ví dụ: /upload/slide  => req.params.folder = 'slide'
    const folderName = req.params.folder || req.query.folder || 'others';

    // Tạo đường dẫn đầy đủ
    const uploadDir = path.join('uploads', folderName);

    // Tạo folder nếu chưa tồn tại
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

const fileFilter = (req, file, cb) => {
  if (!file) return cb(null, true);
  
  const allowed = ['.jpg', '.jpeg', '.png', '.gif'];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowed.includes(ext)) cb(null, true);
  else cb(new Error('Chỉ cho phép file ảnh'));
};

const upload = multer({ storage, fileFilter  });

export default upload;
