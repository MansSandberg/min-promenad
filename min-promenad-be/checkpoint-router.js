const express = require('express');
const Database = require('better-sqlite3');

const multer = require('multer');
const path = require('path');
const fs = require('fs');
const exifr = require('exifr');

const db = new Database('./min-promenad ');

const router = express.Router();

const port = 3000;


// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});
const upload = multer({ storage });

router.get('/', (req, res) => {
    const rows = db
  .prepare('SELECT * FROM checkpoint ORDER BY timestamp DESC')
  .all();

  res.send(rows);
});

router.post('/add', upload.single('photo'), async (req, res) => {
  console.log('Upload');

  let {
    title,
    message,
    timestamp,
    steps,
    lat,
    long
  } = req.body;

  const imageName = req.file?.filename ?? null;


    const filePath = req.file?.path || null;
    const exif = filePath ? await exifr.parse(filePath, { gps: true }) : null;

    const gps = exif?.latitude && exif?.longitude
      ? {
          latitude: exif.latitude,
          longitude: exif.longitude
        }
      : null;

    lat = !!lat ? lat : gps.latitude;
    long = !!long ? long : gps.longitude;

  db.prepare(`
    INSERT INTO checkpoint
    (timestamp, lat, long, title, message, image_name, steps)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    timestamp,
    lat,
    long,
    title,
    message,
    imageName,
    steps
  );

  res.json({
    success: true
  });
});

module.exports = router;