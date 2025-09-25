import express from 'express';
import { PrismaClient } from '@prisma/client';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const router = express.Router();
const prisma = new PrismaClient();

// Multer setup for image uploads
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    cb(null, `team-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({ storage });

// GET all team members
router.get('/', async (req, res) => {
  try {
    const teamMembers = await prisma.teamMember.findMany({ orderBy: { order: 'asc' } });
    res.json(teamMembers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching team members', error });
  }
});

router.post('/', async (req, res) => {
  const { name, role, order, imageUrl } = req.body; // imageUrl now comes from body

  try {
    const newMember = await prisma.teamMember.create({
      data: {
        name,
        role,
        imageUrl,
        order: Number(order) || 0,
      },
    });
    res.status(201).json(newMember);
  } catch (error) {
    res.status(500).json({ message: 'Error creating team member', error });
  }
});

// PUT (update) a team member
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, role, order, imageUrl } = req.body; // imageUrl now comes from body

  try {
    const updatedMember = await prisma.teamMember.update({
      where: { id },
      data: {
        name,
        role,
        order: Number(order) || undefined,
        imageUrl, // Update image directly from body
      },
    });
    res.json(updatedMember);
  } catch (error) {
    res.status(500).json({ message: 'Error updating team member', error });
  }
});

// DELETE a team member
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.teamMember.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error deleting team member', error });
  }
});

export default router;
