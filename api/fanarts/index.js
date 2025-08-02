import { Router } from 'express';
import { prisma } from '../../_utils/db';

const router = Router();

// Fetch all fan art submissions
router.get('/', async (req, res) => {
  try {
    const fanArts = await prisma.fanArts.findMany();
    res.json(fanArts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch fan art submissions' });
  }
});

// Create a new fan art submission
router.post('/', async (req, res) => {
  const { title, artist_name, image_path, description, submitted_by } = req.body;

  try {
    const newFanArt = await prisma.fanArts.create({
      data: {
        title,
        artist_name,
        image_path,
        description,
        submitted_by,
      },
    });
    res.status(201).json(newFanArt);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create fan art submission' });
  }
});

export default router;