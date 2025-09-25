import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Ensure the uploads directory exists
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadsDir);
  },
  filename(req, file, cb) {
    cb(
      null,
      `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

function checkFileType(file: Express.Multer.File, cb: multer.FileFilterCallback) {
  const filetypes = /jpg|jpeg|png|gif|mp4|mov|avi|webm/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Only images and videos are allowed!'));
  }
}

const upload = multer({
  storage,
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
});

router.post('/', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).send('No file provided.');
    }

    const fileUrl = `/uploads/${req.file.filename}`;
    
    // Save file information to database
    const uploadedFile = await prisma.uploadedFile.create({
      data: {
        filename: req.file.filename,
        originalName: req.file.originalname,
        mimetype: req.file.mimetype,
        size: req.file.size,
        path: req.file.path,
        url: fileUrl,
      },
    });

    res.json({
      id: uploadedFile.id,
      url: fileUrl,
      filename: uploadedFile.filename,
      originalName: uploadedFile.originalName,
      size: uploadedFile.size,
      mimetype: uploadedFile.mimetype,
    });
  } catch (error) {
    console.error('Error uploading file:', error);
    res.status(500).send('Error uploading file.');
  }
});

// Get file by ID
router.get('/:id', async (req, res) => {
  try {
    const file = await prisma.uploadedFile.findUnique({
      where: { id: req.params.id },
    });

    if (!file) {
      return res.status(404).send('File not found.');
    }

    res.json(file);
  } catch (error) {
    console.error('Error fetching file:', error);
    res.status(500).send('Error fetching file.');
  }
});

// Delete file by ID
router.delete('/:id', async (req, res) => {
  try {
    const file = await prisma.uploadedFile.findUnique({
      where: { id: req.params.id },
    });

    if (!file) {
      return res.status(404).send('File not found.');
    }

    // Delete file from filesystem
    if (fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }

    // Delete file record from database
    await prisma.uploadedFile.delete({
      where: { id: req.params.id },
    });

    res.json({ message: 'File deleted successfully.' });
  } catch (error) {
    console.error('Error deleting file:', error);
    res.status(500).send('Error deleting file.');
  }
});

export default router;
