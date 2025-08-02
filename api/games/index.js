import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Fetch all game requests
router.get('/', async (req, res) => {
  try {
    const games = await prisma.gameRequests.findMany();
    res.json(games);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch game requests' });
  }
});

// Create a new game request
router.post('/', async (req, res) => {
  const { game_name, game_link, requester_name, image_path } = req.body;

  try {
    const newGameRequest = await prisma.gameRequests.create({
      data: {
        game_name,
        game_link,
        requester_name,
        image_path,
        status: 'pending', // Default status
      },
    });
    res.status(201).json(newGameRequest);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create game request' });
  }
});

// Additional endpoints can be added here (e.g., for updating or deleting game requests)

export default router;